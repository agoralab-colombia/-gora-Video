#!/usr/bin/env node
// Uso: node scripts/render.mjs <slug> [--preview] [--still=segundos] [--safe]
//   <slug>       carpeta en /videos con spec.json (ej. demo)
//   --preview    render rápido a media resolución (para revisar)
//   --still=4.5  exporta un solo fotograma PNG en ese segundo
//   --safe       muestra las guías de zonas seguras
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const slug = args.find((a) => !a.startsWith("--"));
if (!slug) {
  console.error("Falta el slug. Ej: node scripts/render.mjs demo");
  process.exit(1);
}
const flag = (n) => args.find((a) => a === `--${n}` || a.startsWith(`--${n}=`));
const dir = path.join(root, "videos", slug);
const spec = JSON.parse(fs.readFileSync(path.join(dir, "spec.json"), "utf8"));

// Subtítulos desde archivo => se incrustan en las props
if (spec.captions?.src && !spec.captions.data) {
  spec.captions.data = JSON.parse(fs.readFileSync(path.join(root, "videos", spec.captions.src), "utf8"));
}
if (flag("safe")) spec.safeZones = true;
// Remotion mezcla las props con las del demo por defecto: anulamos explícitamente lo que el spec no define
for (const k of ["theme", "title", "background", "music", "sfx", "captions", "progressBar", "safeZones"]) {
  if (!(k in spec)) spec[k] = null;
}

const outDir = path.join(root, "out");
fs.mkdirSync(outDir, { recursive: true });
const propsFile = path.join(outDir, `.${slug}.props.json`);
fs.writeFileSync(propsFile, JSON.stringify(spec));

const studio = path.join(root, "studio");
const still = flag("still");
const common = ["src/index.ts", "Short", `--props=${propsFile}`];
let cmd;
if (still) {
  const t = Number(still.split("=")[1] ?? 0);
  const out = path.join(outDir, `${slug}-${t}s.png`);
  cmd = ["remotion", "still", ...common, out, `--frame=${Math.round(t * (spec.fps ?? 30))}`];
} else {
  const preview = !!flag("preview");
  const out = path.join(outDir, `${slug}${preview ? "-preview" : ""}.mp4`);
  cmd = ["remotion", "render", ...common, out, "--codec=h264", "--pixel-format=yuv420p", "--audio-codec=aac", "--audio-bitrate=192k"];
  cmd.push(preview ? "--scale=0.5" : "--crf=18");
  if (preview) cmd.push("--crf=28");
}
console.log("> npx", cmd.join(" "));
execFileSync("npx", cmd, { cwd: studio, stdio: "inherit" });
