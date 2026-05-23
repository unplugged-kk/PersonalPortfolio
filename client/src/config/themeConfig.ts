/**
 * Central design + behavior knobs for the neo-terminal portfolio.
 *
 * Most users should only need to edit this file to retheme. Color tokens
 * are pushed into CSS variables at runtime by `applyThemeConfig`, so the
 * Tailwind utility classes (`text-accent`, `bg-background`, ...) follow
 * along automatically.
 *
 * Copy/content lives in `client/src/data/siteContent.ts` and
 * `generated.resume.json` — not here.
 */

/* ----------------------------- accent palettes ---------------------------- */

export type AccentName = "emerald" | "amber" | "cyan" | "violet";

type AccentSwatch = {
  /** Bright color used for primary highlights, links, key metrics. */
  accent: string;
  /** Dimmer accent for hovers, borders, secondary highlights. */
  accentDim: string;
};

const ACCENT_PALETTES: Record<AccentName, AccentSwatch> = {
  emerald: { accent: "142 71% 65%", accentDim: "142 50% 40%" },
  amber: { accent: "36 100% 60%", accentDim: "36 80% 42%" },
  cyan: { accent: "180 78% 60%", accentDim: "180 60% 40%" },
  violet: { accent: "265 85% 70%", accentDim: "265 60% 45%" },
};

/* -------------------------------- knobs ----------------------------------- */

export type SectionKey =
  | "about"
  | "projects"
  | "experience"
  | "skills"
  | "openSource"
  | "writing"
  | "achievements"
  | "contact";

export type ThemeConfig = {
  /** Brand accent. Editing this is the single-knob way to retheme. */
  accent: AccentName;
  /** Single font family used everywhere — picks from a CDN font set. */
  font: "JetBrains Mono" | "IBM Plex Mono" | "Fira Code" | "Geist Mono";
  /** Show the dotted grid background pattern. */
  showGrid: boolean;
  /** Show CRT-style horizontal scanlines overlay (subtle). */
  showScanlines: boolean;
  /** Blinking cursor next to headings. */
  blinkingCursor: boolean;
  /** Show the bottom status bar ("uptime / build / version") */
  showStatusBar: boolean;
  /** Which sections to render, in order. Remove or reorder freely. */
  sectionsOrder: SectionKey[];
  /** Prompt symbol used in section headings and CTAs. */
  promptSymbol: string;
  /** Build/version string surfaced in the footer. Can be overridden by env. */
  buildId: string;
};

export const themeConfig: ThemeConfig = {
  accent: "emerald",
  font: "JetBrains Mono",
  showGrid: true,
  showScanlines: false,
  blinkingCursor: true,
  showStatusBar: true,
  sectionsOrder: [
    "about",
    "projects",
    "experience",
    "skills",
    "openSource",
    "writing",
    "achievements",
    "contact",
  ],
  promptSymbol: "$",
  buildId: import.meta.env.VITE_BUILD_ID ?? "local-dev",
};

/* ---------------- runtime token application (CSS variables) --------------- */

const FONT_URLS: Record<ThemeConfig["font"], string> = {
  "JetBrains Mono":
    "https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap",
  "IBM Plex Mono":
    "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap",
  "Fira Code":
    "https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600;700&display=swap",
  "Geist Mono":
    "https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500;600;700&display=swap",
};

/**
 * Push the resolved theme config to CSS variables. Idempotent — safe to call
 * multiple times. Should run once at app boot, before paint.
 */
export function applyThemeConfig(cfg: ThemeConfig = themeConfig) {
  if (typeof document === "undefined") return;
  const swatch = ACCENT_PALETTES[cfg.accent];
  const root = document.documentElement;
  root.style.setProperty("--accent-h-s-l", swatch.accent);
  root.style.setProperty("--accent-dim-h-s-l", swatch.accentDim);
  root.style.setProperty("--font-stack", `"${cfg.font}", ui-monospace, "SFMono-Regular", Menlo, monospace`);
  root.dataset.grid = cfg.showGrid ? "on" : "off";
  root.dataset.scanlines = cfg.showScanlines ? "on" : "off";

  // Inject the chosen font stylesheet once.
  const id = "kk-font-link";
  let link = document.getElementById(id) as HTMLLinkElement | null;
  const href = FONT_URLS[cfg.font];
  if (!link) {
    link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }
  if (link.href !== href) link.href = href;
}

export const isSectionEnabled = (key: SectionKey, cfg: ThemeConfig = themeConfig) =>
  cfg.sectionsOrder.includes(key);
