import { Config } from "@remotion/cli/config";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// Los assets de cada video viven en /videos/<slug>/ y se usan con staticFile("<slug>/archivo.ext")
Config.setPublicDir(path.join(process.cwd(), "..", "videos"));
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(92);
Config.setOverwriteOutput(true);
Config.setConcurrency(Math.max(1, Math.min(4, os.cpus().length)));

// En la nube (Claude Code web / iPhone) usamos el Chrome headless que ya trae el contenedor,
// porque la descarga automática de Remotion puede estar bloqueada por la red.
function findBrowser(): string | undefined {
  if (process.env.REMOTION_BROWSER && fs.existsSync(process.env.REMOTION_BROWSER)) {
    return process.env.REMOTION_BROWSER;
  }
  const base = "/opt/pw-browsers";
  if (!fs.existsSync(base)) return undefined;
  for (const dir of fs.readdirSync(base)) {
    if (!dir.startsWith("chromium_headless_shell-")) continue;
    const p = path.join(base, dir, "chrome-headless-shell-linux64", "chrome-headless-shell");
    if (fs.existsSync(p)) return p;
  }
  return undefined;
}
const browser = findBrowser();
if (browser) Config.setBrowserExecutable(browser);
