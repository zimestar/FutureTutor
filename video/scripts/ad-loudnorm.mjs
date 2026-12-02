// ADS1 — two-pass EBU R128 loudness normalisation (−14 LUFS, −1.5 dBTP) of the
// rendered ads, video stream copied untouched:
//   node video/scripts/ad-loudnorm.mjs <in.mp4> <out.mp4>
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const [input, output] = process.argv.slice(2);
const npx = process.platform === "win32" ? "npx.cmd" : "npx";
const run = (args) => spawnSync(npx, ["remotion", "ffmpeg", ...args], { cwd: root, encoding: "utf8", shell: process.platform === "win32" });

const target = "I=-14:TP=-1.5:LRA=11";
const pass1 = run(["-hide_banner", "-nostats", "-i", input, "-vn", "-af", `loudnorm=${target}:print_format=json`, "-f", "null", "-"]);
const json = JSON.parse(pass1.stderr.slice(pass1.stderr.lastIndexOf("{"), pass1.stderr.lastIndexOf("}") + 1));
console.log(`measured: ${json.input_i} LUFS, peak ${json.input_tp} dBTP`);
const filter = `loudnorm=${target}:measured_I=${json.input_i}:measured_TP=${json.input_tp}:measured_LRA=${json.input_lra}:measured_thresh=${json.input_thresh}:offset=${json.target_offset}:linear=true`;
const pass2 = run(["-hide_banner", "-loglevel", "error", "-y", "-i", input, "-c:v", "copy", "-af", filter, "-ar", "48000", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", output]);
if (pass2.status !== 0) throw new Error(pass2.stderr);
const check = run(["-hide_banner", "-nostats", "-i", output, "-vn", "-af", `loudnorm=${target}:print_format=json`, "-f", "null", "-"]);
const after = JSON.parse(check.stderr.slice(check.stderr.lastIndexOf("{"), check.stderr.lastIndexOf("}") + 1));
console.log(`normalised: ${after.input_i} LUFS, peak ${after.input_tp} dBTP → ${output}`);
