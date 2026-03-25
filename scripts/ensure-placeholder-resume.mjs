import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const target = path.resolve(__dirname, "..", "client", "public", "resume.pdf");

if (fs.existsSync(target)) {
  process.exit(0);
}

fs.mkdirSync(path.dirname(target), { recursive: true });

// Minimal valid single-page PDF (placeholder — replace with your real CV).
const pdf = `%PDF-1.1
1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj
2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj
3 0 obj<</Type/Page/MediaBox[0 0 612 792]/Parent 2 0 R>>endobj
trailer<</Size 4/Root 1 0 R>>
startxref
178
%%EOF`;

fs.writeFileSync(target, pdf);
console.log("ensure-placeholder-resume: created client/public/resume.pdf (replace with your CV).");
