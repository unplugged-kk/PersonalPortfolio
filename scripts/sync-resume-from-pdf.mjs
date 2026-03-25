#!/usr/bin/env node
/**
 * Reads content/resume.pdf, extracts text, and writes:
 * - content/extracted-resume.txt (review)
 * - client/src/data/generated.resume.json (partial patch merged in siteContent.ts)
 *
 * Flags:
 *   --text-only     Never call OpenAI; heuristics only
 *   --llm           Require OPENAI_API_KEY; structured extraction via Chat Completions
 *   --copy-public   Copy PDF to client/public/resume.pdf after success
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { PDFParse } from "pdf-parse";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const pdfPath = path.join(root, "content", "resume.pdf");
const outTxt = path.join(root, "content", "extracted-resume.txt");
const outJson = path.join(root, "client", "src", "data", "generated.resume.json");
const publicPdf = path.join(root, "client", "public", "resume.pdf");

/** Load PersonalPortfolio/.env into process.env (does not override existing vars). */
function loadEnvFromDotenv() {
  const envPath = path.join(root, ".env");
  if (!fs.existsSync(envPath)) return;
  const text = fs.readFileSync(envPath, "utf8");
  for (const line of text.split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const unexport = t.replace(/^export\s+/, "");
    const eq = unexport.indexOf("=");
    if (eq === -1) continue;
    const key = unexport.slice(0, eq).trim();
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) continue;
    let val = unexport.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) process.env[key] = val;
  }
}
loadEnvFromDotenv();

const argv = new Set(process.argv.slice(2));
const textOnly = argv.has("--text-only");
const forceLlm = argv.has("--llm");
const copyPublic = argv.has("--copy-public");

const SCHEMA_HINT = `Return a single JSON object (no markdown) with optional keys only where you have evidence from the resume:
{
  "profile": { "fullName", "navBrand", "footerName", "footerTagline", "imageAlt", "githubUrl" },
  "hero": { "availabilityBadge", "namePrimary", "nameAccent", "headline", "summary", "resumePath" },
  "about": { "title", "intro", "currentRoleTitle", "currentRoleBody", "keyAchievements", "competencies", "educationTitle", "educationBody", "leadershipTitle", "leadershipBody" },
  "experienceMeta": { "title", "subtitle" },
  "experience": [{ "title", "company", "duration", "location", "iconKey": "ship"|"cloud"|"database"|"server", "iconColor", "description", "responsibilities", "technologies" }],
  "contact": { "sectionTitle", "sectionIntro", "email", "emailDisplay", "phoneDisplay", "phoneTel", "linkedinUrl", "emailJsToEmail" },
  "seo": { "siteUrl", "title", "description", "keywords", "ogImagePath", "jsonLd": { "jobTitle", "knowsAbout" } }
}
Use **word** inside summary strings for bold segments. Omit unknown fields. iconColor can be Tailwind classes like "bg-primary text-primary-foreground".`;

async function readPdfText() {
  if (!fs.existsSync(pdfPath)) {
    console.error(`Missing ${path.relative(root, pdfPath)} — add your CV there.`);
    process.exit(1);
  }
  const buf = fs.readFileSync(pdfPath);
  const parser = new PDFParse({ data: buf });
  try {
    const result = await parser.getText();
    return result.text ?? "";
  } finally {
    await parser.destroy?.();
  }
}

function heuristics(text) {
  const patch = {};
  const emailMatch = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  const email = emailMatch?.[0];
  let linkedinUrl;
  const liFull = text.match(/https?:\/\/(www\.)?linkedin\.com\/in\/[\w-]+\/?/i);
  if (liFull) linkedinUrl = liFull[0].replace(/\/$/, "");
  else {
    const liShort = text.match(/linkedin\.com\/in\/[\w-]+/i);
    if (liShort) linkedinUrl = `https://www.${liShort[0]}`;
  }
  const phoneMatch = text.match(/\+?\d[\d\s().-]{8,}\d/);
  const phoneRaw = phoneMatch?.[0]?.replace(/\s+/g, " ").trim();
  const phoneTel = phoneRaw?.replace(/[^\d+]/g, "") || undefined;

  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const firstLine = lines[0] || "";
  const nameGuess = firstLine.length < 80 ? firstLine : "";

  if (email || linkedinUrl || phoneRaw) {
    patch.contact = {};
    if (email) {
      patch.contact.email = email;
      patch.contact.emailDisplay = email;
      patch.contact.emailJsToEmail = email;
    }
    if (linkedinUrl) patch.contact.linkedinUrl = linkedinUrl;
    if (phoneRaw) {
      patch.contact.phoneDisplay = phoneRaw;
      if (phoneTel) patch.contact.phoneTel = phoneTel;
    }
  }

  if (nameGuess && /^[A-Za-z .'-]+$/.test(nameGuess)) {
    const parts = nameGuess.split(/\s+/).filter(Boolean);
    const accent = parts.pop() || "";
    const primary = parts.join(" ");
    patch.profile = {
      fullName: nameGuess,
      navBrand: nameGuess,
      footerName: nameGuess,
      imageAlt: nameGuess,
    };
    if (primary && accent) {
      patch.hero = {
        namePrimary: primary,
        nameAccent: accent,
      };
    }
  }

  return patch;
}

async function runLlm(text) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) {
    console.error("OPENAI_API_KEY is not set.");
    process.exit(1);
  }
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `You convert resume plain text into JSON for a portfolio site. ${SCHEMA_HINT}`,
        },
        {
          role: "user",
          content: `Resume text:\n\n${text.slice(0, 120000)}`,
        },
      ],
    }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`OpenAI API error ${res.status}: ${err}`);
  }
  const data = await res.json();
  const raw = data.choices?.[0]?.message?.content;
  if (!raw) throw new Error("Empty LLM response");
  return JSON.parse(raw);
}

function deepMergeObjects(a, b) {
  if (!b || typeof b !== "object" || Array.isArray(b)) return a;
  const out = { ...a };
  for (const k of Object.keys(b)) {
    const bv = b[k];
    if (bv === undefined) continue;
    const av = a[k];
    if (bv && typeof bv === "object" && !Array.isArray(bv) && av && typeof av === "object" && !Array.isArray(av)) {
      out[k] = deepMergeObjects(av, bv);
    } else {
      out[k] = bv;
    }
  }
  return out;
}

async function main() {
  const text = await readPdfText();
  fs.mkdirSync(path.dirname(outTxt), { recursive: true });
  fs.writeFileSync(outTxt, text, "utf8");
  console.log(`Wrote ${path.relative(root, outTxt)} (${text.length} chars)`);

  const baseHeuristic = heuristics(text);
  let merged = baseHeuristic;

  const apiKey = process.env.OPENAI_API_KEY;
  const useLlm = forceLlm || (!textOnly && apiKey);

  if (forceLlm && !apiKey) {
    console.error("--llm requires OPENAI_API_KEY");
    process.exit(1);
  }

  if (useLlm && apiKey) {
    console.log("Calling OpenAI for structured extraction…");
    try {
      const llmPatch = await runLlm(text);
      merged = deepMergeObjects(baseHeuristic, llmPatch);
    } catch (e) {
      console.error(e.message || e);
      if (forceLlm) process.exit(1);
      console.warn("Falling back to heuristics only.");
      merged = baseHeuristic;
    }
  } else {
    merged = baseHeuristic;
    if (!textOnly && !apiKey) {
      console.log("No OPENAI_API_KEY; wrote heuristic patch only. Set the key or use npm run content:sync with --llm after exporting OPENAI_API_KEY.");
    }
  }

  fs.mkdirSync(path.dirname(outJson), { recursive: true });
  fs.writeFileSync(outJson, `${JSON.stringify(merged, null, 2)}\n`, "utf8");
  console.log(`Wrote ${path.relative(root, outJson)}`);

  if (copyPublic) {
    fs.mkdirSync(path.dirname(publicPdf), { recursive: true });
    fs.copyFileSync(pdfPath, publicPdf);
    console.log(`Copied PDF to ${path.relative(root, publicPdf)}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
