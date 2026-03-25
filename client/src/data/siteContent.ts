import generatedPatch from "./generated.resume.json";
import { defaultSiteContent } from "./defaults";
import type { ExperienceEntry, ResumeContentPatch, SiteContent } from "./siteContentTypes";
import type { ExperienceIconKey } from "./iconRegistry";

const EXPERIENCE_ICON_KEYS = new Set<string>(["ship", "cloud", "database", "server"]);

function normalizeCompanyName(s: string) {
  return s
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[^a-z0-9\s]/g, "")
    .trim();
}

/** Merge PDF/LLM rows with defaults so required fields (e.g. iconColor) always exist. */
function normalizeExperienceEntries(
  entries: Partial<ExperienceEntry>[],
  baseEntries: ExperienceEntry[],
): ExperienceEntry[] {
  return entries.map((e, i) => {
    const byCompany = baseEntries.find(
      (b) => normalizeCompanyName(b.company) === normalizeCompanyName(e.company ?? ""),
    );
    const base = byCompany ?? baseEntries[i];
    const merged = { ...(base ?? {}), ...e } as ExperienceEntry;
    const pr = e.responsibilities ?? [];
    const br = base?.responsibilities ?? [];
    const responsibilities = pr.length >= 3 || br.length === 0 ? pr : br;
    const pt = e.technologies ?? [];
    const bt = base?.technologies ?? [];
    const technologies = pt.length >= 4 || bt.length === 0 ? pt : bt;
    return {
      title: merged.title,
      company: merged.company,
      duration: merged.duration,
      location: merged.location,
      description: merged.description || base?.description || "",
      responsibilities,
      technologies,
      iconKey: EXPERIENCE_ICON_KEYS.has(merged.iconKey) ? merged.iconKey : ("cloud" as ExperienceIconKey),
      iconColor: merged.iconColor || base?.iconColor || "bg-primary text-primary-foreground",
    };
  });
}

function normalizeJsonLdKnowsAbout(
  base: string[],
  patch: { knowsAbout?: string | string[] } | undefined,
): string[] {
  const raw = patch?.knowsAbout;
  if (raw === undefined) return base;
  if (Array.isArray(raw)) return raw;
  if (typeof raw === "string") {
    return raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return base;
}

function mergeSiteContent(base: SiteContent, patch: ResumeContentPatch): SiteContent {
  return {
    ...base,
    profile: { ...base.profile, ...patch.profile },
    hero: { ...base.hero, ...patch.hero },
    about: {
      ...base.about,
      ...patch.about,
      keyAchievements: patch.about?.keyAchievements ?? base.about.keyAchievements,
      competencies: patch.about?.competencies ?? base.about.competencies,
    },
    experienceMeta: { ...base.experienceMeta, ...patch.experienceMeta },
    experience: patch.experience?.length
      ? normalizeExperienceEntries(patch.experience, base.experience)
      : base.experience,
    skillsMeta: { ...base.skillsMeta, ...patch.skillsMeta },
    skillCategories: patch.skillCategories?.length ? patch.skillCategories : base.skillCategories,
    contact: { ...base.contact, ...patch.contact },
    seo: {
      ...base.seo,
      ...patch.seo,
      jsonLd: {
        ...base.seo.jsonLd,
        ...patch.seo?.jsonLd,
        knowsAbout: normalizeJsonLdKnowsAbout(base.seo.jsonLd.knowsAbout, patch.seo?.jsonLd),
      },
    },
  };
}

export const siteContent = mergeSiteContent(defaultSiteContent, generatedPatch as ResumeContentPatch);

export type { SiteContent, ResumeContentPatch } from "./siteContentTypes";
