/**
 * TUTOR-CAPSULE2 — builds the audio of one training capsule from the web
 * app's own content (src/content/training), so the video always says exactly
 * what the interactive module teaches.
 *
 *   node --env-file=video/.env --import tsx video/scripts/build-capsule.ts welcome [--force] [--no-music]
 *
 * Writes into video/public/capsules/<slug>/:
 *   <locale>/<n>.mp3   narration of scene n (ElevenLabs, slowed to SPEED)
 *   <locale>.json      manifest: scenes, durations, word timings (karaoke captions)
 *   music.mp3          instrumental bed shared by both languages
 * Existing audio is kept unless --force, so credits are spent once.
 * The key is read from the environment and never printed.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { TRAINING_MODULES } from "../../src/content/training/index";
import { ALEX_VOICES, ELEVENLABS_MODEL_ID } from "../src/voices";

type Locale = "fr" | "en";
const LOCALES: Locale[] = ["fr", "en"];
const SPEED = 0.9;
const VOICE_SETTINGS = { stability: 0.55, similarity_boost: 0.75, style: 0.1, use_speaker_boost: true, speed: SPEED };
const MUSIC_PROMPT =
  "Warm, modern and uplifting background music for an educational motion-graphics video. Soft felt piano, light plucked synths, " +
  "airy pads and a gentle pulse around 90 BPM. Calm, confident and friendly, never busy, leaves room for a voice-over. Instrumental only, smooth fade out.";

export interface CapsuleWord {
  text: string;
  start: number;
  end: number;
}
export interface CapsuleManifest {
  slug: string;
  number: number;
  locale: Locale;
  title: string;
  accent: string;
  music: string | null;
  scenes: { icon: string; visual: string; line: string; audio: string; duration: number; words: CapsuleWord[] }[];
}

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function wordsFromAlignment(alignment: { characters: string[]; character_start_times_seconds: number[]; character_end_times_seconds: number[] }): CapsuleWord[] {
  const words: CapsuleWord[] = [];
  let current: CapsuleWord | null = null;
  alignment.characters.forEach((char, i) => {
    if (/\s/.test(char)) {
      if (current) words.push(current);
      current = null;
      return;
    }
    if (!current) current = { text: "", start: alignment.character_start_times_seconds[i], end: 0 };
    current.text += char;
    current.end = alignment.character_end_times_seconds[i];
  });
  if (current) words.push(current);
  return words;
}

async function elevenlabs(path: string, body: unknown): Promise<Response> {
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) throw new Error("ELEVENLABS_API_KEY is not set (video/.env)");
  const response = await fetch(`https://api.elevenlabs.io${path}`, {
    method: "POST",
    headers: { "xi-api-key": key, "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    const detail = (await response.text()).slice(0, 300).replace(/sk_[A-Za-z0-9]+/g, "sk_***");
    throw new Error(`ElevenLabs ${response.status} on ${path.split("?")[0]}: ${detail}`);
  }
  return response;
}

async function main() {
  const args = process.argv.slice(2);
  const slug = args.find((a) => !a.startsWith("--"));
  const force = args.includes("--force");
  const noMusic = args.includes("--no-music");
  const module = TRAINING_MODULES.find((m) => m.slug === slug);
  if (!module) throw new Error(`Unknown module. Known: ${TRAINING_MODULES.map((m) => m.slug).join(", ")}`);
  const base = join(root, "public", "capsules", module.slug);

  let longest = 0;
  for (const locale of LOCALES) {
    const dir = join(base, locale);
    mkdirSync(dir, { recursive: true });
    const timingFile = join(dir, "timings.json");
    const timings: Record<string, { duration: number; words: CapsuleWord[]; text: string }> = existsSync(timingFile) ? JSON.parse(readFileSync(timingFile, "utf8")) : {};
    const scenes = module.capsule.scenes;
    const manifest: CapsuleManifest = { slug: module.slug, number: module.number, locale, title: module.title[locale], accent: module.accent, music: null, scenes: [] };

    for (const [i, scene] of scenes.entries()) {
      const text = scene.line[locale];
      const file = join(dir, `${i + 1}.mp3`);
      const cached = timings[i + 1];
      if (!force && existsSync(file) && cached && cached.text === text) {
        console.log(`keep ${module.slug}/${locale}/${i + 1}.mp3`);
      } else {
        const response = await elevenlabs(`/v1/text-to-speech/${ALEX_VOICES[locale].voiceId}/with-timestamps?output_format=mp3_44100_128`, {
          text,
          model_id: ELEVENLABS_MODEL_ID,
          language_code: locale,
          voice_settings: VOICE_SETTINGS,
          previous_text: scenes[i - 1]?.line[locale],
          next_text: scenes[i + 1]?.line[locale],
        });
        const data = (await response.json()) as { audio_base64: string; alignment: Parameters<typeof wordsFromAlignment>[0] };
        writeFileSync(file, Buffer.from(data.audio_base64, "base64"));
        const words = wordsFromAlignment(data.alignment);
        timings[i + 1] = { text, words, duration: words.at(-1)?.end ?? 0 };
        writeFileSync(timingFile, JSON.stringify(timings));
        console.log(`voice ${module.slug}/${locale}/${i + 1}.mp3 (${timings[i + 1].duration.toFixed(1)} s)`);
      }
      manifest.scenes.push({ icon: scene.icon, visual: scene.visual, line: text, audio: `capsules/${module.slug}/${locale}/${i + 1}.mp3`, duration: timings[i + 1].duration, words: timings[i + 1].words });
    }
    longest = Math.max(longest, manifest.scenes.reduce((sum, s) => sum + s.duration + 0.7, 0) + 8);
    writeFileSync(join(base, `${locale}.json`), JSON.stringify(manifest, null, 1));
  }

  const musicFile = join(base, "music.mp3");
  if (!noMusic && (force || !existsSync(musicFile))) {
    const response = await elevenlabs(`/v1/music?output_format=mp3_44100_128`, {
      prompt: MUSIC_PROMPT,
      music_length_ms: Math.min(600000, Math.ceil(longest * 1000)),
      force_instrumental: true,
    });
    writeFileSync(musicFile, Buffer.from(await response.arrayBuffer()));
    console.log(`music ${module.slug}/music.mp3 (${Math.round(longest)} s)`);
  }
  // A module without its own track uses the shared one (capsules/music.mp3).
  const sharedMusic = join(root, "public", "capsules", "music.mp3");
  const music = existsSync(musicFile) ? `capsules/${module.slug}/music.mp3` : existsSync(sharedMusic) ? "capsules/music.mp3" : null;
  if (music) {
    for (const locale of LOCALES) {
      const path = join(base, `${locale}.json`);
      const manifest = JSON.parse(readFileSync(path, "utf8")) as CapsuleManifest;
      manifest.music = music;
      writeFileSync(path, JSON.stringify(manifest, null, 1));
    }
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
