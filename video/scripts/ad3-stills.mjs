// ADS3 — renders stills of a "One Line" film for review: one per station (end of its voice-over)
// plus optional extra frames. node video/scripts/ad3-stills.mjs parents3 16x9 [en|fr] [extraFrame ...]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { readFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const [ad = "parents3", ratio = "16x9", ...rest] = process.argv.slice(2);
const locale = rest[0] === "fr" || rest[0] === "en" ? rest.shift() : "en";
const extra = rest;
const outDir = join(root, "out", "ads3", "stills");
mkdirSync(outDir, { recursive: true });
const P = { intro: 0.6, lead: 0.25, tail: 0.6, outroHold: 3.2, fps: 30 };
const manifest = JSON.parse(readFileSync(join(root, "public", "ads", ad, `${locale}.json`), "utf8"));
let cursor = Math.round(P.intro * P.fps);
const frames = [];
for (const [i, s] of manifest.scenes.entries()) {
  const lead = Math.round(P.lead * P.fps);
  const vo = Math.ceil(s.duration * P.fps);
  const last = i === manifest.scenes.length - 1;
  const len = lead + vo + Math.round(P.tail * P.fps) + (last ? Math.round(P.outroHold * P.fps) : 0);
  frames.push({ id: s.id, frame: cursor + lead + vo + (last ? 40 : 4) });
  cursor += len;
}
for (const f of extra) frames.push({ id: `f${f}`, frame: Number(f) });
console.log("total", cursor, `${(cursor / P.fps).toFixed(2)} s`);
const serveUrl = await bundle({ entryPoint: join(root, "src", "index.ts") });
const composition = await selectComposition({ serveUrl, id: `Ad3-${ad}-${locale}-${ratio}`, inputProps: {} });
for (const [i, f] of frames.entries()) {
  const output = join(outDir, `${ad}-${locale}-${ratio}-${String(i + 1).padStart(2, "0")}-${f.id}.png`);
  await renderStill({ serveUrl, composition, frame: f.frame, output, scale: 0.5 });
  console.log(`still ${f.id} @${f.frame}`);
}
