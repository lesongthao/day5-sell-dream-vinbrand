import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDir, "..");
const publicDir = path.join(projectRoot, "web", "public");

const syncPairs = [
  [path.join(projectRoot, "assets", "day5"), path.join(publicDir, "assets", "day5")],
  [path.join(projectRoot, "data", "day5"), path.join(publicDir, "data", "day5")],
];

mkdirSync(publicDir, { recursive: true });
for (const [src, dst] of syncPairs) {
  if (!existsSync(src)) {
    throw new Error(`Thiếu thư mục nguồn cần đồng bộ: ${src}`);
  }
  rmSync(dst, { recursive: true, force: true });
  mkdirSync(path.dirname(dst), { recursive: true });
  cpSync(src, dst, { recursive: true });
}
console.log("[sync_public_assets] Đã đồng bộ assets/day5 và data/day5 vào web/public.");
