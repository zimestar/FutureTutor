/**
 * TUTOR-AUTO1 — the online interview questions, spoken by the same voices and
 * settings as the training capsules (Nicolas FR, Eric EN), so the candidate
 * hears one continuous voice from training to interview.
 *
 *   node --env-file=video/.env --import tsx video/scripts/build-interview-voice.ts [--force]
 *
 * Writes public/interview/questions/<key>-<fr|en>.mp3 (served by the web app)
 * and a texts.json cache: a question is re-voiced only when its text changes.
 * The key is read from the environment and never printed.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { INTERVIEW_QUESTIONS } from "../../src/lib/interview/questions";
import { ALEX_VOICES, ELEVENLABS_MODEL_ID } from "../src/voices";

const VOICE_SETTINGS = { stability: 0.55, similarity_boost: 0.75, style: 0.1, use_speaker_boost: true, speed: 0.9 };
const out = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "public", "interview", "questions");

async function main() {
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) throw new Error("ELEVENLABS_API_KEY is not set (video/.env)");
  const force = process.argv.includes("--force");
  mkdirSync(out, { recursive: true });
  const cacheFile = join(out, "texts.json");
  const cache: Record<string, string> = existsSync(cacheFile) ? JSON.parse(readFileSync(cacheFile, "utf8")) : {};

  for (const question of INTERVIEW_QUESTIONS) {
    for (const locale of ["fr", "en"] as const) {
      const name = `${question.key}-${locale}`;
      const text = question.text[locale];
      const file = join(out, `${name}.mp3`);
      if (!force && existsSync(file) && cache[name] === text) {
        console.log(`keep ${name}.mp3`);
        continue;
      }
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${ALEX_VOICES[locale].voiceId}?output_format=mp3_44100_128`, {
        method: "POST",
        headers: { "xi-api-key": key, "content-type": "application/json" },
        body: JSON.stringify({ text, model_id: ELEVENLABS_MODEL_ID, language_code: locale, voice_settings: VOICE_SETTINGS }),
      });
      if (!response.ok) {
        const detail = (await response.text()).slice(0, 300).replace(/sk_[A-Za-z0-9]+/g, "sk_***");
        throw new Error(`ElevenLabs ${response.status}: ${detail}`);
      }
      writeFileSync(file, Buffer.from(await response.arrayBuffer()));
      cache[name] = text;
      writeFileSync(cacheFile, JSON.stringify(cache, null, 1));
      console.log(`voice ${name}.mp3`);
    }
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
