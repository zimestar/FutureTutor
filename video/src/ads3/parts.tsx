/**
 * ADS3 — shared building blocks drawn around the line: surfaces, pills, checks,
 * the "two circles connected" beat, the virtual classroom and the finale.
 */
import React from "react";
import { Img, interpolate, staticFile } from "remotion";
import { Check, type LucideIcon } from "lucide-react";
import { At, BODY, HAND, HEAD, Stroke, cardPath, clamp, pop, rise, tightPunct, type StationCtx, type Theme } from "./engine";

/** Filled surface that appears inside a frame the line has just traced. */
export function Surface({ w, h, r = 30, t, p, children }: { w: number; h: number; r?: number; t: Theme; p: number; children?: React.ReactNode }) {
  return (
    <At x={0} y={0}>
      <div style={{ position: "relative", width: w, height: h, borderRadius: r, background: t.surface, boxShadow: p > 0 ? t.shadow : undefined,
        border: `1px solid ${t.surfaceBorder}`, opacity: p, overflow: "hidden" }}>
        {children}
      </div>
    </At>
  );
}

export function Pill({ text, icon: Icon, t, p, solid = false, size = 30 }: { text: string; icon?: LucideIcon; t: Theme; p: number; solid?: boolean; size?: number }) {
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: 12, padding: `${size * 0.46}px ${size * 0.9}px`, borderRadius: 999, whiteSpace: "nowrap",
      background: solid ? t.line : t.dark ? "rgba(255,255,255,0.07)" : "#FFFFFF", color: solid ? "#fff" : t.ink,
      border: solid ? "none" : `1px solid ${t.surfaceBorder}`, boxShadow: t.dark ? "none" : "0 18px 40px -22px rgba(11,22,38,0.35)",
      fontFamily: BODY, fontWeight: 600, fontSize: size, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 18}px) scale(${0.85 + 0.15 * p})`,
    }}>
      {Icon ? <Icon size={size * 1.05} strokeWidth={2.2} color={solid ? "#fff" : t.accent} /> : null}
      {text}
    </div>
  );
}

/** A check mark drawn in a soft disc. */
export function CheckDisc({ p, t, size = 44 }: { p: number; t: Theme; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" style={{ flex: "none" }}>
      <circle cx={22} cy={22} r={21} fill={t.accent} opacity={0.14 * Math.min(1, p * 3)} />
      <circle cx={22} cy={22} r={21} fill="none" stroke={t.accent} strokeWidth={2} opacity={Math.min(1, p * 3)} strokeDasharray="132" strokeDashoffset={132 * (1 - Math.min(1, p * 1.6))} />
      <Stroke d="M 13 23 L 19.5 29 L 31 16" p={(p - 0.35) / 0.65} color={t.accent} width={3.6} />
    </svg>
  );
}

/** Skeleton bar used inside surfaces. */
export const Bar = ({ w, t, h = 14, o = 1 }: { w: number; t: Theme; h?: number; o?: number }) => (
  <div style={{ width: w, height: h, borderRadius: h, background: t.dark ? "rgba(255,255,255,0.12)" : "rgba(11,22,38,0.08)", opacity: o }} />
);

// --- Two circles, connected ---------------------------------------------------------------

export const CONNECT_PATH =
  "M -470 0 L -350 0 A 90 90 0 0 1 -170 0 A 90 90 0 0 1 -350 0 A 90 90 0 0 1 -170 0 " +
  "C -90 -150 90 -150 170 0 A 90 90 0 0 1 350 0 A 90 90 0 0 1 170 0 A 90 90 0 0 1 350 0 L 470 0";

export function ConnectOverlay({ f, t, draw, a, b, mid }: {
  f: number; t: Theme; draw: number;
  a: { icon: LucideIcon; label: string }; b: { icon: LucideIcon; label: string }; mid?: { text: string; at: number };
}) {
  const node = (x: number, show: number, n: { icon: LucideIcon; label: string }) => {
    const Icon = n.icon;
    return (
      <>
        <At x={x} y={0}>
          <div style={{ width: 168, height: 168, borderRadius: 999, background: t.dark ? "rgba(107,155,255,0.10)" : "rgba(46,107,255,0.07)", display: "grid", placeItems: "center", opacity: show, transform: `scale(${0.7 + 0.3 * show})` }}>
            <Icon size={70} strokeWidth={1.6} color={t.line} />
          </div>
        </At>
        <At x={x} y={150}>
          <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 30, color: t.ink, whiteSpace: "nowrap", opacity: show }}>{n.label}</div>
        </At>
      </>
    );
  };
  const showA = interpolate(draw, [0.12, 0.3], [0, 1], clamp);
  const showB = interpolate(draw, [0.72, 0.92], [0, 1], clamp);
  return (
    <>
      {node(-260, showA, a)}
      {node(260, showB, b)}
      {mid ? <At x={0} y={-175}><Pill text={mid.text} t={t} p={pop(f, mid.at)} size={26} /></At> : null}
    </>
  );
}

// --- Virtual classroom --------------------------------------------------------------------

export const BROWSER = { w: 820, h: 500 };
export const browserPath = () => cardPath(BROWSER.w, BROWSER.h, 28, 160, 160);

export function ClassroomOverlay({ f, t, draw, writeAt, formula, chipAt, chip, board }: { f: number; t: Theme; draw: number; writeAt: number; formula: string; chipAt: number; chip: string; board: string }) {
  const p = interpolate(draw, [0.55, 0.85], [0, 1], clamp);
  const write = interpolate(f, [writeAt, writeAt + 34], [0, 1], clamp);
  const tile = (i: number) => (
    <div style={{ width: 210, height: 150, borderRadius: 18, background: i === 0
      ? "linear-gradient(140deg, #2E6BFF 0%, #6B9BFF 100%)" : "linear-gradient(140deg, #0FB98C 0%, #2EE6B0 100%)", position: "relative", overflow: "hidden",
      opacity: rise(f, 40 + i * 6, 14), transform: `translateY(${(1 - rise(f, 40 + i * 6, 14)) * 20}px)` }}>
      <div style={{ position: "absolute", left: 75, top: 30, width: 60, height: 60, borderRadius: 99, background: "rgba(255,255,255,0.55)" }} />
      <div style={{ position: "absolute", left: 45, top: 100, width: 120, height: 80, borderRadius: 60, background: "rgba(255,255,255,0.55)" }} />
    </div>
  );
  return (
    <>
      <Surface w={BROWSER.w} h={BROWSER.h} r={28} t={t} p={p}>
        <div style={{ height: 56, borderBottom: `1px solid ${t.surfaceBorder}`, display: "flex", alignItems: "center", gap: 10, padding: "0 24px" }}>
          {[0, 1, 2].map((i) => <div key={i} style={{ width: 13, height: 13, borderRadius: 9, background: t.dark ? "rgba(255,255,255,0.18)" : "rgba(11,22,38,0.14)" }} />)}
          <div style={{ marginLeft: 20, flex: 1, height: 26, borderRadius: 13, background: t.dark ? "rgba(255,255,255,0.06)" : "rgba(11,22,38,0.05)" }} />
        </div>
        <div style={{ display: "flex", gap: 22, padding: 26 }}>
          <div style={{ flex: 1, height: 370, borderRadius: 18, background: t.dark ? "rgba(255,255,255,0.03)" : "#FBFAF7", border: `1px dashed ${t.surfaceBorder}`, position: "relative" }}>
            <div style={{ position: "absolute", left: 30, top: 18, fontFamily: BODY, fontWeight: 600, fontSize: 20, color: t.mute, letterSpacing: "0.08em", textTransform: "uppercase" }}>{board}</div>
            <div style={{ position: "absolute", left: 40, top: 110, fontFamily: HAND, fontWeight: 700, fontSize: 96, color: t.line, whiteSpace: "nowrap",
              clipPath: `inset(-20% ${(1 - write) * 100}% -20% 0)` }}>{formula}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>{tile(0)}{tile(1)}</div>
        </div>
      </Surface>
      <At x={0} y={330}><Pill text={chip} icon={Check} t={t} p={pop(f, chipAt)} /></At>
    </>
  );
}

// --- Finale -------------------------------------------------------------------------------

export const FINALE_PATH = "M -380 -76 C -200 -76 -150 -96 0 -96 C 150 -96 220 -88 380 -104";

export function FinaleOverlay({ f, t, c, tagline, url, button }: { f: number; t: Theme; c: StationCtx; tagline: string[]; url: string; button: string }) {
  const logo = rise(f, c.vo - 2, 26);
  return (
    <>
      <At x={0} y={-170}>
        <Img src={staticFile(t.logo)} style={{ width: 460, opacity: logo, transform: `translateY(${(1 - logo) * 24}px) scale(${0.94 + 0.06 * logo})` }} />
      </At>
      <At x={0} y={40}>
        <div style={{ textAlign: "center" }}>
          {tagline.map((line, i) => {
            const p = rise(f, c.w(line.split(" ")[0]) - 2 + i * 4, 20);
            return <div key={i} style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 74, lineHeight: 1.06, letterSpacing: "-0.035em", color: i === tagline.length - 1 ? t.line : t.ink, whiteSpace: "nowrap", opacity: p, transform: `translateY(${(1 - p) * 26}px)` }}>{tightPunct(line)}</div>;
          })}
        </div>
      </At>
      <At x={0} y={250}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
          <Pill text={button} t={t} p={pop(f, c.voEnd + 4)} solid size={32} />
          <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 30, color: t.mute, letterSpacing: "0.02em", opacity: rise(f, c.voEnd + 12, 18) }}>{url}</div>
        </div>
      </At>
    </>
  );
}
