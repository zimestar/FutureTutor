/**
 * ADS3 — "One Line" for parents (EN / FR). Light, warm, reassuring.
 * Words given to c.w() are the spoken words that trigger an animation (prefix match).
 */
import React, { useMemo } from "react";
import { interpolate } from "remotion";
import { getLength, getPointAtLength } from "@remotion/paths";
import { Backpack, Check, GraduationCap, Sparkles } from "lucide-react";
import type { AdLocale } from "../ads/content";
import { At, BODY, HAND, HEAD, cardPath, clamp, pop, rise, smooth, type Station } from "./engine";
import { Bar, CONNECT_PATH, CheckDisc, ClassroomOverlay, ConnectOverlay, FINALE_PATH, FinaleOverlay, Pill, Surface, browserPath } from "./parts";

const X = 2300;

// Deterministic tangled scribble, entering from the left and leaving to the right.
function scribble() {
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const pts: [number, number][] = [[-470, 70], [-300, 60]];
  for (let i = 0; i < 20; i++) {
    const a = i * 2.35 + rnd() * 1.2;
    const r = 120 + rnd() * 120;
    pts.push([Math.round(Math.cos(a) * r * 1.25 - 20 + (i - 10) * 6), Math.round(Math.sin(a) * r * 0.75 + 10)]);
  }
  pts.push([-120, 150], [-300, 140]);
  return smooth(pts, 1.15);
}
const SCRIBBLE = scribble();

type Text = NonNullable<Station["text"]>;
interface Txt {
  w: Record<"fight" | "night" | "right" | "person" | "all" | "child" | "tutor" | "live" | "subscription" | "whiteboard" | "install" | "worked" | "next" | "report", string>;
  wall: Text; turn: Text; connect: Text; trust: Text; price: Text; classroom: Text; report: Text; growth: Text;
  sheet: string; solution: string; childLabel: string; tutorLabel: string; live: string; checks: [string, string][];
  from: string; amount: string; perHour: string; noSub: string; nothing: string; board: string;
  reportTitle: string; reportRow1: [string, string]; understanding: string; reportRow3: [string, string];
  confident: string; tagline: string[]; button: string;
}
const TXT: Record<AdLocale, Txt> = {
  en: {
    w: { fight: "fight", night: "night", right: "right", person: "person", all: "all", child: "child", tutor: "tutor", live: "live", subscription: "subscription", whiteboard: "whiteboard", install: "install", worked: "worked", next: "next", report: "report" },
    wall: { lines: ["Every kid", "hits a wall."], small: "A chapter that won't click. Homework that turns into a fight." },
    turn: { lines: ["The right", "person."], accent: [0, 1] },
    connect: { lines: ["A vetted tutor,", "live online."], accent: [0], small: "Matched with your child, in a few minutes.", logo: true },
    trust: { lines: ["Every tutor", "is checked."], accent: [1] },
    price: { lines: ["See the price", "before you pay."], accent: [1] },
    classroom: { lines: ["Right in", "the browser."], accent: [1], small: "Live video and a shared whiteboard." },
    report: { lines: ["A report after", "every session."], accent: [1] },
    growth: { lines: ["Confidence,", "one session", "at a time."], accent: [0] },
    sheet: "Math 30-1 · Chapter 4", solution: "x = 5/2  or  x = −1", childLabel: "Your child", tutorLabel: "A vetted tutor", live: "Live · Online",
    checks: [["Credentials", "credentials"], ["Training", "training"], ["Exam", "exam"], ["Interview", "interview"]],
    from: "from", amount: "$32", perHour: "/ hour", noSub: "No subscription", nothing: "Nothing to install", board: "Whiteboard",
    reportTitle: "Session report", reportRow1: ["Math 30-1 · Tuesday", "Quadratic equations"], understanding: "Understanding", reportRow3: ["Next step", "Practice set 3: factoring"],
    confident: "Confident", tagline: ["The right person", "changes everything."], button: "Find a tutor",
  },
  fr: {
    w: { fight: "bataille", night: "devoirs", right: "bonne", person: "personne", all: "suffit", child: "enfant", tutor: "tuteur", live: "direct", subscription: "abonnement", whiteboard: "tableau", install: "installer", worked: "travaill", next: "suite", report: "compte" },
    wall: { lines: ["Chaque enfant", "frappe un mur."], small: "Un chapitre qui ne passe pas. Des devoirs qui tournent à la bataille." },
    turn: { lines: ["La bonne", "personne."], accent: [0, 1] },
    connect: { lines: ["Un tuteur vérifié,", "en direct."], accent: [0], small: "Jumelé à votre enfant en quelques minutes.", logo: true },
    trust: { lines: ["Chaque tuteur", "est vérifié."], accent: [1] },
    price: { lines: ["Le prix avant", "de payer."], accent: [1] },
    classroom: { lines: ["Directement", "en ligne."], accent: [1], small: "Vidéo en direct et tableau blanc partagé, dans le navigateur." },
    report: { lines: ["Un compte rendu", "à chaque séance."], accent: [1] },
    growth: { lines: ["La confiance,", "une séance", "à la fois."], accent: [0] },
    sheet: "Maths 30-1 · Chapitre 4", solution: "x = 5/2  ou  x = −1", childLabel: "Votre enfant", tutorLabel: "Un tuteur vérifié", live: "En direct · En ligne",
    checks: [["Diplômes", "diplômes"], ["Formation", "formation"], ["Examen", "examen"], ["Entrevue", "entrevue"]],
    from: "dès", amount: "32 $", perHour: "/ heure", noSub: "Sans abonnement", nothing: "Rien à installer", board: "Tableau blanc",
    reportTitle: "Compte rendu", reportRow1: ["Maths 30-1 · Mardi", "Équations du second degré"], understanding: "Compréhension", reportRow3: ["Prochaine étape", "Exercices 3 : factorisation"],
    confident: "En confiance", tagline: ["La bonne personne", "change tout."], button: "Trouver un tuteur",
  },
};


function Worksheet({ t, p, solved, S }: { t: import("./engine").Theme; p: number; solved: number; S: Txt }) {
  return (
    <At x={0} y={10} style={{ transform: `translate(-50%, -50%) rotate(-4deg) translateY(${(1 - p) * 30}px)` }}>
      <div style={{ width: 640, height: 440, borderRadius: 22, background: "#FFFFFF", boxShadow: t.shadow, opacity: p, padding: "38px 46px", boxSizing: "border-box",
        backgroundImage: "repeating-linear-gradient(transparent 0 61px, rgba(46,107,255,0.10) 61px 63px)", backgroundPosition: "0 30px" }}>
        <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 22, color: t.mute, letterSpacing: "0.06em", textTransform: "uppercase" }}>{S.sheet}</div>
        <div style={{ fontFamily: HAND, fontWeight: 700, fontSize: 64, color: t.ink, marginTop: 30, opacity: 0.8 }}>2x² − 3x − 5 = 0</div>
        <div style={{ position: "relative", height: 90, marginTop: 8 }}>
          <div style={{ position: "absolute", fontFamily: HAND, fontWeight: 700, fontSize: 64, color: t.ink, opacity: 0.55 * (1 - solved) }}>x = ???</div>
          <div style={{ position: "absolute", fontFamily: HAND, fontWeight: 700, fontSize: 64, color: t.accent, whiteSpace: "nowrap", clipPath: `inset(-20% ${(1 - solved) * 100}% -20% 0)` }}>{S.solution}</div>
        </div>
      </div>
    </At>
  );
}

const TAG = "M -470 0 L -310 0 L -230 -120 L 250 -120 Q 280 -120 280 -90 L 280 90 Q 280 120 250 120 L -230 120 L -310 0 " +
  "L -230 -120 L 250 -120 Q 280 -120 280 -90 L 280 -26 Q 280 0 306 0 L 470 0";
const TAG_FILL = "M -310 0 L -230 -120 L 250 -120 Q 280 -120 280 -90 L 280 90 Q 280 120 250 120 L -230 120 Z";
const GROWTH = "M -470 230 C -260 230 -200 150 -60 90 C 80 30 140 -120 300 -170 C 380 -195 420 -205 470 -210";

function GrowthDots({ draw, t }: { draw: number; t: import("./engine").Theme }) {
  const pts = useMemo(() => {
    const L = getLength(GROWTH);
    return [0.3, 0.55, 0.78].map((fr) => ({ fr, ...getPointAtLength(GROWTH, L * fr)! }));
  }, []);
  return (
    <>
      {pts.map((p, i) => {
        const s = interpolate(draw, [p.fr - 0.02, p.fr + 0.06], [0, 1], clamp);
        return (
          <At key={i} x={p.x} y={p.y}>
            <div style={{ width: 30, height: 30, borderRadius: 99, background: t.bg, border: `5px solid ${t.accent}`, transform: `scale(${s})` }} />
          </At>
        );
      })}
    </>
  );
}

export function parentStations(locale: AdLocale): Station[] {
  const S = TXT[locale];
  const W = S.w;
  return [

  {
    id: "wall",
    at: [0, 0],
    path: SCRIBBLE,
    draw: (c) => [[c.vo - 8, 0], [c.w(W.fight) + 8, 1]],
    text: S.wall,
    cues: (c) => [{ at: c.vo, sfx: "scribble", volume: 0.18 }, { at: c.w(W.night), sfx: "scribble", volume: 0.22 }],
    Overlay: ({ f, t }) => <Worksheet t={t} p={rise(f, 2, 26)} solved={0} S={S} />,
  },
  {
    // Same place: the scribble unravels (the tail pulls through it) and the line underlines the solution.
    id: "turn",
    at: [0, 0],
    path: "M -250 86 C -80 76 120 64 300 50 C 380 44 420 42 470 42",
    draw: (c) => [[c.w(W.right) - 4, 0], [c.w(W.person) + 14, 1]],
    tailFrames: 70,
    text: S.turn,
    cues: (c) => [{ at: 8, sfx: "air", volume: 0.2 }, { at: c.w(W.right), sfx: "draw", volume: 0.24 }, { at: c.w(W.person) + 6, sfx: "shimmer", volume: 0.28 }],
    Overlay: ({ f, t, c }) => <Worksheet t={t} p={1} solved={rise(f, c.w(W.all) - 4, 30)} S={S} />,
  },
  {
    id: "connect",
    at: [2 * X, 140],
    path: CONNECT_PATH,
    draw: (c) => [[16, 0], [c.w(W.child) + 4, 0.36], [c.w(W.tutor) + 10, 1]],
    text: S.connect,
    cues: (c) => [{ at: c.w(W.child), sfx: "pop", volume: 0.25 }, { at: c.w(W.tutor) + 6, sfx: "pop", volume: 0.28 }],
    Overlay: ({ f, t, draw, c }) => (
      <ConnectOverlay f={f} t={t} draw={draw} a={{ icon: Backpack, label: S.childLabel }} b={{ icon: GraduationCap, label: S.tutorLabel }} mid={{ text: S.live, at: c.w(W.live) }} />
    ),
  },
  {
    id: "trust",
    at: [3 * X, -160],
    path: cardPath(600, 440, 30),
    drawFrames: 46,
    text: S.trust,
    cues: (c) => [
      { at: 16, sfx: "draw", volume: 0.2 },
      ...S.checks.map(([, w]) => ({ at: c.w(w) + 2, sfx: "pop", volume: 0.24 })),
      { at: c.w(S.checks[3][1]) + 14, sfx: "success", volume: 0.22 },
    ],
    Overlay: ({ f, t, draw, c }) => {
      const p = interpolate(draw, [0.62, 0.95], [0, 1], clamp);
      const rows = S.checks;
      return (
        <Surface w={600} h={440} t={t} p={p}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "34px 40px 22px" }}>
            <div style={{ width: 70, height: 70, borderRadius: 99, background: "linear-gradient(140deg, #2E6BFF, #6B9BFF)", display: "grid", placeItems: "center" }}>
              <GraduationCap size={36} color="#fff" strokeWidth={1.8} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}><Bar w={220} t={t} h={18} /><Bar w={140} t={t} h={12} o={0.7} /></div>
          </div>
          <div style={{ padding: "10px 44px", display: "flex", flexDirection: "column", gap: 22 }}>
            {rows.map(([label, word]) => {
              const at = c.w(word);
              return (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 18, opacity: interpolate(f, [at - 10, at], [0.35, 1], clamp) }}>
                  <CheckDisc p={rise(f, at - 2, 16)} t={t} size={50} />
                  <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 36, color: t.ink }}>{label}</div>
                </div>
              );
            })}
          </div>
        </Surface>
      );
    },
  },
  {
    id: "price",
    at: [4 * X, 200],
    path: TAG,
    drawFrames: 44,
    text: S.price,
    cues: (c) => [{ at: 16, sfx: "draw", volume: 0.2 }, { at: c.w(W.subscription), sfx: "pop", volume: 0.26 }],
    Overlay: ({ f, t, draw, c }) => {
      const p = interpolate(draw, [0.55, 0.9], [0, 1], clamp);
      return (
        <>
          <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
            <path d={TAG_FILL} fill={t.surface} opacity={p} style={{ filter: "drop-shadow(0 30px 40px rgba(11,22,38,0.18))" }} />
            <circle cx={-205} cy={0} r={14} fill="none" stroke={t.line} strokeWidth={5} opacity={p} />
          </svg>
          <At x={locale === "fr" ? 50 : 60} y={0}>
            <div style={{ display: "flex", alignItems: "baseline", gap: locale === "fr" ? 10 : 12, opacity: p, transform: `scale(${0.9 + 0.1 * p})`, whiteSpace: "nowrap" }}>
              <span style={{ fontFamily: BODY, fontWeight: 600, fontSize: 32, color: t.mute }}>{S.from}</span>
              <span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: locale === "fr" ? 112 : 130, color: t.ink, letterSpacing: "-0.04em" }}>{S.amount}</span>
              <span style={{ fontFamily: BODY, fontWeight: 600, fontSize: 34, color: t.mute }}>{S.perHour}</span>
            </div>
          </At>
          <At x={0} y={215}><Pill text={S.noSub} icon={Check} t={t} p={pop(f, c.w(W.subscription) - 2)} /></At>
        </>
      );
    },
  },
  {
    id: "classroom",
    at: [5 * X, -120],
    path: browserPath(),
    drawFrames: 50,
    text: S.classroom,
    cues: (c) => [{ at: 16, sfx: "draw", volume: 0.2 }, { at: c.w(W.whiteboard), sfx: "scribble", volume: 0.14 }, { at: c.w(W.install), sfx: "pop", volume: 0.26 }],
    Overlay: ({ f, t, draw, c }) => <ClassroomOverlay f={f} t={t} draw={draw} writeAt={c.w(W.whiteboard)} formula="½ + ¼ = ¾" chipAt={c.w(W.install) - 2} chip={S.nothing} board={S.board} />,
  },
  {
    id: "report",
    at: [6 * X, 160],
    path: cardPath(560, 500, 30),
    drawFrames: 48,
    text: S.report,
    cues: (c) => [{ at: 16, sfx: "draw", volume: 0.2 }, { at: c.w(W.worked), sfx: "pop", volume: 0.22 }, { at: c.w(W.next), sfx: "pop", volume: 0.22 }, { at: c.w(W.report), sfx: "notify", volume: 0.3 }],
    Overlay: ({ f, t, draw, c }) => {
      const p = interpolate(draw, [0.6, 0.95], [0, 1], clamp);
      const row = (at: number, label: string, body: React.ReactNode) => {
        const s = rise(f, at, 16);
        return (
          <div style={{ opacity: s, transform: `translateY(${(1 - s) * 16}px)`, padding: "18px 0", borderTop: `1px solid ${t.surfaceBorder}` }}>
            <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 20, letterSpacing: "0.08em", textTransform: "uppercase", color: t.mute }}>{label}</div>
            <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 30, color: t.ink, marginTop: 8 }}>{body}</div>
          </div>
        );
      };
      return (
        <Surface w={560} h={500} t={t} p={p}>
          <div style={{ padding: "40px 44px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
              <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 38, color: t.ink, letterSpacing: "-0.02em" }}>{S.reportTitle}</div>
              <div style={{ width: 16, height: 16, borderRadius: 99, background: t.accent, transform: `scale(${pop(f, c.w(W.report))})` }} />
            </div>
            {row(c.w(W.report) + 4, S.reportRow1[0], S.reportRow1[1])}
            {row(c.w(W.worked), S.understanding, (
              <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
                {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ width: 54, height: 12, borderRadius: 9, background: i < 4 ? t.accent : "rgba(11,22,38,0.1)", transform: `scaleX(${rise(f, c.w(W.worked) + 6 + i * 3, 10)})`, transformOrigin: "left" }} />)}
              </div>
            ))}
            {row(c.w(W.next), S.reportRow3[0], S.reportRow3[1])}
          </div>
        </Surface>
      );
    },
  },
  {
    id: "growth",
    at: [7 * X, -180],
    path: GROWTH,
    draw: (c) => [[16, 0], [c.voEnd + 4, 1]],
    text: S.growth,
    cues: (c) => [{ at: 16, sfx: "draw", volume: 0.24 }, { at: c.voEnd, sfx: "shimmer", volume: 0.24 }],
    Overlay: ({ f, t, draw, c }) => (
      <>
        <GrowthDots draw={draw} t={t} />
        <At x={330} y={-290}><Pill text={S.confident} icon={Sparkles} t={t} p={pop(f, c.voEnd - 2)} /></At>
      </>
    ),
  },
  {
    id: "cta",
    at: [8 * X, 0],
    centered: true,
    zoom: 1.02,
    path: FINALE_PATH,
    drawFrames: 40,
    cues: (c) => [{ at: c.vo - 2, sfx: "impact", volume: 0.3 }],
    Overlay: ({ f, t, c }) => <FinaleOverlay f={f} t={t} c={c} tagline={S.tagline} button={S.button} url="futuretutor.ca" />,
  },
];
}
