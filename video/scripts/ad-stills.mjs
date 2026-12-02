// ADS1 — renders one still per scene (at ~75 % of its voice-over) for review,
// plus a contact sheet: node video/scripts/ad-stills.mjs tutors fr <outDir>
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { readFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const [ad = "tutors", locale = "fr", outDir = join(root, "out", "ads", "stills")] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const PACING = { intro: 0.3, lead: 0.2, tail: 0.35, outroHold: 2.6, fps: 30 };
const manifest = JSON.parse(readFileSync(join(root, "public", "ads", ad, `${locale}.json`), "utf8"));
let cursor = Math.round(PACING.intro * PACING.fps);
const frames = [];
for (const [i, s] of manifest.scenes.entries()) {
  const lead = Math.round(PACING.lead * PACING.fps);
  const vo = Math.ceil(s.duration * PACING.fps);
  const len = lead + vo + Math.round(PACING.tail * PACING.fps) + (i === manifest.scenes.length - 1 ? Math.round(PACING.outroHold * PACING.fps) : 0);
  frames.push({ id: s.id, frame: cursor + lead + Math.round(vo * 0.8) });
  cursor += len;
}
const serveUrl = await bundle({ entryPoint: join(root, "src", "index.ts") });
const composition = await selectComposition({ serveUrl, id: `Ad-${ad}-${locale}`, inputProps: {} });
for (const [i, f] of frames.entries()) {
  const output = join(outDir, `${ad}-${String(i + 1).padStart(2, "0")}-${f.id}.png`);
  await renderStill({ serveUrl, composition, frame: f.frame, output, scale: 0.5 });
  console.log(`still ${f.id} @${f.frame}`);
}
