import fs from "node:fs";
import path from "node:path";

const outDir = path.join(process.cwd(), "out");
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");

if (!fs.existsSync(outDir)) {
  process.exit(0);
}

// Prevent GitHub Pages Jekyll from ignoring _next/ static files
fs.writeFileSync(path.join(outDir, ".nojekyll"), "");

// Kök düzen tüm sayfaları lang="tr" ile üretir; İngilizce ve Almanca sayfaların
// <html lang> değerini arama motorları ve ekran okuyucular için düzelt.
for (const locale of ["en", "de"]) {
  const dir = path.join(outDir, locale);
  if (!fs.existsSync(dir)) continue;
  const walk = (d) => {
    for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith(".html")) {
        const html = fs.readFileSync(full, "utf8");
        const updated = html.replace('<html lang="tr"', `<html lang="${locale}"`);
        if (updated !== html) fs.writeFileSync(full, updated, "utf8");
      }
    }
  };
  walk(dir);
}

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
