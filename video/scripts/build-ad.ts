/**
 * ADS1 — builds the audio of one promotional video:
 *
 *   node --env-file=video/.env --import tsx video/scripts/build-ad.ts tutors fr [--force] [--force-music]
 *
 * Writes into video/public/ads/:
 *   <ad>/<locale>/<n>.mp3   voice-over of scene n (ElevenLabs, with timestamps)
 *   <ad>/<locale>.json      manifest: scenes, durations, word timings
 *   <ad>/music.mp3          instrumental track (ElevenLabs Music)
 *   sfx/<name>.mp3          shared sound effects (ElevenLabs Sound Effects)
 * Existing audio is kept unless --force / --force-music, so credits are spent once.
 * The key is read from the environment and never printed.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ADS, AD_MODEL_ID, AD_PACING, AD_SFX, AD_VOICE_SETTINGS, type AdId, type AdLocale } from "../src/ads/content";

export interface AdWord { text: string; start: number; end: number }
export interface AdManifest {
  ad: AdId;
  locale: AdLocale;
  music: string | null;
  scenes: { id: string; line: string; audio: string; duration: number; words: AdWord[] }[];
}

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "public", "ads");

function wordsFromAlignment(alignment: { characters: string[]; character_start_times_seconds: number[]; character_end_times_seconds: number[] }): AdWord[] {
  const words: AdWord[] = [];
  let current: AdWord | null = null;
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
  const [adId, localeArg] = args.filter((a) => !a.startsWith("--"));
  const force = args.includes("--force");
  const forceMusic = args.includes("--force-music");
  const ad = ADS[adId as AdId];
  if (!ad) throw new Error(`Unknown ad. Known: ${Object.keys(ADS).join(", ")}`);
  const locale = (localeArg ?? "fr") as AdLocale;
  const dir = join(publicDir, ad.id, locale);
  mkdirSync(dir, { recursive: true });

  // --- voice-over ---------------------------------------------------------
  const timingFile = join(dir, "timings.json");
  const timings: Record<string, { text: string; duration: number; words: AdWord[] }> = existsSync(timingFile) ? JSON.parse(readFileSync(timingFile, "utf8")) : {};
  const manifest: AdManifest = { ad: ad.id, locale, music: null, scenes: [] };
  for (const [i, scene] of ad.scenes.entries()) {
    const text = scene.line[locale];
    const n = String(i + 1);
    const file = join(dir, `${n}.mp3`);
    if (!force && existsSync(file) && timings[n]?.text === text) {
      console.log(`keep ${ad.id}/${locale}/${n}.mp3`);
    } else {
      const response = await elevenlabs(`/v1/text-to-speech/${ad.voice[locale].voiceId}/with-timestamps?output_format=mp3_44100_192`, {
        text,
        model_id: ad.model ?? AD_MODEL_ID,
        language_code: locale,
        voice_settings: ad.voiceSettings ?? AD_VOICE_SETTINGS,
        previous_text: ad.scenes[i - 1]?.line[locale],
        next_text: ad.scenes[i + 1]?.line[locale],
      });
      const data = (await response.json()) as { audio_base64: string; alignment: Parameters<typeof wordsFromAlignment>[0] };
      writeFileSync(file, Buffer.from(data.audio_base64, "base64"));
      const words = wordsFromAlignment(data.alignment);
      timings[n] = { text, words, duration: words.at(-1)?.end ?? 0 };
      writeFileSync(timingFile, JSON.stringify(timings));
      console.log(`voice ${ad.id}/${locale}/${n}.mp3 (${timings[n].duration.toFixed(2)} s)`);
    }
    manifest.scenes.push({ id: scene.id, line: text, audio: `ads/${ad.id}/${locale}/${n}.mp3`, duration: timings[n].duration, words: timings[n].words });
  }
  const pacing = ad.pacing ?? AD_PACING;
  const total = pacing.intro + manifest.scenes.reduce((sum, s) => sum + pacing.lead + s.duration + pacing.tail, 0) + pacing.outroHold;
  console.log(`total ≈ ${total.toFixed(1)} s`);

  // --- music ----------------------------------------------------------------
  const musicFile = join(publicDir, ad.id, "music.mp3");
  if (forceMusic || !existsSync(musicFile)) {
    const response = await elevenlabs(`/v1/music?output_format=mp3_44100_192`, {
      prompt: ad.musicPrompt,
      music_length_ms: Math.ceil((total + 3) * 1000),
      force_instrumental: true,
    });
    writeFileSync(musicFile, Buffer.from(await response.arrayBuffer()));
    console.log(`music ${ad.id}/music.mp3 (${Math.ceil(total + 3)} s)`);
  } else console.log(`keep ${ad.id}/music.mp3`);
  manifest.music = `ads/${ad.id}/music.mp3`;

  // --- sound effects ------------------------------------------------------------
  const sfxDir = join(publicDir, "sfx");
  mkdirSync(sfxDir, { recursive: true });
  for (const [name, sfx] of Object.entries(AD_SFX)) {
    const file = join(sfxDir, `${name}.mp3`);
    if (existsSync(file)) continue;
    const response = await elevenlabs(`/v1/sound-generation?output_format=mp3_44100_192`, { text: sfx.prompt, duration_seconds: sfx.seconds, prompt_influence: 0.6 });
    writeFileSync(file, Buffer.from(await response.arrayBuffer()));
    console.log(`sfx ${name}.mp3`);
  }

  writeFileSync(join(publicDir, ad.id, `${locale}.json`), JSON.stringify(manifest, null, 1));
  console.log(`manifest ads/${ad.id}/${locale}.json`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
