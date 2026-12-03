import fs from "node:fs";
import path from "node:path";

const outDir = path.join(process.cwd(), "out");
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");

if (!fs.existsSync(outDir)) {
  process.exit(0);
}

// Prevent GitHub Pages Jekyll from ignoring _next/ static files
fs.writeFileSync(path.join(outDir, ".nojekyll"), "");

if (basePath) {
  const cssDir = path.join(outDir, "_next", "static", "css");
  if (fs.existsSync(cssDir)) {
    for (const file of fs.readdirSync(cssDir)) {
      if (!file.endsWith(".css")) continue;
      const fullPath = path.join(cssDir, file);
      const css = fs.readFileSync(fullPath, "utf8");
      const updated = css.replace(
        /url\((['"]?)\/assets\//g,
        `url($1${basePath}/assets/`
      );
      if (updated !== css) {
        fs.writeFileSync(fullPath, updated, "utf8");
      }
    }
  }
}
