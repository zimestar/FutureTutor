/**
 * ADS1 — motion-design kit for the promotional videos: backdrop, kinetic
 * headlines, browser and phone mockups with a camera that glides onto real
 * UI elements, notification banners, chips, cursor, toast and logo.
 */
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { BatteryFull, Lock, Signal, Wifi, type LucideIcon } from "lucide-react";

export const { fontFamily: HEAD } = loadJakarta("normal", { weights: ["700", "800"], subsets: ["latin", "latin-ext"] });
export const { fontFamily: BODY } = loadInter("normal", { weights: ["500", "600", "700"], subsets: ["latin", "latin-ext"] });

export const C = {
  navy: "#081422", navy2: "#0D1B2A", ink: "#0F172A", blue: "#2563EB", sky: "#60A5FA", cyan: "#22D3EE", mint: "#34D399",
  green: "#10B981", sun: "#FFC83D", coral: "#FF7A59", lilac: "#8B7CF6", white: "#F8FAFC", slate: "#94A3B8", slate2: "#CBD5E1",
};
export const GRAD = `linear-gradient(95deg, ${C.sky} 0%, ${C.cyan} 45%, ${C.mint} 100%)`;
export const img = (name: string) => staticFile(`ads/img/${name}`);
export const shot = (name: string) => staticFile(`ads/shots/${name}.png`);

// --- Scene context: timings of the voice-over in scene-local frames -----------

export interface SceneCtx {
  dur: number;
  vo: number;
  words: { text: string; frame: number }[];
}
export const SceneContext = createContext<SceneCtx>({ dur: 300, vo: 0, words: [] });
export const useScene = () => useContext(SceneContext);
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9$]/g, "");
/** Frame (scene-local) at which the voice says the nth word starting with `match`. */
export function wordAt(ctx: SceneCtx, match: string, nth = 0, fallback?: number): number {
  const m = norm(match);
  const hits = ctx.words.filter((w) => norm(w.text).startsWith(m));
  return hits[nth]?.frame ?? fallback ?? ctx.vo;
}
export const useWord = (match: string, nth = 0, fallback?: number) => wordAt(useScene(), match, nth, fallback);

// --- Easing helpers ---------------------------------------------------------------

export function useSpring(at: number, config: { damping?: number; stiffness?: number; mass?: number } = {}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - at, fps, config: { damping: 16, stiffness: 120, mass: 0.9, ...config } });
}
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const lerp = (frame: number, a: number, b: number, from: number, to: number, ease = Easing.inOut(Easing.cubic)) =>
  interpolate(frame, [a, b], [from, to], { ...clamp, easing: ease });

/** Scene envelope: everything settles in, then lifts away in the last frames. */
export function SceneShell({ children }: { children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const { dur } = useScene();
  const out = interpolate(frame, [dur - 12, dur], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ opacity: 1 - out, transform: `scale(${1 + out * 0.04})`, filter: out > 0 ? `blur(${out * 10}px)` : undefined }}>
      {children}
    </AbsoluteFill>
  );
}

// --- Backdrop -------------------------------------------------------------------------

export function Backdrop({ accent = C.blue, second = C.mint }: { accent?: string; second?: string }) {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const blob = (x: number, y: number, size: number, color: string, opacity: number) => (
    <div style={{ position: "absolute", left: x - size, top: y - size, width: size * 2, height: size * 2, background: `radial-gradient(closest-side, ${color} 0%, ${color}00 100%)`, opacity }} />
  );
  return (
    <AbsoluteFill style={{ background: `radial-gradient(120% 95% at 25% 15%, #12294A 0%, ${C.navy} 52%, #040B14 100%)`, overflow: "hidden" }}>
      {blob(380 + Math.sin(t * 0.32) * 140, 300 + Math.cos(t * 0.27) * 90, 720, accent, 0.3)}
      {blob(1560 + Math.cos(t * 0.24) * 160, 820 + Math.sin(t * 0.3) * 110, 820, C.blue, 0.24)}
      {blob(1320 + Math.sin(t * 0.2) * 180, 120 + Math.cos(t * 0.23) * 70, 520, second, 0.14)}
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(rgba(148,163,184,0.18) 1.4px, transparent 1.6px)",
          backgroundSize: "34px 34px",
          backgroundPosition: `${(t * 6) % 34}px ${(t * 4) % 34}px`,
          maskImage: "radial-gradient(70% 70% at 50% 45%, black 0%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(70% 70% at 50% 45%, black 0%, transparent 100%)",
          opacity: 0.55,
        }}
      />
      <AbsoluteFill style={{ background: "radial-gradient(120% 120% at 50% 50%, transparent 55%, rgba(2,6,12,0.55) 100%)" }} />
    </AbsoluteFill>
  );
}

// --- Typography ------------------------------------------------------------------------

function tokens(line: string) {
  // "*accent words*" get the brand gradient.
  const out: { text: string; accent: boolean; glue: boolean }[] = [];
  line.split(/(\*[^*]+\*)/).filter(Boolean).forEach((part) => {
    const accent = part.startsWith("*") && part.endsWith("*");
    const text = accent ? part.slice(1, -1) : part;
    // A word starting with a narrow no-break space (" ?") sticks to the previous one.
    text.split(" ").filter(Boolean).forEach((w) => out.push({ text: w, accent, glue: w.startsWith(" ") }));
  });
  return out;
}

export function Headline({ lines, at, size = 92, color = C.white, stagger = 2.6, align = "left", lineHeight = 1.04, accent = GRAD }: { lines: string[]; at: number; size?: number; color?: string; stagger?: number; align?: "left" | "center"; lineHeight?: number; accent?: string }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  let index = 0;
  return (
    <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: size, lineHeight, letterSpacing: -size * 0.03, color, textAlign: align }}>
      {lines.map((line, li) => (
        <div key={li} style={{ whiteSpace: "nowrap" }}>
          {tokens(line).map((tok, ti, all) => {
            const i = index++;
            const gap = all[ti + 1]?.glue ? 0 : size * 0.24;
            const p = spring({ frame: frame - at - i * stagger, fps, config: { damping: 15, stiffness: 140, mass: 0.8 } });
            return (
              <span
                key={ti}
                style={{
                  display: "inline-block",
                  marginRight: gap,
                  opacity: interpolate(p, [0, 0.6], [0, 1], clamp),
                  transform: `translateY(${(1 - p) * size * 0.55}px)`,
                  filter: p < 0.98 ? `blur(${(1 - p) * 12}px)` : undefined,
                  ...(tok.accent ? { backgroundImage: accent, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", paddingBottom: size * 0.08 } : {}),
                }}
              >
                {tok.text}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export function Eyebrow({ text, at, color = C.sky }: { text: string; at: number; color?: string }) {
  const p = useSpring(at);
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "10px 20px", borderRadius: 999, border: `1.5px solid ${color}55`, background: `${color}18`, color, fontFamily: BODY, fontWeight: 700, fontSize: 22, letterSpacing: 3, textTransform: "uppercase", opacity: p, transform: `translateY(${(1 - p) * 18}px)` }}>
      <span style={{ width: 9, height: 9, borderRadius: 9, background: color, boxShadow: `0 0 14px ${color}` }} />
      {text}
    </div>
  );
}

export function Sub({ text, at, size = 32, width = 640, color = C.slate2 }: { text: string; at: number; size?: number; width?: number; color?: string }) {
  const p = useSpring(at, { damping: 20 });
  return <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: size, lineHeight: 1.38, color, width, opacity: p, transform: `translateY(${(1 - p) * 16}px)` }}>{text}</div>;
}

export function Chip({ icon: Icon, text, at, variant = "glass", color = C.sky, size = 26 }: { icon?: LucideIcon; text: string; at: number; variant?: "glass" | "solid"; color?: string; size?: number }) {
  const p = useSpring(at, { damping: 11, stiffness: 170, mass: 0.7 });
  const solid = variant === "solid";
  return (
    <div
      style={{
        display: "inline-flex", alignItems: "center", gap: 12, padding: `${size * 0.5}px ${size * 0.85}px`, borderRadius: 999,
        background: solid ? "#FFFFFF" : "rgba(255,255,255,0.08)", border: solid ? "none" : "1.5px solid rgba(255,255,255,0.18)",
        boxShadow: solid ? "0 18px 40px -12px rgba(2,6,23,0.45)" : "0 10px 30px -14px rgba(0,0,0,0.6)", backdropFilter: solid ? undefined : "blur(14px)",
        color: solid ? C.ink : C.white, fontFamily: BODY, fontWeight: 700, fontSize: size, whiteSpace: "nowrap",
        opacity: interpolate(p, [0, 0.4], [0, 1], clamp), transform: `scale(${0.55 + p * 0.45})`,
      }}
    >
      {Icon ? (
        <span style={{ display: "grid", placeItems: "center", width: size * 1.45, height: size * 1.45, borderRadius: 999, background: solid ? `${color}1F` : `${color}30` }}>
          <Icon size={size * 0.9} color={color} strokeWidth={2.4} />
        </span>
      ) : null}
      {text}
    </div>
  );
}

// --- Browser mockup with a camera ------------------------------------------------------

export interface Rect { x: number; y: number; w: number; h: number }
export interface CamKey { f: number; rect: Rect }

function camRect(frame: number, keys: CamKey[]): Rect {
  if (frame <= keys[0].f) return keys[0].rect;
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1];
    const b = keys[i];
    if (frame <= b.f) {
      const t = interpolate(frame, [a.f, b.f], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
      return { x: a.rect.x + (b.rect.x - a.rect.x) * t, y: a.rect.y + (b.rect.y - a.rect.y) * t, w: a.rect.w + (b.rect.w - a.rect.w) * t, h: a.rect.h + (b.rect.h - a.rect.h) * t };
    }
  }
  return keys[keys.length - 1].rect;
}

export function BrowserFrame({
  src, url, width, imgW = 2880, imgH = 1800, cam, at, tilt = -8, children, style,
}: { src: string; url: string; width: number; imgW?: number; imgH?: number; cam?: CamKey[]; at: number; tilt?: number; children?: React.ReactNode; style?: React.CSSProperties }) {
  const frame = useCurrentFrame();
  const p = useSpring(at, { damping: 18, stiffness: 90, mass: 1 });
  const cw = width;
  const ch = Math.round(width / 1.6);
  const keys = cam ?? [{ f: 0, rect: { x: 0, y: 0, w: imgW, h: imgW / 1.6 } }];
  const r = camRect(frame, keys);
  const s = Math.max(cw / r.w, ch / r.h);
  let tx = cw / 2 - (r.x + r.w / 2) * s;
  let ty = ch / 2 - (r.y + r.h / 2) * s;
  tx = Math.min(0, Math.max(cw - imgW * s, tx));
  ty = Math.min(0, Math.max(ch - imgH * s, ty));
  const drift = Math.sin(frame / 50) * 1.2;
  return (
    <div
      style={{
        position: "absolute", width: cw, borderRadius: 18, overflow: "hidden", background: "#fff",
        boxShadow: "0 70px 140px -40px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.06)",
        transform: `perspective(2200px) rotateY(${tilt * (1 - p * 0.55) + drift}deg) rotateX(${6 * (1 - p)}deg) translateY(${(1 - p) * 160}px) scale(${0.86 + p * 0.14})`,
        opacity: interpolate(p, [0, 0.35], [0, 1], clamp), ...style,
      }}
    >
      <div style={{ height: 46, background: "#F1F5F9", borderBottom: "1px solid #E2E8F0", display: "flex", alignItems: "center", padding: "0 18px", gap: 9 }}>
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <span key={c} style={{ width: 13, height: 13, borderRadius: 13, background: c }} />)}
        <div style={{ margin: "0 auto", display: "flex", alignItems: "center", gap: 8, padding: "6px 18px", borderRadius: 10, background: "#fff", border: "1px solid #E2E8F0", color: "#475569", fontFamily: BODY, fontSize: 17, fontWeight: 600 }}>
          <Lock size={14} color="#16A34A" strokeWidth={2.6} />
          {url}
        </div>
        <span style={{ width: 52 }} />
      </div>
      <div style={{ position: "relative", width: cw, height: ch, overflow: "hidden" }}>
        <Img src={src} style={{ position: "absolute", left: 0, top: 0, width: imgW, height: imgH, transformOrigin: "0 0", transform: `translate(${tx}px, ${ty}px) scale(${s})` }} />
        {children ? <SpotlightLayer map={{ s, tx, ty }}>{children}</SpotlightLayer> : null}
      </div>
    </div>
  );
}

/** Lets children draw highlights in screenshot coordinates inside a BrowserFrame. */
export const CamMap = createContext<{ s: number; tx: number; ty: number }>({ s: 1, tx: 0, ty: 0 });
function SpotlightLayer({ map, children }: { map: { s: number; tx: number; ty: number }; children: React.ReactNode }) {
  return <CamMap.Provider value={map}><AbsoluteFill>{children}</AbsoluteFill></CamMap.Provider>;
}
/** A glowing ring around a rectangle of the screenshot. */
export function Highlight({ rect, at, until, color = C.blue, pad = 14, radius = 16 }: { rect: Rect; at: number; until?: number; color?: string; pad?: number; radius?: number }) {
  const frame = useCurrentFrame();
  const m = useContext(CamMap);
  const p = useSpring(at, { damping: 14, stiffness: 160 });
  const off = until !== undefined ? interpolate(frame, [until, until + 8], [1, 0], clamp) : 1;
  const pulse = 1 + Math.sin((frame - at) / 6) * 0.015;
  return (
    <div
      style={{
        position: "absolute", left: rect.x * m.s + m.tx - pad, top: rect.y * m.s + m.ty - pad, width: rect.w * m.s + pad * 2, height: rect.h * m.s + pad * 2,
        borderRadius: radius, border: `3px solid ${color}`, boxShadow: `0 0 0 6px ${color}2E, 0 0 40px ${color}66`,
        opacity: p * off, transform: `scale(${(0.9 + p * 0.1) * pulse})`,
      }}
    />
  );
}

// --- Phone mockup ---------------------------------------------------------------------------

export function PhoneFrame({ src, width = 370, at, scroll = 0, time = "16:05", children, style }: { src: string; width?: number; at: number; scroll?: number; time?: string; children?: React.ReactNode; style?: React.CSSProperties }) {
  const p = useSpring(at, { damping: 17, stiffness: 95 });
  const bezel = 12;
  const sw = width - bezel * 2;
  const height = Math.round(width * 2.16);
  const sh = height - bezel * 2;
  return (
    <div
      style={{
        position: "absolute", width, height, borderRadius: 62, background: "linear-gradient(160deg, #2B3445, #0B0F19 40%, #1C2333)", padding: bezel,
        boxShadow: "0 60px 120px -30px rgba(0,0,0,0.8), inset 0 0 0 2px rgba(255,255,255,0.08)",
        opacity: interpolate(p, [0, 0.3], [0, 1], clamp), transform: `translateY(${(1 - p) * 220}px) rotate(${(1 - p) * 6}deg)`, ...style,
      }}
    >
      <div style={{ position: "relative", width: sw, height: sh, borderRadius: 50, overflow: "hidden", background: "#fff" }}>
        <div style={{ height: 44, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 30px 0 34px", fontFamily: BODY, fontWeight: 700, fontSize: 16, color: "#0F172A", background: "#fff" }}>
          <span>{time}</span>
          <span style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <Signal size={16} strokeWidth={2.6} />
            <Wifi size={16} strokeWidth={2.6} />
            <BatteryFull size={20} strokeWidth={2.2} />
          </span>
        </div>
        <div style={{ position: "absolute", top: 10, left: "50%", width: 112, height: 32, marginLeft: -56, borderRadius: 20, background: "#000" }} />
        <div style={{ position: "relative", height: sh - 44, overflow: "hidden" }}>
          <Img src={src} style={{ width: sw, transform: `translateY(${-scroll}px)` }} />
        </div>
        <AbsoluteFill>{children}</AbsoluteFill>
      </div>
    </div>
  );
}

export function NotificationBanner({ title, body, at, time = "maintenant", top = 52, width = 324 }: { title: string; body: string; at: number; time?: string; top?: number; width?: number }) {
  const p = useSpring(at, { damping: 15, stiffness: 150, mass: 0.8 });
  return (
    <div
      style={{
        position: "absolute", left: "50%", top, width, marginLeft: -width / 2, padding: "14px 16px", borderRadius: 24,
        background: "rgba(248,250,252,0.94)", backdropFilter: "blur(18px)", boxShadow: "0 20px 44px -16px rgba(15,23,42,0.55), 0 0 0 1px rgba(15,23,42,0.06)",
        display: "flex", gap: 12, alignItems: "flex-start", opacity: interpolate(p, [0, 0.3], [0, 1], clamp), transform: `translateY(${(1 - p) * -150}px) scale(${0.94 + p * 0.06})`,
      }}
    >
      <div style={{ width: 44, height: 44, borderRadius: 12, background: "#fff", display: "grid", placeItems: "center", boxShadow: "0 0 0 1px #E2E8F0", flexShrink: 0 }}>
        <Img src={img("mark-light.png")} style={{ width: 30 }} />
      </div>
      <div style={{ flex: 1, minWidth: 0, fontFamily: BODY }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 700, letterSpacing: 0.6, color: "#64748B" }}>
          <span>FUTURETUTOR</span>
          <span style={{ fontWeight: 500, letterSpacing: 0 }}>{time}</span>
        </div>
        <div style={{ fontSize: 17, fontWeight: 700, color: "#0F172A", marginTop: 2, lineHeight: 1.25 }}>{title}</div>
        <div style={{ fontSize: 15.5, fontWeight: 500, color: "#334155", marginTop: 3, lineHeight: 1.3 }}>{body}</div>
      </div>
    </div>
  );
}

// --- Cursor, toast, photo window, logo ----------------------------------------------------------

export function Cursor({ from, to, at, travel = 22, clickAt }: { from: { x: number; y: number }; to: { x: number; y: number }; at: number; travel?: number; clickAt: number }) {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [at, at + travel], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const x = from.x + (to.x - from.x) * t;
  const y = from.y + (to.y - from.y) * t;
  const appear = interpolate(frame, [at - 6, at], [0, 1], clamp);
  const press = interpolate(frame, [clickAt - 3, clickAt, clickAt + 4], [1, 0.82, 1], clamp);
  const ripple = interpolate(frame, [clickAt, clickAt + 16], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: appear, pointerEvents: "none" }}>
      {frame >= clickAt ? (
        <div style={{ position: "absolute", left: -40 * ripple, top: -40 * ripple, width: 80 * ripple, height: 80 * ripple, borderRadius: 999, border: `3px solid ${C.blue}`, opacity: 1 - ripple }} />
      ) : null}
      <svg width="40" height="40" viewBox="0 0 24 24" style={{ transform: `scale(${press})`, transformOrigin: "0 0", filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.35))" }}>
        <path d="M3 2l7.5 19 2.6-7.9L21 10.5z" fill="#fff" stroke="#0F172A" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/** A cursor inside a BrowserFrame, in screenshot coordinates (follows the camera). */
export function ShotCursor({ from, to, at, travel = 22, clickAt }: { from: { x: number; y: number }; to: { x: number; y: number }; at: number; travel?: number; clickAt: number }) {
  const m = useContext(CamMap);
  const conv = (p: { x: number; y: number }) => ({ x: p.x * m.s + m.tx, y: p.y * m.s + m.ty });
  return <Cursor from={conv(from)} to={conv(to)} at={at} travel={travel} clickAt={clickAt} />;
}

export function Toast({ icon: Icon, title, body, at, color = C.green, style }: { icon: LucideIcon; title: string; body: string; at: number; color?: string; style?: React.CSSProperties }) {
  const p = useSpring(at, { damping: 14, stiffness: 150 });
  return (
    <div
      style={{
        position: "absolute", display: "flex", gap: 18, alignItems: "center", padding: "22px 30px 22px 22px", borderRadius: 22, background: "#fff",
        boxShadow: "0 40px 80px -24px rgba(2,6,23,0.6)", fontFamily: BODY, opacity: interpolate(p, [0, 0.3], [0, 1], clamp),
        transform: `translateY(${(1 - p) * 60}px) scale(${0.9 + p * 0.1})`, ...style,
      }}
    >
      <div style={{ width: 64, height: 64, borderRadius: 64, background: `${color}1F`, display: "grid", placeItems: "center" }}>
        <Icon size={34} color={color} strokeWidth={2.6} />
      </div>
      <div>
        <div style={{ fontSize: 26, fontWeight: 700, color: C.ink }}>{title}</div>
        <div style={{ fontSize: 21, fontWeight: 500, color: "#475569", marginTop: 4 }}>{body}</div>
      </div>
    </div>
  );
}

export function PhotoWindow({ src, x, y, w, h, at, label, zoom = [1.04, 1.14], focus = "50% 40%", radius = 26, from = "up" }: { src: string; x: number; y: number; w: number; h: number; at: number; label?: string; zoom?: [number, number]; focus?: string; radius?: number; from?: "up" | "left" | "right" }) {
  const frame = useCurrentFrame();
  const { dur } = useScene();
  const p = useSpring(at, { damping: 18, stiffness: 100 });
  const k = interpolate(frame, [at, dur], zoom, clamp);
  const dx = from === "left" ? -140 : from === "right" ? 140 : 0;
  const dy = from === "up" ? 120 : 0;
  return (
    <div
      style={{
        position: "absolute", left: x, top: y, width: w, height: h, borderRadius: radius, overflow: "hidden",
        boxShadow: "0 60px 120px -40px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.08)",
        opacity: interpolate(p, [0, 0.3], [0, 1], clamp), transform: `translate(${(1 - p) * dx}px, ${(1 - p) * dy}px) scale(${0.92 + p * 0.08})`,
      }}
    >
      <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: focus, transform: `scale(${k})`, transformOrigin: focus }} />
      {label ? (
        <div style={{ position: "absolute", left: 20, bottom: 20, padding: "9px 18px", borderRadius: 999, background: "rgba(15,23,42,0.62)", backdropFilter: "blur(10px)", color: "#fff", fontFamily: BODY, fontWeight: 600, fontSize: 21, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 10, height: 10, borderRadius: 10, background: C.mint }} />
          {label}
        </div>
      ) : null}
    </div>
  );
}

export function Logo({ width = 300, at = 0, style }: { width?: number; at?: number; style?: React.CSSProperties }) {
  const p = useSpring(at, { damping: 18 });
  return <Img src={img("logo-horizontal-dark.png")} style={{ position: "absolute", width, opacity: p, transform: `translateY(${(1 - p) * 12}px)`, ...style }} />;
}

/** Small brand watermark shown during the product scenes. */
export function Watermark() {
  return <Img src={img("logo-horizontal-dark.png")} style={{ position: "absolute", left: 64, top: 48, width: 210, opacity: 0.92 }} />;
}

export function Column({ x = 120, y, width = 700, children, gap = 30 }: { x?: number; y: number; width?: number; children: React.ReactNode; gap?: number }) {
  return <div style={{ position: "absolute", left: x, top: y, width, display: "flex", flexDirection: "column", alignItems: "flex-start", gap }}>{children}</div>;
}
