/**
 * ADS3 — "One Line" for tutors (EN / FR, tutoiement). Dark, cinematic, confident.
 */
import React from "react";
import { interpolate } from "remotion";
import { BookOpen, Check, Clock, GraduationCap, User, Users, Backpack } from "lucide-react";
import type { AdLocale } from "../ads/content";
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

type Text = NonNullable<Station["text"]>;
interface Txt {
  w: Record<"money" | "year" | "classes" | "evenings" | "weekends" | "minimum" | "tap" | "booked" | "whiteboard" | "install" | "twenty" | "thirty" | "experience" | "paid" | "training" | "team", string>;
  hook: Text; turn: Text; reveal: Text; schedule: Text; request: Text; classroom: Text; earnings: Text; payout: Text; support: Text;
  you: string; student: string; paidToTeach: string; week: string; days: string[]; noMinimum: string;
  newRequest: string; subject: string; when: string; studentGrade: string; youEarn: string; amount: string; accept: string; booked: string;
  nothing: string; board: string; tier: string; perHour: string; money: (v: number) => string; grows: string;
  sessionDone: string; payoutSent: string; freeTraining: string; supportTeam: string; tagline: string[]; button: string;
}
const NB = " ";
const TXT: Record<AdLocale, Txt> = {
  en: {
    w: { money: "money", year: "year", classes: "classes", evenings: "evenings", weekends: "weekends", minimum: "minimum", tap: "tap", booked: "booked", whiteboard: "whiteboard", install: "install", twenty: "twenty", thirty: "thirty", experience: "experience", paid: "paid", training: "training", team: "team" },
    hook: { lines: ["You learned", "the hard stuff."], accent: [1] },
    turn: { lines: ["Earn money.", "Change a year."], accent: [1] },
    reveal: { lines: ["Students", "across Canada."], accent: [1], small: "From Edmonton to Halifax.", logo: true },
    schedule: { lines: ["Your hours.", "No minimum."], accent: [1], small: "Between classes, evenings, weekends." },
    request: { lines: ["One tap.", "Booked."], accent: [1], small: "Requests land right on your phone." },
    classroom: { lines: ["Your virtual", "classroom."], accent: [1], small: "Video and whiteboard built in. Nothing to install." },
    earnings: { lines: ["$22 to $39", "an hour."], accent: [0], small: "Four tiers. Your rate grows with experience." },
    payout: { lines: ["Paid after", "every session."], accent: [1] },
    support: { lines: ["Never on", "your own."], accent: [1], small: "Free training, and a team behind you from day one." },
    you: "You", student: "A student", paidToTeach: "Paid to teach", week: "This week", days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], noMinimum: "No minimum hours",
    newRequest: "New request", subject: "Math 30-1", when: "Tonight · 7:00 PM · 1 h", studentGrade: "Student · Grade 12", youEarn: "You earn", amount: "$34.00", accept: "Accept", booked: "Booked",
    nothing: "Nothing to install", board: "Whiteboard", tier: "Tier", perHour: "/ hour", money: (v) => `$${v}`, grows: "Grows with experience",
    sessionDone: "Session complete", payoutSent: "Payout sent", freeTraining: "Free training", supportTeam: "Support team", tagline: ["Teach what", "you know."], button: "Become a tutor",
  },
  fr: {
    w: { money: "argent", year: "année", classes: "cours", evenings: "soir", weekends: "fin", minimum: "minimum", tap: "toucher", booked: "réservé", whiteboard: "tableau", install: "installer", twenty: "vingt", thirty: "trente", experience: "expérience", paid: "payé", training: "formation", team: "équipe" },
    hook: { lines: ["Tu as appris", "le plus difficile."], accent: [1] },
    turn: { lines: ["Gagne un revenu.", "Change une année."], accent: [1], size: 74 },
    reveal: { lines: ["Des élèves", "partout au Canada."], accent: [1], size: 74, small: "D’Edmonton à Halifax.", logo: true },
    schedule: { lines: ["Tes horaires.", "Aucun minimum."], accent: [1], small: "Entre deux cours, le soir, la fin de semaine." },
    request: { lines: ["Un toucher.", "Réservé."], accent: [1], small: "Les demandes arrivent sur ton téléphone." },
    classroom: { lines: ["Ta classe", "virtuelle."], accent: [1], small: "Vidéo et tableau blanc intégrés. Rien à installer." },
    earnings: { lines: [`22${NB}$ à 39${NB}$`, "de l’heure."], accent: [0], small: "Quatre paliers. Ton tarif augmente avec l’expérience." },
    payout: { lines: ["Payé après", "chaque séance."], accent: [1] },
    support: { lines: ["Jamais", "seul."], accent: [1], small: "Formation gratuite, et une équipe derrière toi dès le premier jour." },
    you: "Toi", student: "Un élève", paidToTeach: "Payé pour enseigner", week: "Cette semaine", days: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"], noMinimum: "Aucun minimum d’heures",
    newRequest: "Nouvelle demande", subject: "Maths 30-1", when: "Ce soir · 19 h · 1 h", studentGrade: "Élève · 12e année", youEarn: "Tu gagnes", amount: `34,00${NB}$`, accept: "Accepter", booked: "Réservé",
    nothing: "Rien à installer", board: "Tableau blanc", tier: "Palier", perHour: "/ heure", money: (v) => `${v}${NB}$`, grows: "Augmente avec l’expérience",
    sessionDone: "Séance terminée", payoutSent: "Versement envoyé", freeTraining: "Formation gratuite", supportTeam: "Équipe de soutien", tagline: ["Enseigne ce", "que tu sais."], button: "Devenir tuteur",
  },
};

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

export function tutorStations(locale: AdLocale): Station[] {
  const S = TXT[locale];
  const W = S.w;
  return [

  {
    id: "hook",
    at: [0, 0],
    path: WAVE,
    draw: (c) => [[c.vo - 10, 0], [c.voEnd + 6, 1]],
    text: S.hook,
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
    draw: (c) => [[16, 0], [c.w(W.money), 0.36], [c.w(W.year) + 6, 1]],
    text: S.turn,
    cues: (c) => [{ at: c.w(W.money), sfx: "pop", volume: 0.25 }, { at: c.w(W.year) + 4, sfx: "pop", volume: 0.28 }],
    Overlay: ({ f, t, draw, c }) => (
      <ConnectOverlay f={f} t={t} draw={draw} a={{ icon: User, label: S.you }} b={{ icon: Backpack, label: S.student }} mid={{ text: S.paidToTeach, at: c.w(W.money) + 2 }} />
    ),
  },
  {
    id: "reveal",
    at: [2 * X, 120],
    path: MAP,
    draw: (c) => [[16, 0], [c.voEnd, 1]],
    text: S.reveal,
    cues: (c) => [{ at: 16, sfx: "draw", volume: 0.22 }, { at: c.vo - 2, sfx: "shimmer", volume: 0.26 }],
    Overlay: ({ f, t, draw }) => <CityLayer draw={draw} t={t} f={f} />,
  },
  {
    id: "schedule",
    at: [3 * X, -160],
    path: cardPath(660, 440, 30),
    drawFrames: 44,
    text: S.schedule,
    cues: (c) => [{ at: 16, sfx: "draw", volume: 0.2 }, ...[W.classes, W.evenings, W.weekends].map((w) => ({ at: c.w(w), sfx: "pop", volume: 0.22 })), { at: c.w(W.minimum), sfx: "pop", volume: 0.28 }],
    Overlay: ({ f, t, draw, c }) => {
      const p = interpolate(draw, [0.6, 0.95], [0, 1], clamp);
      const days = S.days;
      const lit = (col: number, row: number) => {
        if ((col === 1 || col === 3) && row === 1) return c.w(W.classes);
        if (col < 5 && row === 3) return c.w(W.evenings) + col * 2;
        if (col >= 5 && row < 3) return c.w(W.weekends) + row * 2;
        return null;
      };
      return (
        <>
          <Surface w={660} h={440} t={t} p={p}>
            <div style={{ padding: "30px 36px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: HEAD, fontWeight: 800, fontSize: 30, color: t.ink, marginBottom: 20 }}>
                <Clock size={30} color={t.line} strokeWidth={2.2} /> {S.week}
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
          <At x={0} y={300}><Pill text={S.noMinimum} icon={Check} t={t} p={pop(f, c.w(W.minimum) - 2)} /></At>
        </>
      );
    },
  },
  {
    id: "request",
    at: [4 * X, 180],
    path: cardPath(340, 640, 56, 300, 300),
    drawFrames: 40,
    text: S.request,
    cues: (c) => [{ at: 16, sfx: "draw", volume: 0.2 }, { at: c.vo + 4, sfx: "notify", volume: 0.4 }, { at: c.w(W.tap), sfx: "click", volume: 0.5 }, { at: c.w(W.booked), sfx: "success", volume: 0.32 }],
    Overlay: ({ f, t, draw, c }) => {
      const p = interpolate(draw, [0.6, 0.95], [0, 1], clamp);
      const n = pop(f, c.vo + 2, 20);
      const tap = c.w(W.tap);
      const booked = rise(f, c.w(W.booked) - 4, 10);
      const press = 1 - 0.07 * Math.sin(Math.PI * interpolate(f, [tap - 3, tap + 5], [0, 1], clamp));
      return (
        <Surface w={340} h={640} r={56} t={t} p={p}>
          <div style={{ position: "absolute", left: 125, top: 18, width: 90, height: 26, borderRadius: 20, background: "rgba(0,0,0,0.6)" }} />
          <div style={{ position: "absolute", left: 18, right: 18, top: 70, padding: "20px 22px", borderRadius: 26, background: "rgba(255,255,255,0.96)", fontFamily: BODY,
            opacity: n, transform: `translateY(${(1 - n) * -60}px)` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 17, fontWeight: 700, color: "#64748B", letterSpacing: "0.04em", textTransform: "uppercase" }}>
              <div style={{ width: 22, height: 22, borderRadius: 7, background: "linear-gradient(140deg, #2E6BFF, #2EE6B0)" }} /> {S.newRequest}
            </div>
            <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 30, color: "#0B1626", marginTop: 10 }}>{S.subject}</div>
            <div style={{ fontSize: 21, fontWeight: 600, color: "#475569", marginTop: 4 }}>{S.when}</div>
          </div>
          <div style={{ position: "absolute", left: 30, right: 30, top: 270, display: "flex", flexDirection: "column", gap: 16, opacity: rise(f, c.vo + 8, 16) }}>
            <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 18, color: t.mute, letterSpacing: "0.08em", textTransform: "uppercase" }}>{S.studentGrade}</div>
            {[0.9, 0.7, 0.8].map((w, i) => <div key={i} style={{ height: 14, width: `${w * 100}%`, borderRadius: 9, background: "rgba(255,255,255,0.09)" }} />)}
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: BODY, fontWeight: 600, fontSize: 22, color: t.ink, marginTop: 8 }}>
              <span>{S.youEarn}</span><span style={{ color: t.accent }}>{S.amount}</span>
            </div>
          </div>
          <div style={{ position: "absolute", left: 30, right: 30, bottom: 50, height: 84, borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center", gap: 12,
            background: booked > 0 ? `linear-gradient(95deg, #0FB98C, #2EE6B0)` : "linear-gradient(95deg, #2E6BFF, #6B9BFF)", transform: `scale(${press})`,
            fontFamily: HEAD, fontWeight: 800, fontSize: 32, color: "#fff", opacity: rise(f, c.vo + 12, 14), boxShadow: `0 20px 50px -14px ${booked > 0 ? "#0FB98C" : "#2E6BFF"}` }}>
            {booked > 0 ? <><Check size={34} strokeWidth={3} /> {S.booked}</> : S.accept}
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
    text: S.classroom,
    cues: (c) => [{ at: 16, sfx: "draw", volume: 0.2 }, { at: c.w(W.whiteboard), sfx: "scribble", volume: 0.14 }, { at: c.w(W.install), sfx: "pop", volume: 0.26 }],
    Overlay: ({ f, t, draw, c }) => <ClassroomOverlay f={f} t={t} draw={draw} writeAt={c.w(W.whiteboard)} formula="F = ma" chipAt={c.w(W.install) - 2} chip={S.nothing} board={S.board} />,
  },
  {
    id: "earnings",
    at: [6 * X, 160],
    path: STAIRS,
    draw: (c) => [[16, 0], [c.w(W.thirty) + 14, 1]],
    text: S.earnings,
    cues: (c) => [{ at: c.w(W.twenty), sfx: "tick", volume: 0.3 }, { at: c.w(W.experience), sfx: "pop", volume: 0.26 }],
    Overlay: ({ f, t, draw, c }) => {
      const v = Math.round(interpolate(f, [c.w(W.twenty), c.w(W.thirty) + 14], [22, 39], clamp));
      const treads: [number, number][] = [[-270, 120], [-90, 20], [90, -80], [325, -180]];
      return (
        <>
          {treads.map(([x, y], i) => {
            const s = interpolate(draw, [0.2 + i * 0.22, 0.3 + i * 0.22], [0, 1], clamp);
            return <At key={i} x={x} y={y - 40}><div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 24, color: i === 3 ? t.accent : t.mute, opacity: s, whiteSpace: "nowrap" }}>{S.tier} {i + 1}</div></At>;
          })}
          <At x={-230} y={-230}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10, opacity: rise(f, c.w(W.twenty) - 4, 12), whiteSpace: "nowrap" }}>
              <span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 150, color: t.ink, letterSpacing: "-0.04em", fontVariantNumeric: "tabular-nums" }}>{S.money(v)}</span>
              <span style={{ fontFamily: BODY, fontWeight: 600, fontSize: 40, color: t.mute }}>{S.perHour}</span>
            </div>
          </At>
          <At x={160} y={250}><Pill text={S.grows} icon={GraduationCap} t={t} p={pop(f, c.w(W.experience) - 2)} /></At>
        </>
      );
    },
  },
  {
    id: "payout",
    at: [7 * X, -160],
    path: cardPath(600, 340, 30),
    drawFrames: 40,
    text: S.payout,
    cues: (c) => [{ at: 16, sfx: "draw", volume: 0.2 }, { at: c.w(W.paid) + 4, sfx: "success", volume: 0.34 }],
    Overlay: ({ f, t, draw, c }) => {
      const p = interpolate(draw, [0.6, 0.95], [0, 1], clamp);
      const paid = rise(f, c.w(W.paid) + 2, 18);
      return (
        <Surface w={600} h={340} t={t} p={p}>
          <div style={{ padding: "40px 46px", fontFamily: BODY }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <CheckDisc p={rise(f, 30, 16)} t={t} />
              <div style={{ fontSize: 30, fontWeight: 600, color: t.ink }}>{S.sessionDone}</div>
            </div>
            <div style={{ height: 1, background: t.surfaceBorder, margin: "30px 0" }} />
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", opacity: paid, transform: `translateY(${(1 - paid) * 20}px)` }}>
              <div style={{ fontSize: 24, fontWeight: 600, color: t.mute, textTransform: "uppercase", letterSpacing: "0.08em" }}>{S.payoutSent}</div>
              <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 84, color: t.accent, letterSpacing: "-0.03em" }}>{S.amount}</div>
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
    text: S.support,
    cues: (c) => [{ at: 16, sfx: "draw", volume: 0.22 }, { at: c.w(W.training), sfx: "pop", volume: 0.24 }, { at: c.w(W.team), sfx: "pop", volume: 0.26 }],
    Overlay: ({ f, t, c }) => (
      <At x={0} y={270}>
        <div style={{ display: "flex", gap: 20 }}>
          <Pill text={S.freeTraining} icon={BookOpen} t={t} p={pop(f, c.w(W.training) - 2)} />
          <Pill text={S.supportTeam} icon={Users} t={t} p={pop(f, c.w(W.team) - 2)} />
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
    Overlay: ({ f, t, c }) => <FinaleOverlay f={f} t={t} c={c} tagline={S.tagline} button={S.button} url="futuretutor.ca" />,
  },
];
}
