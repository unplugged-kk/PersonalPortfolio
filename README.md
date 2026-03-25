# Personal portfolio (static)

React + Vite + Tailwind single-page portfolio for a platform / infrastructure engineering lead. **No backend** — deploy the `dist/` folder to any static host (recommended: **Cloudflare Pages**). Contact form uses [EmailJS](https://www.emailjs.com/) in the browser with a `mailto:` fallback.

## Prerequisites

- **Node.js 20+** (see `.nvmrc`)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

```bash
npm run preview   # production build preview
npm run check     # TypeScript (no emit)
npm run build     # output in dist/
```

## Environment variables (EmailJS)

Copy `.env.example` to `.env` in the project root (Vite reads env from the directory where `vite.config.ts` lives — the repo root).

| Variable | Description |
|----------|-------------|
| `VITE_EMAILJS_SERVICE_ID` | EmailJS service ID |
| `VITE_EMAILJS_TEMPLATE_ID` | Template ID |
| `VITE_EMAILJS_PUBLIC_KEY` | Public key (safe to expose in the client bundle) |

If these are unset, the contact form opens the visitor’s mail client with a pre-filled message.

## Resume PDF

- Place your real CV at **`client/public/resume.pdf`** (overwrites the auto-generated placeholder from `postinstall`), **or** keep the canonical copy under **`content/resume.pdf`** and run sync (see below).
- The hero **Download Resume** button links to `/resume.pdf`.

## Docker (production-like preview)

Builds the static site with Node, serves with nginx (SPA fallback):

```bash
docker compose up --build
```

Open [http://localhost:8080](http://localhost:8080). Useful to validate layout and assets the same way a CDN would serve them.

## Update site copy from your CV (PDF)

1. Save your CV as **`content/resume.pdf`**.
2. Run one of:
   - **`npm run content:extract`** — extracts text to `content/extracted-resume.txt` (gitignored) and writes a **heuristic** patch to `client/src/data/generated.resume.json` (email, phone, LinkedIn, guessed name).
   - **`npm run content:sync`** — same, and if **`OPENAI_API_KEY`** is set (**environment** or **repo-root `.env`** — the sync script loads `.env` without overriding existing env vars), merges in **structured** fields from an OpenAI chat model (default `gpt-4o-mini`, override with `OPENAI_MODEL`).
   - **`npm run content:sync:llm`** — **requires** `OPENAI_API_KEY`; fails if the API call fails (no silent fallback).
3. Review **`client/src/data/generated.resume.json`**. It is **merged** on top of defaults in [`client/src/data/siteContent.ts`](client/src/data/siteContent.ts) — curated sections (case studies, certifications, etc.) stay unless the patch overrides them.
4. Optional: add **`--copy-public`** to the script to copy the PDF to `client/public/resume.pdf`, or use **`npm run build:with-resume`** (runs sync with `--copy-public` then `npm run build`). That command requires **`content/resume.pdf`** to exist.

`content/resume.pdf` is **gitignored** by default so your CV is not committed; keep a local copy or inject it in CI when needed.

Static hosts do **not** run PDF parsing; run sync **before** `npm run build` locally or in CI, then commit `generated.resume.json` if you want reproducible deploys.

## Deploy: Cloudflare Pages (recommended)

1. Push this repo to GitHub.
2. In [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → Connect Git.
3. Build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `/` (repository root)
4. **Environment variables:** add the three `VITE_EMAILJS_*` variables if you use EmailJS.
5. **Custom domain (optional):** attach your domain in Pages → Custom domains (free SSL).

`client/public/_redirects` contains `/* /index.html 200` so client-side routing (e.g. direct loads of non-root paths) works on Cloudflare.

After you set a custom domain, update canonical URLs in:

- `client/index.html` (`og:url`, `link rel="canonical"`, JSON-LD)
- `client/public/robots.txt` and `client/public/sitemap.xml`

## Deploy: GitHub Pages

This repo includes **`.github/workflows/deploy.yml`**, which builds and deploys with **GitHub Actions** + **GitHub Pages**.

1. Repository **Settings** → **Pages** → **Build and deployment** → Source: **GitHub Actions**.
2. Push to `main`; the workflow uploads `dist/` as a Pages artifact.

`npm run build` also writes **`dist/404.html`** (copy of `index.html`) so SPAs work on GitHub Pages when users hit unknown paths.

To publish to a **user site** repo (e.g. `username.github.io`), either use that repository as the Pages source or add a workflow step to deploy to that repo (requires a personal access token).

## Migration notes (from Replit)

- Removed Express, Drizzle/Postgres, Passport, and Replit-only Vite plugins.
- **Development** is plain `vite` (no Node server).
- **Production** is static files only under `dist/`.

## License

MIT
