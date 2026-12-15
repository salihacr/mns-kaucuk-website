// MapLibre'nin harita çizim işçisini (web worker) public/ altına kopyalar.
// Paketleyici bu dosyayı kendisi çıkaramadığı için dev ve build öncesinde otomatik çalışır.
import fs from "node:fs";
import path from "node:path";

const src = path.join(process.cwd(), "node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs");
const destDir = path.join(process.cwd(), "public/assets/vendor");
if (!fs.existsSync(src)) {
  console.warn("[map] maplibre-gl bulunamadı; önce npm install çalıştırın.");
  process.exit(0);
}
fs.mkdirSync(destDir, { recursive: true });
fs.copyFileSync(src, path.join(destDir, "maplibre-gl-worker.mjs"));
