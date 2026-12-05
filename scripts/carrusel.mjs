#!/usr/bin/env node
// Uso: node scripts/carrusel.mjs <carpeta en videos/> [n,n,...]   (lee fichas.json, exporta PNG 1080x1350 a out/<carpeta>/)
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const slug = process.argv[2];
const only = process.argv[3]?.split(",").map(Number);
const fichas = JSON.parse(fs.readFileSync(path.join(root, "videos", slug, "fichas.json"), "utf8"));
const outDir = path.join(root, "out", slug);
fs.mkdirSync(outDir, { recursive: true });
fichas.forEach((f, i) => {
  const n = i + 1;
  if (only && !only.includes(n)) return;
  const props = path.join(outDir, `.ficha-${n}.json`);
  fs.writeFileSync(props, JSON.stringify(f));
  const out = path.join(outDir, `ficha-${String(n).padStart(2, "0")}.png`);
  execFileSync("npx", ["remotion", "still", "src/index.ts", "Ficha", out, `--props=${props}`, "--frame=0"], { cwd: path.join(root, "studio"), stdio: "ignore" });
  console.log("✓", out);
});
