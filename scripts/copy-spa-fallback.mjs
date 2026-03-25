import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(__dirname, "..", "dist");
const indexHtml = path.join(dist, "index.html");
const notFoundHtml = path.join(dist, "404.html");

if (!fs.existsSync(indexHtml)) {
  console.error("copy-spa-fallback: dist/index.html not found. Run vite build first.");
  process.exit(1);
}

fs.copyFileSync(indexHtml, notFoundHtml);
console.log("copy-spa-fallback: wrote dist/404.html for GitHub Pages SPA routing.");
