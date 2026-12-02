/**
 * ADS3 — "One Line": a single continuous stroke runs through the whole film.
 * Each beat of the voice-over is a "station" placed in a large world; the line
 * travels from one station to the next (the camera follows) and draws that
 * station's shape. The tail of the line follows behind, so the previous drawing
 * is pulled away as the story moves on. Works in 16:9 and 9:16.
 * Data: public/ads/<ad>/<locale>.json (scripts/build-ad.ts).
 */
import React, { useMemo } from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { CalculateMetadataFunction } from "remotion";
import { getLength, getPointAtLength, getTangentAtLength, translatePath } from "@remotion/paths";
import { loadFont as loadCaveat } from "@remotion/google-fonts/Caveat";
import { ADS, type AdId, type AdLocale } from "../ads/content";
import { BODY, HEAD } from "../ads/kit";

export { BODY, HEAD };
export const { fontFamily: HAND } = loadCaveat("normal", { weights: ["600", "700"], subsets: ["latin"] });

// --- Theme ------------------------------------------------------------------------

export interface Theme {
  dark: boolean;
  bg: string;
  ink: string;
  mute: string;
  faint: string;
  line: string;
  glow: string;
  accent: string;
  surface: string;
  surfaceBorder: string;
  shadow: string;
  logo: string;
}
export const DARK: Theme = {
  dark: true, bg: "#07111F", ink: "#F8FAFC", mute: "#94A3B8", faint: "rgba(148,163,184,0.16)", line: "#6B9BFF", glow: "#2E6BFF",
  accent: "#2EE6B0", surface: "rgba(255,255,255,0.045)", surfaceBorder: "rgba(255,255,255,0.10)", shadow: "0 40px 90px -30px rgba(0,0,0,0.8)",
  logo: "ads/img/logo-horizontal-dark.png",
};
export const LIGHT: Theme = {
  dark: false, bg: "#F6F4EF", ink: "#0B1626", mute: "#5B6779", faint: "rgba(11,22,38,0.07)", line: "#2E6BFF", glow: "#2E6BFF",
  accent: "#0FB98C", surface: "#FFFFFF", surfaceBorder: "rgba(11,22,38,0.06)", shadow: "0 40px 80px -36px rgba(11,22,38,0.28)",
  logo: "ads/img/logo-horizontal-light.png",
};

// --- Stations ---------------------------------------------------------------------

/** Timings of one station, in frames relative to the station start. */
export interface StationCtx {
  len: number;
  vo: number;
  voEnd: number;
  /** Frame at which the given word (prefix match, case-insensitive) is spoken. */
  w: (match: string, nth?: number) => number;
}
export type Cue = { at: number; sfx: string; volume?: number };
export interface OverlayProps { c: StationCtx; f: number; out: number; t: Theme; draw: number }
export interface Station {
  id: string;
  /** World position of the station centre. */
  at: [number, number];
  /** The drawing, in local coordinates around (0, 0): one continuous sub-path. */
  path: string;
  /** Keyframes [local frame, fraction of the drawing]. Default: draws from 18 frames, over `drawFrames`. */
  draw?: (c: StationCtx) => [number, number][];
  drawFrames?: number;
  /** Frames the tail takes to pull the previous drawing away. */
  tailFrames?: number;
  text?: { lines: string[]; accent?: number[]; small?: string; logo?: boolean; /** landscape headline size override for long lines */ size?: number };
  /** Centred finale: no text column, the station sits in the middle of the screen. */
  centered?: boolean;
  Overlay?: React.FC<OverlayProps>;
  cues?: (c: StationCtx) => Cue[];
  zoom?: number;
}

// --- Manifest & timeline ------------------------------------------------------------

interface Word { text: string; start: number; end: number }
interface ManifestScene { id: string; line: string; audio: string; duration: number; words: Word[] }
interface Manifest { ad: AdId; locale: AdLocale; music: string | null; scenes: ManifestScene[] }
export type OneLineProps = { ad: AdId; locale: AdLocale; manifest: Manifest | null };

interface Slot { start: number; len: number; ctx: StationCtx; scene: ManifestScene }

function timeline(manifest: Manifest) {
  const p = ADS[manifest.ad].pacing!;
  const fps = p.fps;
  let cursor = Math.round(p.intro * fps);
  const lead = Math.round(p.lead * fps);
  const tail = Math.round(p.tail * fps);
  const slots: Slot[] = manifest.scenes.map((scene, i) => {
    const voFrames = Math.ceil(scene.duration * fps);
    const last = i === manifest.scenes.length - 1;
    const len = lead + voFrames + tail + (last ? Math.round(p.outroHold * fps) : 0);
    // Lower-case, keep letters (accents included); "l'année" also matches "année".
    const words = scene.words.map((w) => {
      const text = w.text.toLowerCase().replace(/’/g, "'").replace(/[^\p{L}\p{N}$'-]/gu, "");
      return { text, bare: text.slice(text.lastIndexOf("'") + 1), frame: lead + Math.round(w.start * fps) };
    });
    const ctx: StationCtx = {
      len,
      vo: lead,
      voEnd: lead + voFrames,
      w: (match, nth = 0) => {
        const m = match.toLowerCase();
        const hit = words.filter((x) => x.text.startsWith(m) || x.bare.startsWith(m))[nth];
        if (!hit) console.warn(`ads3: word "${match}" not found in "${scene.line}"`);
        return hit?.frame ?? lead;
      },
    };
    const slot = { start: cursor, len, ctx, scene };
    cursor += len;
    return slot;
  });
  return { slots, total: cursor };
}

export const calculateOneLineMetadata: CalculateMetadataFunction<OneLineProps> = async ({ props }) => {
  const manifest = (await (await fetch(staticFile(`ads/${props.ad}/${props.locale}.json`))).json()) as Manifest;
  return { durationInFrames: timeline(manifest).total, props: { ...props, manifest } };
};

// --- Geometry -------------------------------------------------------------------------

interface Seg { d: string; len: number; from: number }
interface Built { segs: Seg[]; drawStart: number[]; drawEnd: number[]; total: number }

function buildLine(stations: Station[]): Built {
  const segs: Seg[] = [];
  const drawStart: number[] = [];
  const drawEnd: number[] = [];
  let acc = 0;
  let prev: { d: string; len: number } | null = null;
  for (const s of stations) {
    const d = translatePath(s.path, s.at[0], s.at[1]);
    const len = getLength(d);
    if (prev) {
      const a = getPointAtLength(prev.d, prev.len)!;
      const ta = getTangentAtLength(prev.d, prev.len)!;
      const b = getPointAtLength(d, 0)!;
      const tb = getTangentAtLength(d, 0)!;
      const k = Math.hypot(b.x - a.x, b.y - a.y) * 0.42;
      const conn = `M ${a.x} ${a.y} C ${a.x + ta.x * k} ${a.y + ta.y * k} ${b.x - tb.x * k} ${b.y - tb.y * k} ${b.x} ${b.y}`;
      const cl = getLength(conn);
      segs.push({ d: conn, len: cl, from: acc });
      acc += cl;
    }
    drawStart.push(acc);
    segs.push({ d, len, from: acc });
    acc += len;
    drawEnd.push(acc);
    prev = { d, len };
  }
  return { segs, drawStart, drawEnd, total: acc };
}

function pointAt(built: Built, L: number) {
  const seg = built.segs.find((s) => L <= s.from + s.len) ?? built.segs[built.segs.length - 1];
  return getPointAtLength(seg.d, Math.max(0, Math.min(seg.len, L - seg.from)))!;
}

const ease = Easing.inOut(Easing.cubic);
const CONNECT = 26; // frames the head takes to travel to the next station
const LEAD_IN = 10; // the travel starts this many frames before the next station

// --- Layout per orientation -------------------------------------------------------------

interface Layout { vertical: boolean; anchor: [number, number]; centre: [number, number]; scale: number }
function useLayout(): Layout {
  const { width, height } = useVideoConfig();
  const vertical = height > width;
  return vertical
    ? { vertical, anchor: [width / 2, 770], centre: [width / 2, height / 2 - 40], scale: 0.98 }
    : { vertical, anchor: [1310, 560], centre: [width / 2, height / 2], scale: 0.9 };
}

// --- Helpers for stations ---------------------------------------------------------------

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** 0 → 1 from `at` over `dur` frames (ease out). */
export const rise = (f: number, at: number, dur = 16) => interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
/** Gentle back-out pop (0 → 1, slight overshoot). */
export const pop = (f: number, at: number, dur = 18) => interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });

/** A secondary stroke drawn progressively (checks, underlines, frames). */
export function Stroke({ d, p, color, width = 5, opacity = 1 }: { d: string; p: number; color: string; width?: number; opacity?: number }) {
  const len = useMemo(() => getLength(d), [d]);
  return (
    <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" opacity={opacity}
      strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - Math.max(0, Math.min(1, p)))} />
  );
}

/** Absolutely positioned box in station-local coordinates (centre of the box at x, y). */
export function At({ x, y, children, style }: { x: number; y: number; children: React.ReactNode; style?: React.CSSProperties }) {
  return <div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%, -50%)", ...style }}>{children}</div>;
}

/** Rounded rectangle traced from its left-middle, going up and clockwise, once round plus up to its right-middle,
 * entering from the left and leaving to the right — one continuous sub-path. */
export function cardPath(w: number, h: number, r = 30, enter = 170, exit = 170) {
  const x0 = -w / 2, x1 = w / 2, y0 = -h / 2, y1 = h / 2;
  const turn = Math.min(26, r);
  return [
    `M ${x0 - enter} 0`, `L ${x0 - turn} 0`, `Q ${x0} 0 ${x0} ${-turn}`,
    `L ${x0} ${y0 + r}`, `Q ${x0} ${y0} ${x0 + r} ${y0}`, `L ${x1 - r} ${y0}`, `Q ${x1} ${y0} ${x1} ${y0 + r}`,
    `L ${x1} ${y1 - r}`, `Q ${x1} ${y1} ${x1 - r} ${y1}`, `L ${x0 + r} ${y1}`, `Q ${x0} ${y1} ${x0} ${y1 - r}`,
    `L ${x0} ${y0 + r}`, `Q ${x0} ${y0} ${x0 + r} ${y0}`, `L ${x1 - r} ${y0}`, `Q ${x1} ${y0} ${x1} ${y0 + r}`,
    `L ${x1} ${-turn}`, `Q ${x1} 0 ${x1 + turn} 0`, `L ${x1 + exit} 0`,
  ].join(" ");
}

/** Smooth curve through points (Catmull-Rom → cubic Bézier). */
export function smooth(pts: [number, number][], tension = 1) {
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + ((p2[0] - p0[0]) / 6) * tension, p1[1] + ((p2[1] - p0[1]) / 6) * tension];
    const c2 = [p2[0] - ((p3[0] - p1[0]) / 6) * tension, p2[1] - ((p3[1] - p1[1]) / 6) * tension];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d;
}

/** Fraction of a station's drawing at local frame f. */
function drawFraction(s: Station, c: StationCtx, f: number) {
  const keys = s.draw?.(c) ?? [[CONNECT - LEAD_IN, 0], [CONNECT - LEAD_IN + (s.drawFrames ?? 50), 1]];
  const frames = keys.map((k) => k[0]);
  const values = keys.map((k) => k[1]);
  if (keys.length === 1) return f >= frames[0] ? values[0] : 0;
  return interpolate(f, frames, values, { ...clamp, easing: Easing.inOut(Easing.quad) });
}

/** Plus Jakarta's heavy weights leave a visible gap before . and , — pull them in. */
export function tightPunct(line: string) {
  const m = line.match(/^(.*?)([.,!?]+)$/);
  return m ? <>{m[1]}<span style={{ marginLeft: "-0.07em" }}>{m[2]}</span></> : line;
}

// --- Text column ------------------------------------------------------------------------

function TextBlock({ s, c, f, t, exit, layout }: { s: Station; c: StationCtx; f: number; t: Theme; exit: number; layout: Layout }) {
  if (!s.text) return null;
  const size = layout.vertical ? 88 : (s.text.size ?? 84);
  const enter = c.vo - 4;
  const lines = s.text.lines;
  const box: React.CSSProperties = layout.vertical
    ? { position: "absolute", left: 84, right: 84, top: 1270 }
    : { position: "absolute", left: 140, width: 720, top: "50%", transform: "translateY(-50%)" };
  return (
    <div style={{ ...box, opacity: 1 - exit, transform: `${box.transform ?? ""} translateY(${-exit * 30}px)` }}>
      {s.text.logo ? (
        <Img src={staticFile(t.logo)} style={{ width: 300, marginBottom: 34, opacity: rise(f, enter - 6, 18), transform: `translateY(${(1 - rise(f, enter - 6, 18)) * 16}px)` }} />
      ) : null}
      {lines.map((line, i) => {
        const p = interpolate(f, [enter + i * 5, enter + i * 5 + 20], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        const accent = s.text?.accent?.includes(i);
        return (
          <div key={i} style={{ overflow: "hidden", paddingBottom: 6 }}>
            <div style={{
              fontFamily: HEAD, fontWeight: 800, fontSize: size, lineHeight: 1.04, letterSpacing: "-0.035em", whiteSpace: "nowrap",
              color: accent ? t.line : t.ink, transform: `translateY(${(1 - p) * 105}%)`,
            }}>{tightPunct(line)}</div>
          </div>
        );
      })}
      {s.text.small ? (
        <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: layout.vertical ? 34 : 32, color: t.mute, marginTop: 26, lineHeight: 1.35, textWrap: "balance", maxWidth: 640, opacity: rise(f, enter + 14, 20), transform: `translateY(${(1 - rise(f, enter + 14, 20)) * 14}px)` }}>
          {s.text.small}
        </div>
      ) : null}
    </div>
  );
}

// --- The film -----------------------------------------------------------------------------

export function OneLine({ manifest, stations, theme: t, music = 0.42 }: { manifest: Manifest | null; stations: Station[]; theme: Theme; music?: number }) {
  const frame = useCurrentFrame();
  const layout = useLayout();
  const built = useMemo(() => buildLine(stations), [stations]);
  if (!manifest) return <AbsoluteFill style={{ background: t.bg }} />;
  const { slots, total } = timeline(manifest);
  if (slots.length !== stations.length) throw new Error(`${manifest.ad}: ${slots.length} scenes but ${stations.length} stations`);

  // Head and tail of the line (lengths along the whole path).
  const headOf = (f: number) => {
    let head = 0;
    slots.forEach((slot, i) => {
      const local = f - slot.start;
      const connFrom = i === 0 ? built.drawStart[0] : built.drawEnd[i - 1];
      if (local >= -LEAD_IN) {
        const travel = i === 0 ? 1 : interpolate(local, [-LEAD_IN, CONNECT - LEAD_IN], [0, 1], { ...clamp, easing: ease });
        head = connFrom + (built.drawStart[i] - connFrom) * travel;
        const fr = drawFraction(stations[i], slot.ctx, local);
        head = Math.max(head, built.drawStart[i] + (built.drawEnd[i] - built.drawStart[i]) * fr);
      }
    });
    return head;
  };
  const head = headOf(frame);
  let tail = built.drawStart[0];
  slots.forEach((slot, i) => {
    if (i === 0) return;
    const local = frame - slot.start;
    const dur = stations[i].tailFrames ?? 34;
    if (local >= -LEAD_IN) tail = interpolate(local, [-LEAD_IN, dur - LEAD_IN], [built.drawStart[i - 1], built.drawStart[i]], { ...clamp, easing: ease });
  });
  tail = Math.min(tail, head);

  // Camera: glides between station centres; anchors move to the centre for the finale.
  let cam: [number, number] = stations[0].at;
  let anchor: [number, number] = stations[0].centered ? layout.centre : layout.anchor;
  let zoom = 1;
  slots.forEach((slot, i) => {
    const local = frame - slot.start;
    if (local < -LEAD_IN) return;
    const p = i === 0 ? 1 : interpolate(local, [-LEAD_IN, CONNECT + 4 - LEAD_IN], [0, 1], { ...clamp, easing: ease });
    const prevS = stations[i - 1] ?? stations[i];
    const s = stations[i];
    cam = [prevS.at[0] + (s.at[0] - prevS.at[0]) * p, prevS.at[1] + (s.at[1] - prevS.at[1]) * p];
    const a0 = prevS.centered ? layout.centre : layout.anchor;
    const a1 = s.centered ? layout.centre : layout.anchor;
    anchor = [a0[0] + (a1[0] - a0[0]) * p, a0[1] + (a1[1] - a0[1]) * p];
    const drift = interpolate(local, [0, slot.len], [1, s.zoom ?? 1.035], clamp);
    const moves = s.at[0] !== prevS.at[0] || s.at[1] !== prevS.at[1];
    zoom = drift * (i === 0 || !moves ? 1 : interpolate(p, [0, 0.5, 1], [1, 0.94, 1]));
  });
  const scale = layout.scale * zoom;
  const tx = anchor[0] - cam[0] * scale;
  const ty = anchor[1] - cam[1] * scale;
  const headPt = pointAt(built, head);
  const moving = Math.abs(headOf(frame + 1) - head) > 0.4;

  // Audio cues.
  const cues: Cue[] = [];
  slots.forEach((slot, i) => {
    if (i > 0) cues.push({ at: slot.start - LEAD_IN, sfx: "air", volume: 0.22 });
    for (const cue of stations[i].cues?.(slot.ctx) ?? []) cues.push({ ...cue, at: slot.start + cue.at });
  });
  const voice = slots.map((s) => [s.start + s.ctx.vo, s.start + s.ctx.voEnd] as [number, number]);

  return (
    <AbsoluteFill style={{ background: t.bg, overflow: "hidden" }}>
      {/* Backdrop: soft light and a dot grid with parallax. */}
      <AbsoluteFill style={{ background: t.dark
        ? "radial-gradient(70% 60% at 65% 40%, rgba(46,107,255,0.16) 0%, transparent 70%), radial-gradient(50% 50% at 20% 90%, rgba(46,230,176,0.07) 0%, transparent 70%)"
        : "radial-gradient(70% 60% at 65% 35%, rgba(46,107,255,0.07) 0%, transparent 70%), radial-gradient(50% 50% at 15% 90%, rgba(15,185,140,0.06) 0%, transparent 70%)" }} />
      <AbsoluteFill style={{
        backgroundImage: `radial-gradient(${t.faint} 1.4px, transparent 1.7px)`, backgroundSize: "40px 40px",
        backgroundPosition: `${(tx * 0.35) % 40}px ${(ty * 0.35) % 40}px`,
        maskImage: "radial-gradient(75% 70% at 60% 45%, black 30%, transparent 100%)", WebkitMaskImage: "radial-gradient(75% 70% at 60% 45%, black 30%, transparent 100%)",
      }} />

      {/* World. */}
      <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${tx}px, ${ty}px) scale(${scale})` }}>
        {stations.map((s, i) => {
          const slot = slots[i];
          const local = frame - slot.start;
          if (local < -LEAD_IN - 2) return null;
          const next = slots[i + 1];
          const out = next ? interpolate(frame - next.start, [-LEAD_IN, 16], [0, 1], { ...clamp, easing: ease }) : 0;
          if (out >= 1 || !s.Overlay) return null;
          const fr = drawFraction(s, slot.ctx, local);
          return (
            <div key={s.id} style={{ position: "absolute", left: s.at[0], top: s.at[1], opacity: 1 - out }}>
              <s.Overlay c={slot.ctx} f={local} out={out} t={t} draw={fr} />
            </div>
          );
        })}
        <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
          <defs>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation={t.dark ? 7 : 5} result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <g filter="url(#glow)" opacity={t.dark ? 1 : 0.95}>
            {built.segs.map((seg, i) => {
              const a = Math.max(0, tail - seg.from);
              const b = Math.min(seg.len, head - seg.from);
              if (b <= a + 0.01) return null;
              return <path key={i} d={seg.d} fill="none" stroke={t.line} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round"
                strokeDasharray={`${b - a} ${seg.len + 10}`} strokeDashoffset={-a} />;
            })}
          </g>
          <circle cx={headPt.x} cy={headPt.y} r={moving ? 9 : 7} fill={t.dark ? "#FFFFFF" : t.line}
            style={{ filter: `drop-shadow(0 0 ${t.dark ? 14 : 8}px ${t.glow})` }} opacity={head > tail + 1 ? 1 : 0} />
        </svg>
      </div>

      {/* Text column (screen space). */}
      {stations.map((s, i) => {
        const slot = slots[i];
        const local = frame - slot.start;
        if (local < 0 || s.centered) return null;
        const next = slots[i + 1];
        const exit = next ? interpolate(frame - next.start, [-LEAD_IN - 6, 4], [0, 1], { ...clamp, easing: ease }) : 0;
        if (exit >= 1) return null;
        return <TextBlock key={s.id} s={s} c={slot.ctx} f={local} t={t} exit={exit} layout={layout} />;
      })}

      {/* Audio. */}
      {slots.map((s) => (
        <Sequence key={`vo-${s.scene.id}`} from={s.start + s.ctx.vo} name={`voice ${s.scene.id}`}>
          <Audio src={staticFile(s.scene.audio)} />
        </Sequence>
      ))}
      {manifest.music ? <Audio src={staticFile(manifest.music)} volume={(f) => musicVolume(f, total, voice, music)} /> : null}
      {cues.map((c, i) => (
        <Sequence key={`sfx-${i}`} from={Math.max(0, c.at)} name={`sfx ${c.sfx}`}>
          <Audio src={staticFile(`ads/sfx/${c.sfx}.mp3`)} volume={c.volume ?? 0.35} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}

function musicVolume(frame: number, total: number, voice: [number, number][], base: number) {
  const RAMP = 10;
  let duck = 0;
  for (const [a, b] of voice) duck = Math.max(duck, interpolate(frame, [a - RAMP, a, b, b + RAMP], [0, 1, 1, 0], clamp));
  const fade = interpolate(frame, [0, 20, total - 60, total - 2], [0, 1, 1, 0], clamp);
  return (base - duck * base * 0.62) * fade;
}
