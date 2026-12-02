/**
 * ADS1 — one promotional video: backdrop, scenes on the voice-over timeline,
 * voice, music ducked under the voice, and sound effects on cues.
 * Data: public/ads/<ad>/<locale>.json (scripts/build-ad.ts).
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile } from "remotion";
import type { CalculateMetadataFunction } from "remotion";
import { AD_PACING, type AdId, type AdLocale } from "./content";
import { Backdrop, C, SceneContext, Watermark, type SceneCtx } from "./kit";
import { PARENT_SCENES } from "./scenes-parents";
import { TUTOR_SCENES } from "./scenes-tutors";
import type { Cue, SceneDef } from "./types";
import { BarSweep, SCENES_V2 } from "../ads2/scenes";

interface Word { text: string; start: number; end: number }
interface ManifestScene { id: string; line: string; audio: string; duration: number; words: Word[] }
interface Manifest { ad: AdId; locale: AdLocale; music: string | null; scenes: ManifestScene[] }

export type AdProps = { ad: AdId; locale: AdLocale; manifest: Manifest | null };

const FPS = AD_PACING.fps;
const OVERLAP = 10;
const SFX_VOLUME: Record<Cue["sfx"], number> = { whoosh: 0.32, swoosh: 0.28, pop: 0.38, click: 0.6, notify: 0.5, success: 0.45, riser: 0.45, impact: 0.55, tick: 0.3, shimmer: 0.35 };
const SCENES: Partial<Record<AdId, Record<string, SceneDef>>> = { tutors: TUTOR_SCENES, parents: PARENT_SCENES, ...SCENES_V2 };

interface Placed { scene: ManifestScene; def: SceneDef; start: number; len: number; ctx: SceneCtx; voFrames: number }

function layout(manifest: Manifest) {
  let cursor = Math.round(AD_PACING.intro * FPS);
  const lead = Math.round(AD_PACING.lead * FPS);
  const tail = Math.round(AD_PACING.tail * FPS);
  const placed: Placed[] = manifest.scenes.map((scene, i) => {
    const voFrames = Math.ceil(scene.duration * FPS);
    const last = i === manifest.scenes.length - 1;
    const len = lead + voFrames + tail + (last ? Math.round(AD_PACING.outroHold * FPS) : 0);
    const start = cursor;
    cursor += len;
    const dur = len + (last ? 0 : OVERLAP);
    const ctx: SceneCtx = { dur, vo: lead, words: scene.words.map((w) => ({ text: w.text, frame: lead + Math.round(w.start * FPS) })) };
    const def = SCENES[manifest.ad]?.[scene.id];
    if (!def) throw new Error(`No visual for scene ${manifest.ad}/${scene.id}`);
    return { scene, def, start, len, ctx, voFrames };
  });
  return { placed, total: cursor };
}

export const calculateAdMetadata: CalculateMetadataFunction<AdProps> = async ({ props }) => {
  const manifest = (await (await fetch(staticFile(`ads/${props.ad}/${props.locale}.json`))).json()) as Manifest;
  return { durationInFrames: layout(manifest).total, props: { ...props, manifest } };
};

function musicVolume(frame: number, total: number, voice: [number, number][]) {
  const RAMP = 9;
  let duck = 0;
  for (const [a, b] of voice) {
    const v = interpolate(frame, [a - RAMP, a, b, b + RAMP], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    duck = Math.max(duck, v);
  }
  const base = 0.4 - duck * 0.27;
  const fade = interpolate(frame, [0, 18, total - 45, total - 2], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return base * fade;
}

export function Ad({ manifest }: AdProps) {
  if (!manifest) return <AbsoluteFill style={{ background: C.navy }} />;
  const { placed, total } = layout(manifest);
  const voice = placed.map((p) => [p.start + p.ctx.vo, p.start + p.ctx.vo + p.voFrames] as [number, number]);
  const cues: { frame: number; sfx: Cue["sfx"]; volume: number }[] = [];
  placed.forEach((p, i) => {
    if (i > 0 && !p.def.quietStart) cues.push({ frame: p.start - 4, sfx: "whoosh", volume: SFX_VOLUME.whoosh });
    for (const cue of p.def.cues?.(p.ctx) ?? []) cues.push({ frame: p.start + cue.at, sfx: cue.sfx, volume: cue.volume ?? SFX_VOLUME[cue.sfx] });
  });
  return (
    <AbsoluteFill style={{ background: C.navy }}>
      <Backdrop accent={manifest.ad === "tutors" ? C.blue : "#7C6CF2"} second={manifest.ad === "tutors" ? C.mint : C.cyan} />
      {placed.map((p) => (
        <Sequence key={p.scene.id} from={p.start} durationInFrames={p.ctx.dur} name={p.scene.id}>
          <SceneContext.Provider value={p.ctx}>
            <p.def.Visual />
            {p.def.watermark === false ? null : <Watermark />}
          </SceneContext.Provider>
        </Sequence>
      ))}
      {manifest.ad.endsWith("2")
        ? placed.slice(1).map((p) => (
            <Sequence key={`sweep-${p.scene.id}`} from={p.start - 8} durationInFrames={20} name="transition">
              <BarSweep light={manifest.ad === "parents2"} />
            </Sequence>
          ))
        : null}
      {placed.map((p) => (
        <Sequence key={`vo-${p.scene.id}`} from={p.start + p.ctx.vo} name={`voix ${p.scene.id}`}>
          <Audio src={staticFile(p.scene.audio)} />
        </Sequence>
      ))}
      {manifest.music ? <Audio src={staticFile(manifest.music)} volume={(f) => musicVolume(f, total, voice)} /> : null}
      {cues.map((c, i) => (
        <Sequence key={`sfx-${i}`} from={Math.max(0, c.frame)} name={`sfx ${c.sfx}`}>
          <Audio src={staticFile(`ads/sfx/${c.sfx}.mp3`)} volume={c.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}
