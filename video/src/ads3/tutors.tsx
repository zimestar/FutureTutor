/**
 * ADS3 — "One Line" for tutors (EN, voice: Erik). Dark, cinematic, confident.
 */
import React from "react";
import { interpolate } from "remotion";
import { BookOpen, Check, Clock, GraduationCap, User, Users, Backpack } from "lucide-react";
import { At, BODY, HAND, HEAD, cardPath, clamp, pop, rise, smooth, type Station, type Theme } from "./engine";
import { CONNECT_PATH, CheckDisc, ClassroomOverlay, ConnectOverlay, FINALE_PATH, FinaleOverlay, Pill, Surface, browserPath } from "./parts";

const X = 2300;

const WAVE = smooth([[-470, 40], [-380, 40], [-300, -60], [-220, 90], [-140, -130], [-50, 120], [40, -150], [130, 110], [220, -110], [300, 60], [380, -10], [470, 0]]);

const CITIES: { name: string; x: number; y: number; home?: boolean }[] = [
  { name: "Vancouver", x: -420, y: 40 }, { name: "Edmonton", x: -290, y: -100, home: true }, { name: "Calgary", x: -250, y: 30 },
  { name: "Saskatoon", x: -140, y: -50 }, { name: "Winnipeg", x: -20, y: 20 }, { name: "Toronto", x: 170, y: 100 },
  { name: "Montréal", x: 330, y: -30 }, { name: "Halifax", x: 450, y: -10 },
];
const MAP = smooth([[-470, 40], ...CITIES.map((c) => [c.x, c.y] as [number, number])]);

const STAIRS = "M -470 220 L -360 220 L -360 120 L -180 120 L -180 20 L 0 20 L 0 -80 L 180 -80 L 180 -180 L 470 -180";
const BOOK = "M -470 150 L -300 150 L -300 -130 Q -150 -175 0 -125 L 0 160 Q -150 105 -300 150 Q -150 105 0 160 Q 150 105 300 150 " +
  "L 300 -130 Q 150 -175 0 -125 Q 150 -175 300 -130 L 300 0 Q 300 20 320 20 L 470 20";

const FORMULAS: [string, number, number, number][] = [
  ["E = mc²", -360, -230, 46], ["∫ f(x) dx", 250, -240, 50], ["a² + b² = c²", -330, 230, 42], ["sin²θ + cos²θ = 1", 210, 230, 40],
  ["ΔG = ΔH − TΔS", 330, -60, 34], ["Σ", -460, -60, 70], ["pH = 7", 0, -280, 36],
];

function CityLayer({ draw, t, f }: { draw: number; t: Theme; f: number }) {
  return (
    <>
      {CITIES.map((c) => {
        const at = (c.x + 470) / 940;
        const s = interpolate(draw, [at - 0.03, at + 0.04], [0, 1], clamp);
        const ring = c.home ? (f % 40) / 40 : 0;
        return (
          <React.Fragment key={c.name}>
            <At x={c.x} y={c.y}>
              <div style={{ position: "relative", width: c.home ? 30 : 20, height: c.home ? 30 : 20, transform: `scale(${s})` }}>
                <div style={{ position: "absolute", inset: 0, borderRadius: 99, background: c.home ? t.accent : t.ink }} />
                {c.home ? <div style={{ position: "absolute", inset: -26 * ring, borderRadius: 99, border: `3px solid ${t.accent}`, opacity: (1 - ring) * s }} /> : null}
              </div>
            </At>
            <At x={c.x} y={c.y + (c.y < 0 ? -48 : 48)}>
              <div style={{ fontFamily: BODY, fontWeight: c.home ? 700 : 500, fontSize: c.home ? 32 : 24, color: c.home ? t.accent : t.mute, whiteSpace: "nowrap", opacity: s }}>{c.name}</div>
            </At>
          </React.Fragment>
        );
      })}
    </>
  );
}

export const TUTOR_STATIONS: Station[] = [
  {
    id: "hook",
    at: [0, 0],
    path: WAVE,
    draw: (c) => [[c.vo - 10, 0], [c.voEnd + 6, 1]],
    text: { lines: ["You learned", "the hard stuff."], accent: [1] },
    cues: (c) => [{ at: c.vo - 8, sfx: "draw", volume: 0.24 }],
    Overlay: ({ f, t }) => (
      <>
        {FORMULAS.map(([text, x, y, size], i) => {
          const p = rise(f, 4 + i * 5, 30);
          return (
            <At key={text} x={x} y={y + Math.sin((f + i * 20) / 30) * 6}>
              <div style={{ fontFamily: HAND, fontWeight: 600, fontSize: size, color: t.ink, opacity: p * 0.28, whiteSpace: "nowrap" }}>{text}</div>
            </At>
          );
        })}
      </>
    ),
  },
  {
    id: "turn",
    at: [X, -240],
    path: CONNECT_PATH,
    draw: (c) => [[16, 0], [c.w("money"), 0.36], [c.w("year") + 6, 1]],
    text: { lines: ["Earn money.", "Change a year."], accent: [1] },
    cues: (c) => [{ at: c.w("money"), sfx: "pop", volume: 0.25 }, { at: c.w("year") + 4, sfx: "pop", volume: 0.28 }],
    Overlay: ({ f, t, draw, c }) => (
      <ConnectOverlay f={f} t={t} draw={draw} a={{ icon: User, label: "You" }} b={{ icon: Backpack, label: "A student" }} mid={{ text: "Paid to teach", at: c.w("money") + 2 }} />
    ),
  },
  {
    id: "reveal",
    at: [2 * X, 120],
    path: MAP,
    draw: (c) => [[16, 0], [c.voEnd, 1]],
    text: { lines: ["Students", "across Canada."], accent: [1], small: "From Edmonton to Halifax.", logo: true },
    cues: (c) => [{ at: 16, sfx: "draw", volume: 0.22 }, { at: c.vo - 2, sfx: "shimmer", volume: 0.26 }],
    Overlay: ({ f, t, draw }) => <CityLayer draw={draw} t={t} f={f} />,
  },
  {
    id: "schedule",
    at: [3 * X, -160],
    path: cardPath(660, 440, 30),
    drawFrames: 44,
    text: { lines: ["Your hours.", "No minimum."], accent: [1], small: "Between classes, evenings, weekends." },
    cues: (c) => [{ at: 16, sfx: "draw", volume: 0.2 }, ...["classes", "evenings", "weekends"].map((w) => ({ at: c.w(w), sfx: "pop", volume: 0.22 })), { at: c.w("minimum"), sfx: "pop", volume: 0.28 }],
    Overlay: ({ f, t, draw, c }) => {
      const p = interpolate(draw, [0.6, 0.95], [0, 1], clamp);
      const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      const lit = (col: number, row: number) => {
        if ((col === 1 || col === 3) && row === 1) return c.w("classes");
        if (col < 5 && row === 3) return c.w("evenings") + col * 2;
        if (col >= 5 && row < 3) return c.w("weekends") + row * 2;
        return null;
      };
      return (
        <>
          <Surface w={660} h={440} t={t} p={p}>
            <div style={{ padding: "30px 36px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: HEAD, fontWeight: 800, fontSize: 30, color: t.ink, marginBottom: 20 }}>
                <Clock size={30} color={t.line} strokeWidth={2.2} /> This week
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 10 }}>
                {days.map((d) => <div key={d} style={{ fontFamily: BODY, fontWeight: 600, fontSize: 20, color: t.mute, textAlign: "center" }}>{d}</div>)}
                {[0, 1, 2, 3].flatMap((row) => days.map((d, col) => {
                  const at = lit(col, row);
                  const s = at === null ? 0 : rise(f, at, 12);
                  return <div key={`${d}-${row}`} style={{ height: 56, borderRadius: 12, background: s > 0 ? `rgba(46,230,176,${0.18 + 0.6 * s})` : "rgba(255,255,255,0.05)", border: `1px solid ${s > 0 ? "rgba(46,230,176,0.6)" : t.surfaceBorder}`, transform: `scale(${1 + 0.06 * Math.sin(Math.PI * s)})` }} />;
                }))}
              </div>
            </div>
          </Surface>
          <At x={0} y={300}><Pill text="No minimum hours" icon={Check} t={t} p={pop(f, c.w("minimum") - 2)} /></At>
        </>
      );
    },
  },
  {
    id: "request",
    at: [4 * X, 180],
    path: cardPath(340, 640, 56, 300, 300),
    drawFrames: 40,
    text: { lines: ["One tap.", "Booked."], accent: [1], small: "Requests land right on your phone." },
    cues: (c) => [{ at: 16, sfx: "draw", volume: 0.2 }, { at: c.vo + 4, sfx: "notify", volume: 0.4 }, { at: c.w("tap"), sfx: "click", volume: 0.5 }, { at: c.w("booked"), sfx: "success", volume: 0.32 }],
    Overlay: ({ f, t, draw, c }) => {
      const p = interpolate(draw, [0.6, 0.95], [0, 1], clamp);
      const n = pop(f, c.vo + 2, 20);
      const tap = c.w("tap");
      const booked = rise(f, c.w("booked") - 4, 10);
      const press = 1 - 0.07 * Math.sin(Math.PI * interpolate(f, [tap - 3, tap + 5], [0, 1], clamp));
      return (
        <Surface w={340} h={640} r={56} t={t} p={p}>
          <div style={{ position: "absolute", left: 125, top: 18, width: 90, height: 26, borderRadius: 20, background: "rgba(0,0,0,0.6)" }} />
          <div style={{ position: "absolute", left: 18, right: 18, top: 70, padding: "20px 22px", borderRadius: 26, background: "rgba(255,255,255,0.96)", fontFamily: BODY,
            opacity: n, transform: `translateY(${(1 - n) * -60}px)` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 17, fontWeight: 700, color: "#64748B", letterSpacing: "0.04em", textTransform: "uppercase" }}>
              <div style={{ width: 22, height: 22, borderRadius: 7, background: "linear-gradient(140deg, #2E6BFF, #2EE6B0)" }} /> New request
            </div>
            <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 30, color: "#0B1626", marginTop: 10 }}>Math 30-1</div>
            <div style={{ fontSize: 21, fontWeight: 600, color: "#475569", marginTop: 4 }}>Tonight · 7:00 PM · 1 h</div>
          </div>
          <div style={{ position: "absolute", left: 30, right: 30, top: 270, display: "flex", flexDirection: "column", gap: 16, opacity: rise(f, c.vo + 8, 16) }}>
            <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 18, color: t.mute, letterSpacing: "0.08em", textTransform: "uppercase" }}>Student · Grade 12</div>
            {[0.9, 0.7, 0.8].map((w, i) => <div key={i} style={{ height: 14, width: `${w * 100}%`, borderRadius: 9, background: "rgba(255,255,255,0.09)" }} />)}
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: BODY, fontWeight: 600, fontSize: 22, color: t.ink, marginTop: 8 }}>
              <span>You earn</span><span style={{ color: t.accent }}>$34.00</span>
            </div>
          </div>
          <div style={{ position: "absolute", left: 30, right: 30, bottom: 50, height: 84, borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center", gap: 12,
            background: booked > 0 ? `linear-gradient(95deg, #0FB98C, #2EE6B0)` : "linear-gradient(95deg, #2E6BFF, #6B9BFF)", transform: `scale(${press})`,
            fontFamily: HEAD, fontWeight: 800, fontSize: 32, color: "#fff", opacity: rise(f, c.vo + 12, 14), boxShadow: `0 20px 50px -14px ${booked > 0 ? "#0FB98C" : "#2E6BFF"}` }}>
            {booked > 0 ? <><Check size={34} strokeWidth={3} /> Booked</> : "Accept"}
          </div>
        </Surface>
      );
    },
  },
  {
    id: "classroom",
    at: [5 * X, -120],
    path: browserPath(),
    drawFrames: 50,
    text: { lines: ["Your virtual", "classroom."], accent: [1], small: "Video and whiteboard built in. Nothing to install." },
    cues: (c) => [{ at: 16, sfx: "draw", volume: 0.2 }, { at: c.w("whiteboard"), sfx: "scribble", volume: 0.14 }, { at: c.w("install"), sfx: "pop", volume: 0.26 }],
    Overlay: ({ f, t, draw, c }) => <ClassroomOverlay f={f} t={t} draw={draw} writeAt={c.w("whiteboard")} formula="F = ma" chipAt={c.w("install") - 2} chip="Nothing to install" />,
  },
  {
    id: "earnings",
    at: [6 * X, 160],
    path: STAIRS,
    draw: (c) => [[16, 0], [c.w("thirty") + 14, 1]],
    text: { lines: ["$22 to $39", "an hour."], accent: [0], small: "Four tiers. Your rate grows with experience." },
    cues: (c) => [{ at: c.w("twenty"), sfx: "tick", volume: 0.3 }, { at: c.w("experience"), sfx: "pop", volume: 0.26 }],
    Overlay: ({ f, t, draw, c }) => {
      const v = Math.round(interpolate(f, [c.w("twenty"), c.w("thirty") + 14], [22, 39], clamp));
      const treads: [number, number][] = [[-270, 120], [-90, 20], [90, -80], [325, -180]];
      return (
        <>
          {treads.map(([x, y], i) => {
            const s = interpolate(draw, [0.2 + i * 0.22, 0.3 + i * 0.22], [0, 1], clamp);
            return <At key={i} x={x} y={y - 40}><div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 24, color: i === 3 ? t.accent : t.mute, opacity: s, whiteSpace: "nowrap" }}>Tier {i + 1}</div></At>;
          })}
          <At x={-230} y={-230}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10, opacity: rise(f, c.w("twenty") - 4, 12), whiteSpace: "nowrap" }}>
              <span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 150, color: t.ink, letterSpacing: "-0.04em", fontVariantNumeric: "tabular-nums" }}>${v}</span>
              <span style={{ fontFamily: BODY, fontWeight: 600, fontSize: 40, color: t.mute }}>/ hour</span>
            </div>
          </At>
          <At x={160} y={250}><Pill text="Grows with experience" icon={GraduationCap} t={t} p={pop(f, c.w("experience") - 2)} /></At>
        </>
      );
    },
  },
  {
    id: "payout",
    at: [7 * X, -160],
    path: cardPath(600, 340, 30),
    drawFrames: 40,
    text: { lines: ["Paid after", "every session."], accent: [1] },
    cues: (c) => [{ at: 16, sfx: "draw", volume: 0.2 }, { at: c.w("paid") + 4, sfx: "success", volume: 0.34 }],
    Overlay: ({ f, t, draw, c }) => {
      const p = interpolate(draw, [0.6, 0.95], [0, 1], clamp);
      const paid = rise(f, c.w("paid") + 2, 18);
      return (
        <Surface w={600} h={340} t={t} p={p}>
          <div style={{ padding: "40px 46px", fontFamily: BODY }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <CheckDisc p={rise(f, 30, 16)} t={t} />
              <div style={{ fontSize: 30, fontWeight: 600, color: t.ink }}>Session complete</div>
            </div>
            <div style={{ height: 1, background: t.surfaceBorder, margin: "30px 0" }} />
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", opacity: paid, transform: `translateY(${(1 - paid) * 20}px)` }}>
              <div style={{ fontSize: 24, fontWeight: 600, color: t.mute, textTransform: "uppercase", letterSpacing: "0.08em" }}>Payout sent</div>
              <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 84, color: t.accent, letterSpacing: "-0.03em" }}>$34.00</div>
            </div>
          </div>
        </Surface>
      );
    },
  },
  {
    id: "support",
    at: [8 * X, 140],
    path: BOOK,
    drawFrames: 54,
    text: { lines: ["Never on", "your own."], accent: [1], small: "Free training, and a team behind you from day one." },
    cues: (c) => [{ at: 16, sfx: "draw", volume: 0.22 }, { at: c.w("training"), sfx: "pop", volume: 0.24 }, { at: c.w("team"), sfx: "pop", volume: 0.26 }],
    Overlay: ({ f, t, c }) => (
      <At x={0} y={270}>
        <div style={{ display: "flex", gap: 20 }}>
          <Pill text="Free training" icon={BookOpen} t={t} p={pop(f, c.w("training") - 2)} />
          <Pill text="Support team" icon={Users} t={t} p={pop(f, c.w("team") - 2)} />
        </div>
      </At>
    ),
  },
  {
    id: "cta",
    at: [9 * X, 0],
    centered: true,
    zoom: 1.02,
    path: FINALE_PATH,
    drawFrames: 40,
    cues: (c) => [{ at: c.vo - 2, sfx: "impact", volume: 0.34 }],
    Overlay: ({ f, t, c }) => <FinaleOverlay f={f} t={t} c={c} tagline={["Teach what", "you know."]} button="Become a tutor" url="futuretutor.ca" />,
  },
];
