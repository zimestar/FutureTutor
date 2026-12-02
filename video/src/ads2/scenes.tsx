/**
 * ADS2 — scenes of the two 100 % vector films. Tutors: dark, cinematic.
 * Parents: light, reassuring. The three slanted bars of the FutureTutor "F"
 * carry the transitions and turn into the calendar, the tiers and the logo.
 */
import React from "react";
import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import { BookOpen, CalendarCheck, Check, ClipboardCheck, GraduationCap, Lock, MessagesSquare, MonitorUp, PenLine, ShieldCheck, Star, Video } from "lucide-react";
import { BODY, HEAD, Headline, SceneShell, img, lerp, useScene, useSpring, useWord, wordAt } from "../ads/kit";
import type { SceneDef } from "../ads/types";
import { B, DarkStage, FBars, LightStage, Phone, Skeleton } from "./StyleFrames";

const NB = " ";
const GOLD = `linear-gradient(95deg, ${B.sun}, #FF9F43)`;
const BRAND = `linear-gradient(95deg, ${B.blue2}, ${B.green})`;
const BRAND_DARK = `linear-gradient(95deg, ${B.blue}, ${B.green2})`;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Animated F bars: each bar slides in from the right, staggered. */
function FBarsIn({ x, y, scale = 1, at = 0, opacity = 1, glow = true, from = 900 }: { x: number; y: number; scale?: number; at?: number; opacity?: number; glow?: boolean; from?: number }) {
  const p = [useSpring(at, { damping: 15, stiffness: 120 }), useSpring(at + 4, { damping: 15, stiffness: 120 }), useSpring(at + 8, { damping: 15, stiffness: 120 })];
  const bar = (i: number, w: number, h: number, top: number, left: number, bg: string) => (
    <div style={{ position: "absolute", left: (left + (1 - p[i]) * from) * scale, top: top * scale, width: w * scale, height: h * scale, borderRadius: 18 * scale, background: bg, transform: "skewX(-22deg)", opacity: Math.min(1, p[i] * 1.5), boxShadow: glow ? `0 0 ${60 * scale}px ${bg.includes("1D3557") ? "#000" : B.blue}44` : undefined }} />
  );
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity }}>
      {bar(0, 520, 120, 0, 60, `linear-gradient(90deg, ${B.blue}, ${B.blue2})`)}
      {bar(1, 380, 120, 160, 20, `linear-gradient(90deg, ${B.green2}, ${B.green})`)}
      {bar(2, 130, 160, 320, -20, `linear-gradient(180deg, #1D3557, #0E1C30)`)}
    </div>
  );
}

function Lockup({ at, light = false, width = 520, x, y }: { at: number; light?: boolean; width?: number; x: number; y: number }) {
  const p = useSpring(at, { damping: 16 });
  return <Img src={img(light ? "logo-horizontal-light.png" : "logo-horizontal-dark.png")} style={{ position: "absolute", left: x, top: y, width, opacity: p, transform: `scale(${0.9 + p * 0.1})`, filter: p < 0.99 ? `blur(${(1 - p) * 10}px)` : undefined }} />;
}

function Pill({ text, at, x, y, light = false, color = B.blue2, icon: Icon }: { text: string; at: number; x: number; y: number; light?: boolean; color?: string; icon?: typeof Check }) {
  const p = useSpring(at, { damping: 12, stiffness: 170, mass: 0.7 });
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", alignItems: "center", gap: 12, padding: "14px 24px", borderRadius: 999, background: light ? "#fff" : "rgba(255,255,255,0.07)", border: light ? "none" : "1.5px solid rgba(255,255,255,0.14)", boxShadow: light ? "0 20px 50px -20px rgba(15,23,42,0.35)" : "0 20px 50px -20px rgba(0,0,0,0.6)", backdropFilter: light ? undefined : "blur(12px)", fontFamily: BODY, fontWeight: 700, fontSize: 28, color: light ? B.text : "#fff", whiteSpace: "nowrap", opacity: Math.min(1, p * 1.6), transform: `scale(${0.6 + p * 0.4})` }}>
      {Icon ? <Icon size={28} color={color} strokeWidth={2.4} /> : <span style={{ width: 12, height: 12, borderRadius: 12, background: color, boxShadow: `0 0 16px ${color}` }} />}
      {text}
    </div>
  );
}

// ================================ TUTORS (dark) ================================

function THook() {
  const { vo } = useScene();
  const elle = useWord("elle", 0, vo + 40);
  return (
    <SceneShell>
      <DarkStage>
        <FBarsIn x={1130} y={280} scale={1.1} at={0} />
        <div style={{ position: "absolute", left: 140, top: 300 }}>
          <Headline at={vo} size={132} lineHeight={0.98} lines={["Tu maîtrises", `une matière${NB}?`]} />
          <div style={{ marginTop: 44 }}>
            <Headline at={elle} size={96} accent={GOLD} lines={["*Elle a de la valeur.*"]} />
          </div>
        </div>
      </DarkStage>
    </SceneShell>
  );
}

const CITIES: [string, number, number][] = [["Vancouver", 180, 300], ["Calgary", 420, 180], ["Edmonton", 560, 330], ["Toronto", 1380, 250], ["Montréal", 1560, 400], ["Halifax", 1500, 610], ["Winnipeg", 260, 640]];
function TReveal() {
  const frame = useCurrentFrame();
  const { vo } = useScene();
  const canada = useWord("canada", 0, vo + 90);
  const net = useWord("enseigne", 0, vo + 30);
  const lockOut = interpolate(frame, [net - 6, net + 10], [1, 0], clamp);
  const cx = 960;
  const cy = 560;
  return (
    <SceneShell>
      <DarkStage>
        <div style={{ opacity: lockOut, transform: `scale(${1 + (1 - lockOut) * 0.2})`, position: "absolute", inset: 0 }}>
          <Lockup at={4} x={600} y={440} width={720} />
        </div>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          {CITIES.map(([name, x, y], i) => {
            const t = interpolate(frame, [net + i * 4, net + i * 4 + 22], [0, 1], { ...clamp, easing: (v) => 1 - Math.pow(1 - v, 3) });
            const mx = (x + cx) / 2;
            const my = Math.min(y, cy) - 160;
            const d = `M ${cx} ${cy} Q ${mx} ${my} ${x + 90} ${y + 30}`;
            return <path key={name} d={d} fill="none" stroke={i % 2 ? B.green : B.blue2} strokeWidth={3} strokeOpacity={0.8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - t} style={{ filter: `drop-shadow(0 0 8px ${B.blue2})` }} />;
          })}
        </svg>
        {frame >= net ? (
          <div style={{ position: "absolute", left: cx - 60, top: cy - 60, width: 120, height: 120, borderRadius: 120, background: `radial-gradient(circle, ${B.blue2}, ${B.blue}00 70%)`, transform: `scale(${1 + Math.sin(frame / 6) * 0.08})` }} />
        ) : null}
        {CITIES.map(([name, x, y], i) => <Pill key={name} text={name} at={net + i * 4 + 16} x={x} y={y} color={i % 2 ? B.green : B.blue2} />)}
        <div style={{ position: "absolute", left: 0, right: 0, top: 820, display: "flex", justifyContent: "center" }}>
          <Headline at={canada - 12} size={84} align="center" lines={["Enseigne partout au *Canada.*"]} accent={BRAND} />
        </div>
      </DarkStage>
    </SceneShell>
  );
}

function TSchedule() {
  const frame = useCurrentFrame();
  const { vo } = useScene();
  const rythme = useWord("ton", 0, vo + 25);
  const min = useWord("aucun", 0, vo + 60);
  const DAYS = ["L", "M", "M", "J", "V", "S", "D"];
  return (
    <SceneShell>
      <DarkStage>
        <div style={{ position: "absolute", left: 140, top: 330 }}>
          <Headline at={vo} size={104} lines={["Tes horaires.", "Ton *rythme.*"]} accent={BRAND} />
        </div>
        <div style={{ position: "absolute", left: 1000, top: 220, display: "flex", gap: 22 }}>
          {DAYS.map((d, i) => {
            const p = useSpring(4 + i * 3, { damping: 15, stiffness: 120 });
            return (
              <div key={i} style={{ width: 96, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
                <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 26, color: "#94A3B8", opacity: p }}>{d}</div>
                <div style={{ position: "relative", width: 96, height: 600 * p, borderRadius: 22, background: "rgba(255,255,255,0.05)", border: "1.5px solid rgba(255,255,255,0.08)", overflow: "hidden" }}>
                  {[0, 1, 2, 3, 4].map((slot) => {
                    const on = (i * 3 + slot * 5) % 7 < 4;
                    const s = useSpring(rythme + (i * 5 + slot) * 1.2, { damping: 14, stiffness: 160 });
                    return on ? <div key={slot} style={{ position: "absolute", left: 10, right: 10, top: 18 + slot * 116, height: 92, borderRadius: 16, background: slot % 2 ? `linear-gradient(180deg, ${B.green}, ${B.green2})` : `linear-gradient(180deg, ${B.blue2}, ${B.blue})`, opacity: s, transform: `scale(${0.7 + s * 0.3})`, boxShadow: `0 0 30px ${slot % 2 ? B.green : B.blue}55` }} /> : null;
                  })}
                </div>
              </div>
            );
          })}
        </div>
        <Pill text="Aucun minimum d'heures" at={min} x={140} y={620} icon={CalendarCheck} color={B.green} />
        <div style={{ opacity: interpolate(frame, [0, 1], [1, 1]) }} />
      </DarkStage>
    </SceneShell>
  );
}

function TRequest() {
  const frame = useCurrentFrame();
  const { vo } = useScene();
  const arrive = useWord("arrivent", 0, vo + 10);
  const touch = useWord("toucher", 0, vo + 70);
  const booked = touch + 14;
  const phone = useSpring(0, { damping: 17, stiffness: 90 });
  const notif = useSpring(arrive, { damping: 14, stiffness: 150 });
  const pressed = interpolate(frame, [touch - 2, touch + 2, touch + 8], [1, 0.92, 1], clamp);
  const done = interpolate(frame, [booked, booked + 8], [0, 1], clamp);
  const ripple = interpolate(frame, [touch, touch + 18], [0, 1], clamp);
  return (
    <SceneShell>
      <DarkStage>
        <FBarsIn x={-160} y={640} scale={0.9} at={0} opacity={0.35} glow={false} from={-600} />
        <div style={{ position: "absolute", left: 140, top: 300 }}>
          {frame < touch - 8 ? (
            <Headline at={vo} size={96} lines={["Les demandes", "arrivent sur", "ton *téléphone.*"]} accent={BRAND} />
          ) : (
            <Headline at={touch - 8} size={104} lines={["Un toucher,", "*c'est réservé.*"]} accent={BRAND} />
          )}
        </div>
        <div style={{ position: "absolute", left: 1180, top: 110, transform: `translateY(${(1 - phone) * 500}px)`, opacity: phone }}>
          <div style={{ position: "relative" }}>
            <Phone x={0} y={0}>
              <Skeleton y={430} w={300} /><Skeleton y={470} w={220} /><Skeleton y={560} w={320} /><Skeleton y={600} w={180} />
            </Phone>
          </div>
        </div>
        <div style={{ position: "absolute", left: 980, top: 230, width: 760, padding: "26px 30px", borderRadius: 34, background: "rgba(255,255,255,0.96)", boxShadow: "0 40px 90px -20px rgba(0,0,0,0.7)", display: "flex", gap: 22, alignItems: "center", fontFamily: BODY, opacity: notif, transform: `translateY(${(1 - notif) * -200}px) scale(${0.85 + notif * 0.15})` }}>
          <div style={{ width: 76, height: 76, borderRadius: 22, background: B.navy, display: "grid", placeItems: "center" }}>
            <div style={{ position: "relative", width: 60, height: 52 }}><FBars x={4} y={2} scale={0.1} glow={false} /></div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: B.mute, letterSpacing: 1 }}>FUTURETUTOR · maintenant</div>
            <div style={{ fontSize: 34, fontWeight: 700, color: B.text, marginTop: 4, whiteSpace: "nowrap" }}>Physique 30 · demain 19 h</div>
            <div style={{ fontSize: 26, fontWeight: 500, color: "#334155", marginTop: 2 }}>Nouvelle demande · en ligne</div>
          </div>
          <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 48, color: B.green2 }}>34{NB}$</div>
        </div>
        <div style={{ position: "absolute", left: 1180, top: 650, width: 420, display: "flex", justifyContent: "center", opacity: notif }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "30px 80px", borderRadius: 999, background: done > 0 ? `linear-gradient(95deg, ${B.green2}, ${B.green})` : `linear-gradient(95deg, ${B.blue}, ${B.blue2})`, fontFamily: HEAD, fontWeight: 800, fontSize: 44, color: "#fff", transform: `scale(${pressed})`, boxShadow: `0 0 0 ${14 + Math.sin(frame / 5) * 4}px ${(done > 0 ? B.green : B.blue)}33, 0 30px 70px -10px ${done > 0 ? B.green2 : B.blue}` }}>
            {done > 0 ? <><Check size={44} strokeWidth={3.4} /> Réservé</> : "Accepter"}
          </div>
        </div>
        {frame >= touch - 10 ? (
          <div style={{ position: "absolute", left: 1470, top: 735, width: 70, height: 70, borderRadius: 70, background: "rgba(255,255,255,0.9)", opacity: interpolate(frame, [touch - 10, touch - 4, touch + 14, touch + 22], [0, 1, 1, 0], clamp), boxShadow: `0 0 0 ${18 + ripple * 40}px rgba(255,255,255,${0.22 * (1 - ripple)})` }} />
        ) : null}
      </DarkStage>
    </SceneShell>
  );
}

function TEarnings() {
  const frame = useCurrentFrame();
  const { vo } = useScene();
  const from = useWord("22", 0, vo + 4);
  const to = useWord("39", 0, vo + 22);
  const grow = useWord("monte", 0, vo + 70);
  const value = Math.round(lerp(frame, to - 3, to + 18, 22, 39));
  const pFrom = useSpring(from - 4, { damping: 13 });
  const TIERS = [["Nouveau", 150, B.blue2], ["Vérifié", 220, "#3FB6FF"], ["Senior", 300, B.green], ["Élite", 390, B.sun]] as const;
  return (
    <SceneShell>
      <DarkStage>
        <div style={{ position: "absolute", left: 140, top: 230, fontFamily: HEAD, fontWeight: 800, color: "#fff", opacity: pFrom, transform: `translateY(${(1 - pFrom) * 40}px)` }}>
          <div style={{ fontSize: 210, letterSpacing: -7, lineHeight: 1 }}>
            22{NB}$ <span style={{ fontSize: 110, color: "#64748B" }}>→</span> <span style={{ ...{ backgroundImage: GOLD, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }, opacity: frame >= to - 4 ? 1 : 0.15 }}>{value}{NB}$</span>
          </div>
          <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 40, color: "#CBD5E1", marginTop: 10 }}>de l'heure, selon le niveau</div>
        </div>
        <div style={{ position: "absolute", left: 1060, bottom: 150, display: "flex", alignItems: "flex-end", gap: 34 }}>
          {TIERS.map(([name, h, c], i) => {
            const p = useSpring(grow - 10 + i * 6, { damping: 14, stiffness: 110 });
            return (
              <div key={name} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                <div style={{ width: 120, height: h * p, borderRadius: 18, background: `linear-gradient(180deg, ${c}, ${c}22)`, transform: "skewX(-12deg)", boxShadow: i === 3 ? `0 0 70px ${B.sun}88` : "none" }} />
                <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 26, color: i === 3 ? B.sun : "#E2E8F0", opacity: p }}>{name}</div>
              </div>
            );
          })}
        </div>
        <div style={{ position: "absolute", left: 140, top: 640 }}>
          <Headline at={grow - 4} size={64} lines={["Et ça monte avec", "ton *expérience.*"]} accent={GOLD} />
        </div>
      </DarkStage>
    </SceneShell>
  );
}

function TPayout() {
  const frame = useCurrentFrame();
  const { vo } = useScene();
  const auto = useWord("automatiquement", 0, vo + 12);
  const flip = interpolate(frame, [auto + 4, auto + 20], [0, 180], { ...clamp, easing: (v) => 1 - Math.pow(1 - v, 3) });
  const card = useSpring(0, { damping: 17 });
  const amount = lerp(frame, auto + 18, auto + 40, 0, 34);
  const steps = ["Séance terminée", "Compte rendu", "Versement"];
  return (
    <SceneShell>
      <DarkStage>
        <div style={{ position: "absolute", left: 140, top: 330 }}>
          <Headline at={vo} size={110} lines={["Payé", "*automatiquement.*"]} accent={BRAND} />
        </div>
        <div style={{ position: "absolute", left: 1120, top: 250, width: 600, height: 380, perspective: 1800, opacity: card, transform: `translateY(${(1 - card) * 120}px)` }}>
          <div style={{ position: "relative", width: "100%", height: "100%", transformStyle: "preserve-3d", transform: `rotateY(${flip}deg)` }}>
            <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", borderRadius: 40, background: `linear-gradient(135deg, #1B2E4D, #0E1A2E)`, border: "1.5px solid rgba(255,255,255,0.12)", padding: 44, fontFamily: BODY }}>
              <div style={{ fontSize: 26, fontWeight: 700, color: "#94A3B8", letterSpacing: 2 }}>SÉANCE · PHYSIQUE 30</div>
              <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 54, color: "#fff", marginTop: 18 }}>Terminée</div>
              <div style={{ position: "absolute", right: 40, bottom: 40 }}><FBars x={-200} y={-80} scale={0.3} glow={false} /></div>
            </div>
            <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", transform: "rotateY(180deg)", borderRadius: 40, background: `linear-gradient(135deg, ${B.green2}, ${B.green})`, padding: 44, fontFamily: BODY, color: "#fff", boxShadow: `0 40px 120px -20px ${B.green}88` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, fontWeight: 800, letterSpacing: 1 }}><Check size={36} strokeWidth={3.4} /> VERSEMENT ENVOYÉ</div>
              <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 150, letterSpacing: -5, marginTop: 20 }}>{amount.toFixed(2).replace(".", ",")}{NB}$</div>
              <div style={{ fontSize: 26, fontWeight: 600, opacity: 0.9 }}>vers ton compte bancaire</div>
            </div>
          </div>
        </div>
        <div style={{ position: "absolute", left: 1120, top: 700, display: "flex", gap: 14, alignItems: "center" }}>
          {steps.map((s, i) => {
            const p = useSpring(auto - 6 + i * 8, { damping: 15 });
            return (
              <React.Fragment key={s}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 20px", borderRadius: 999, background: "rgba(255,255,255,0.07)", fontFamily: BODY, fontWeight: 700, fontSize: 22, color: "#E2E8F0", opacity: p, transform: `translateY(${(1 - p) * 20}px)` }}>
                  <span style={{ width: 26, height: 26, borderRadius: 26, background: B.green2, display: "grid", placeItems: "center" }}><Check size={16} color="#fff" strokeWidth={3.6} /></span>{s}
                </div>
                {i < 2 ? <div style={{ width: 26, height: 2, background: "rgba(255,255,255,0.25)", opacity: p }} /> : null}
              </React.Fragment>
            );
          })}
        </div>
      </DarkStage>
    </SceneShell>
  );
}

function TCta() {
  const frame = useCurrentFrame();
  const { vo } = useScene();
  const line = useWord("enseigne", 0, vo + 30);
  const btn = useSpring(line + 10, { damping: 12, stiffness: 150 });
  return (
    <DarkStage>
      <AbsoluteFill style={{ background: `radial-gradient(45% 55% at 50% 40%, ${B.blue}44, transparent 70%)` }} />
      <Lockup at={6} x={600} y={330} width={720} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center" }}>
        <Headline at={line} size={80} align="center" lines={["Enseigne ce que *tu aimes.*"]} accent={BRAND} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, display: "flex", flexDirection: "column", alignItems: "center", gap: 20, opacity: btn, transform: `scale(${0.8 + btn * 0.2})` }}>
        <div style={{ padding: "24px 56px", borderRadius: 999, background: `linear-gradient(95deg, ${B.blue}, ${B.blue2})`, fontFamily: HEAD, fontWeight: 800, fontSize: 40, color: "#fff", boxShadow: `0 24px 60px -12px ${B.blue}, 0 0 0 ${10 + Math.sin(frame / 8) * 4}px ${B.blue}26` }}>Devenir tuteur</div>
        <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 44, color: "#CBD5E1" }}>futuretutor.ca</div>
      </div>
    </DarkStage>
  );
}

// ================================ PARENTS (light) ================================

const SYMBOLS = ["÷", "×", "x²", "½", "=", "?", "√", "π", "%", "¾", "+", "?"];
function PHook() {
  const frame = useCurrentFrame();
  const { vo } = useScene();
  return (
    <SceneShell>
      <LightStage>
        {SYMBOLS.map((s, i) => {
          const angle = i * 2.4 + frame / (30 + i * 3);
          const r = 260 + (i % 4) * 70;
          const x = 1340 + Math.cos(angle) * r;
          const y = 520 + Math.sin(angle * 1.3) * (r * 0.7);
          const p = useSpring(i * 2, { damping: 12 });
          return <div key={i} style={{ position: "absolute", left: x, top: y, fontFamily: HEAD, fontWeight: 800, fontSize: 70 + (i % 3) * 30, color: i % 3 === 0 ? B.coral : i % 3 === 1 ? B.blue : "#94A3B8", opacity: p * 0.85, transform: `rotate(${Math.sin(frame / 12 + i) * 25}deg) scale(${p})` }}>{s}</div>;
        })}
        <div style={{ position: "absolute", left: 140, top: 340 }}>
          <Headline at={vo} size={124} color={B.text} lineHeight={0.98} lines={["Les devoirs,", `c'est la *bataille*${NB}?`]} accent={`linear-gradient(95deg, ${B.coral}, #FF4D6D)`} />
        </div>
      </LightStage>
    </SceneShell>
  );
}

function PReveal() {
  const frame = useCurrentFrame();
  const { vo } = useScene();
  const person = useWord("bonne", 0, vo + 20);
  const calm = interpolate(frame, [0, 26], [1, 0], clamp);
  return (
    <SceneShell>
      <LightStage>
        {SYMBOLS.slice(0, 8).map((s, i) => {
          const x = interpolate(calm, [0, 1], [180 + i * 70, 1340 + Math.cos(i * 2.4) * 300]);
          const y = interpolate(calm, [0, 1], [880, 520 + Math.sin(i * 3.1) * 200]);
          return <div key={i} style={{ position: "absolute", left: x, top: y, fontFamily: HEAD, fontWeight: 800, fontSize: 40, color: "#CBD5E1", opacity: 0.2 + calm * 0.6 }}>{s}</div>;
        })}
        <FBarsIn x={1240} y={300} scale={0.85} at={8} glow={false} />
        <Lockup at={14} light x={140} y={240} width={420} />
        <div style={{ position: "absolute", left: 140, top: 400 }}>
          <Headline at={person - 4} size={100} color={B.text} lines={["La *bonne personne*", "pour votre enfant."]} accent={BRAND_DARK} />
        </div>
      </LightStage>
    </SceneShell>
  );
}

function PTrust() {
  const { vo } = useScene();
  const words = ["diplômes", "formation", "examen", "entrevue"].map((w, i) => useWord(w, 0, vo + 30 + i * 14));
  const card = useSpring(0, { damping: 16 });
  const badges: [typeof Check, string, string][] = [[GraduationCap, "Diplômes", B.blue], [BookOpen, "Formation", B.green2], [ClipboardCheck, "Examen", "#E9A400"], [MessagesSquare, "Entrevue", B.coral]];
  const approved = useSpring(words[3] + 10, { damping: 12 });
  return (
    <SceneShell>
      <LightStage>
        <div style={{ position: "absolute", left: 140, top: 340 }}>
          <Headline at={vo} size={108} color={B.text} lines={["Des tuteurs", "*vérifiés.*"]} accent={BRAND_DARK} />
        </div>
        <div style={{ position: "absolute", left: 1040, top: 240, width: 700, padding: 40, borderRadius: 44, background: "#fff", boxShadow: "0 60px 120px -40px rgba(15,23,42,0.35), 0 0 0 1px #E8EDF5", fontFamily: BODY, opacity: card, transform: `translateY(${(1 - card) * 120}px) scale(${0.94 + card * 0.06})` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
            <div style={{ width: 120, height: 120, borderRadius: 120, background: `linear-gradient(135deg, ${B.blue2}, ${B.green})`, display: "grid", placeItems: "center", fontFamily: HEAD, fontWeight: 800, fontSize: 48, color: "#fff" }}>KB</div>
            <div>
              <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 44, color: B.text }}>Karim</div>
              <div style={{ fontSize: 26, fontWeight: 600, color: B.mute }}>Maths · Physique</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6, fontSize: 26, fontWeight: 700, color: B.text }}><Star size={26} fill="#F5A524" color="#F5A524" /> 4,9</div>
            </div>
            <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10, padding: "12px 20px", borderRadius: 999, background: "#E7FBF4", color: B.green2, fontWeight: 800, fontSize: 22, opacity: approved, transform: `scale(${0.6 + approved * 0.4})` }}>
              <ShieldCheck size={28} strokeWidth={2.6} /> Approuvé
            </div>
          </div>
          <div style={{ height: 1, background: B.line, margin: "34px 0 22px" }} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            {badges.map(([Icon, label, color], i) => {
              const p = useSpring(words[i], { damping: 11, stiffness: 180 });
              return (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 16, padding: "18px 20px", borderRadius: 24, background: `${color}${p > 0.05 ? "1A" : "0A"}` }}>
                  <Icon size={32} color={color} strokeWidth={2.4} />
                  <div style={{ flex: 1, fontWeight: 700, fontSize: 28, color: B.text }}>{label}</div>
                  <div style={{ width: 40, height: 40, borderRadius: 40, background: p > 0.05 ? B.green2 : "#E2E8F0", display: "grid", placeItems: "center", transform: `scale(${0.7 + Math.min(1.15, p) * 0.3})` }}>{p > 0.05 ? <Check size={26} color="#fff" strokeWidth={3.4} /> : null}</div>
                </div>
              );
            })}
          </div>
        </div>
      </LightStage>
    </SceneShell>
  );
}

function PPrice() {
  const { vo } = useScene();
  const sub = useWord("abonnement", 0, vo + 50);
  const tag = useSpring(vo + 6, { damping: 11, stiffness: 120 });
  return (
    <SceneShell>
      <LightStage>
        <div style={{ position: "absolute", left: 140, top: 340 }}>
          <Headline at={vo} size={104} color={B.text} lines={["Le prix,", "*avant de payer.*"]} accent={BRAND_DARK} />
        </div>
        <div style={{ position: "absolute", left: 1080, top: 230, width: 560, padding: "44px 52px", borderRadius: 44, background: "#fff", boxShadow: "0 60px 120px -40px rgba(15,23,42,0.4), 0 0 0 1px #E8EDF5", fontFamily: HEAD, opacity: tag, transform: `rotate(${(1 - tag) * -10 - 3}deg) scale(${0.7 + tag * 0.3})` }}>
          <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 30, color: B.mute }}>Séance de tutorat · dès</div>
          <div style={{ fontWeight: 800, fontSize: 190, letterSpacing: -7, lineHeight: 1.05, backgroundImage: BRAND_DARK, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>32{NB}$</div>
          <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 30, color: "#475569" }}>de l'heure, selon le niveau</div>
        </div>
        <Pill light text="Sans abonnement" at={sub} x={1080} y={720} icon={Check} color={B.green2} />
        <Pill light text="Paiement sécurisé" at={sub + 8} x={1430} y={720} icon={Lock} color={B.blue} />
      </LightStage>
    </SceneShell>
  );
}

function PClassroom() {
  const frame = useCurrentFrame();
  const { vo } = useScene();
  const board = useWord("tableau", 0, vo + 30);
  const install = useWord("installer", 0, vo + 70);
  const win = useSpring(0, { damping: 17 });
  const write = interpolate(frame, [board, board + 40], [0, 1], clamp);
  return (
    <SceneShell>
      <LightStage>
        <div style={{ position: "absolute", left: 140, top: 340 }}>
          <Headline at={vo} size={100} color={B.text} lines={["En ligne,", "*rien à installer.*"]} accent={BRAND_DARK} />
        </div>
        <div style={{ position: "absolute", left: 960, top: 190, width: 820, height: 560, borderRadius: 36, background: "#fff", boxShadow: "0 60px 120px -40px rgba(15,23,42,0.4), 0 0 0 1px #E8EDF5", overflow: "hidden", opacity: win, transform: `translateY(${(1 - win) * 120}px)` }}>
          <div style={{ height: 56, background: "#F1F5FA", display: "flex", alignItems: "center", gap: 10, padding: "0 22px" }}>
            {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <span key={c} style={{ width: 14, height: 14, borderRadius: 14, background: c }} />)}
            <span style={{ marginLeft: 18, fontFamily: BODY, fontWeight: 700, fontSize: 20, color: B.mute }}>Classe virtuelle · Mathématiques</span>
          </div>
          <div style={{ position: "absolute", left: 28, top: 84, width: 520, height: 400, borderRadius: 24, background: "#FBFCFE", border: "2px dashed #DCE4F0" }}>
            <div style={{ position: "absolute", left: 40, top: 120, fontFamily: HEAD, fontWeight: 800, fontSize: 92, color: B.blue, clipPath: `inset(0 ${100 - write * 100}% 0 0)` }}>½ + ¼ = ¾</div>
            <PenLine size={40} color={B.coral} style={{ position: "absolute", left: 40 + write * 400, top: 130, opacity: write > 0 && write < 1 ? 1 : 0 }} />
          </div>
          {[["L", B.coral, 110], ["K", B.blue, 300]].map(([l, c, top]) => (
            <div key={l as string} style={{ position: "absolute", right: 28, top: top as number, width: 210, height: 170, borderRadius: 22, background: `linear-gradient(135deg, ${c}22, ${c}44)`, display: "grid", placeItems: "center" }}>
              <div style={{ width: 84, height: 84, borderRadius: 84, background: c as string, display: "grid", placeItems: "center", fontFamily: HEAD, fontWeight: 800, fontSize: 38, color: "#fff" }}>{l}</div>
            </div>
          ))}
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 22, display: "flex", justifyContent: "center", gap: 14 }}>
            {[Video, PenLine, MonitorUp].map((Icon, i) => <div key={i} style={{ width: 56, height: 56, borderRadius: 56, background: "#EEF3FA", display: "grid", placeItems: "center" }}><Icon size={26} color={B.text} /></div>)}
          </div>
        </div>
        <Pill light text="Dans le navigateur" at={install} x={140} y={640} icon={Check} color={B.green2} />
      </LightStage>
    </SceneShell>
  );
}

function PReport() {
  const { vo } = useScene();
  const recv = useWord("compte", 0, vo + 40);
  const rows: [string, string, string][] = [["Notions", "Fractions équivalentes", B.blue], ["Compréhension", "En progrès", B.green2], ["Devoirs", "Exercices 4 à 9", "#E9A400"], ["Prochaine étape", "Dénominateurs communs", B.coral]];
  const card = useSpring(0, { damping: 17 });
  const notif = useSpring(recv + 6, { damping: 14, stiffness: 150 });
  return (
    <SceneShell>
      <LightStage>
        <div style={{ position: "absolute", left: 140, top: 310 }}>
          <Headline at={vo} size={96} color={B.text} lines={["Après chaque", "séance, un", "*compte rendu.*"]} accent={BRAND_DARK} />
        </div>
        <div style={{ position: "absolute", left: 980, top: 170, width: 640, padding: "38px 40px", borderRadius: 40, background: "#fff", boxShadow: "0 60px 120px -40px rgba(15,23,42,0.35), 0 0 0 1px #E8EDF5", fontFamily: BODY, opacity: card, transform: `translateY(${(1 - card) * 100}px)` }}>
          <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 36, color: B.text }}>Compte rendu · Léa</div>
          <div style={{ fontSize: 22, fontWeight: 600, color: B.mute, marginTop: 4 }}>Mathématiques · par Karim</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 28 }}>
            {rows.map(([k, v, c], i) => {
              const p = useSpring(6 + i * 7, { damping: 15, stiffness: 140 });
              return (
                <div key={k} style={{ display: "flex", alignItems: "center", gap: 18, padding: "18px 22px", borderRadius: 22, background: "#F8FAFD", borderLeft: `6px solid ${c}`, opacity: p, transform: `translateX(${(1 - p) * 80}px)` }}>
                  <div style={{ width: 210, fontSize: 21, fontWeight: 700, color: B.mute, textTransform: "uppercase", letterSpacing: 1 }}>{k}</div>
                  <div style={{ fontSize: 27, fontWeight: 700, color: B.text }}>{v}</div>
                </div>
              );
            })}
          </div>
        </div>
        <div style={{ position: "absolute", left: 1200, top: 760, width: 600, padding: "22px 26px", borderRadius: 30, background: B.navy, boxShadow: "0 40px 80px -20px rgba(11,22,38,0.6)", display: "flex", gap: 18, alignItems: "center", fontFamily: BODY, opacity: notif, transform: `translateY(${(1 - notif) * 80}px) scale(${0.9 + notif * 0.1})` }}>
          <div style={{ width: 60, height: 60, borderRadius: 18, background: "#fff", display: "grid", placeItems: "center" }}><div style={{ position: "relative", width: 48, height: 42 }}><FBars x={4} y={0} scale={0.08} glow={false} /></div></div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#94A3B8", letterSpacing: 1 }}>FUTURETUTOR · maintenant</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: "#fff", marginTop: 2 }}>Le compte rendu de Léa est arrivé</div>
          </div>
        </div>
      </LightStage>
    </SceneShell>
  );
}

function PCta() {
  const frame = useCurrentFrame();
  const { vo } = useScene();
  const line = useWord("bonne", 0, vo + 20);
  const btn = useSpring(line + 12, { damping: 12, stiffness: 150 });
  return (
    <LightStage>
      <Lockup light at={6} x={620} y={320} width={680} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 540, display: "flex", justifyContent: "center" }}>
        <Headline at={line} size={84} color={B.text} align="center" lines={["La bonne personne *change tout.*"]} accent={BRAND_DARK} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 690, display: "flex", flexDirection: "column", alignItems: "center", gap: 20, opacity: btn, transform: `scale(${0.8 + btn * 0.2})` }}>
        <div style={{ padding: "24px 56px", borderRadius: 999, background: `linear-gradient(95deg, ${B.blue}, ${B.blue2})`, fontFamily: HEAD, fontWeight: 800, fontSize: 40, color: "#fff", boxShadow: `0 24px 60px -12px ${B.blue}AA, 0 0 0 ${10 + Math.sin(frame / 8) * 4}px ${B.blue}1F` }}>Trouver un tuteur</div>
        <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 44, color: B.text }}>futuretutor.ca</div>
      </div>
    </LightStage>
  );
}

const pop = (at: number, volume = 0.38) => ({ at, sfx: "pop" as const, volume });
export const SCENES_V2: Record<"tutors2" | "parents2", Record<string, SceneDef>> = {
  tutors2: {
    hook: { Visual: THook, watermark: false, quietStart: true, cues: (c) => [{ at: 0, sfx: "impact", volume: 0.5 }, { at: wordAt(c, "elle", 0, c.vo + 40), sfx: "shimmer", volume: 0.4 }] },
    reveal: { Visual: TReveal, watermark: false, cues: (c) => [{ at: 6, sfx: "impact", volume: 0.35 }, ...CITIES.map((_, i) => pop(wordAt(c, "enseigne", 0, c.vo + 30) + i * 4 + 16, 0.25))] },
    schedule: { Visual: TSchedule, watermark: false, cues: (c) => [{ at: wordAt(c, "ton", 0, c.vo + 25), sfx: "tick", volume: 0.3 }, pop(wordAt(c, "aucun", 0, c.vo + 60))] },
    request: {
      Visual: TRequest, watermark: false,
      cues: (c) => { const touch = wordAt(c, "toucher", 0, c.vo + 70); return [{ at: wordAt(c, "arrivent", 0, c.vo + 10), sfx: "notify", volume: 0.55 }, { at: touch, sfx: "click", volume: 0.7 }, { at: touch + 14, sfx: "success", volume: 0.5 }]; },
    },
    earnings: { Visual: TEarnings, watermark: false, cues: (c) => [{ at: wordAt(c, "39", 0, c.vo + 22) - 3, sfx: "tick", volume: 0.35 }, { at: wordAt(c, "monte", 0, c.vo + 70) + 8, sfx: "shimmer", volume: 0.4 }] },
    payout: { Visual: TPayout, watermark: false, cues: (c) => [{ at: wordAt(c, "automatiquement", 0, c.vo + 12) + 4, sfx: "swoosh", volume: 0.35 }, { at: wordAt(c, "automatiquement", 0, c.vo + 12) + 20, sfx: "success", volume: 0.5 }] },
    cta: { Visual: TCta, watermark: false, quietStart: true, cues: (c) => [{ at: -50, sfx: "riser", volume: 0.45 }, { at: 8, sfx: "impact", volume: 0.6 }, pop(wordAt(c, "enseigne", 0, c.vo + 30) + 10, 0.45)] },
  },
  parents2: {
    hook: { Visual: PHook, watermark: false, quietStart: true, cues: () => [{ at: 0, sfx: "swoosh", volume: 0.4 }] },
    reveal: { Visual: PReveal, watermark: false, cues: (c) => [{ at: 12, sfx: "shimmer", volume: 0.4 }, { at: 16, sfx: "impact", volume: 0.3 }] },
    trust: { Visual: PTrust, watermark: false, cues: (c) => ["diplômes", "formation", "examen", "entrevue"].map((w, i) => pop(wordAt(c, w, 0, c.vo + 30 + i * 14), 0.4)) },
    price: { Visual: PPrice, watermark: false, cues: (c) => [{ at: c.vo + 6, sfx: "swoosh", volume: 0.35 }, pop(wordAt(c, "abonnement", 0, c.vo + 50)), pop(wordAt(c, "abonnement", 0, c.vo + 50) + 8)] },
    classroom: { Visual: PClassroom, watermark: false, cues: (c) => [{ at: wordAt(c, "tableau", 0, c.vo + 30), sfx: "tick", volume: 0.25 }, pop(wordAt(c, "installer", 0, c.vo + 70))] },
    report: { Visual: PReport, watermark: false, cues: (c) => [pop(6, 0.3), pop(13, 0.3), pop(20, 0.3), pop(27, 0.3), { at: wordAt(c, "compte", 0, c.vo + 40) + 6, sfx: "notify", volume: 0.5 }] },
    cta: { Visual: PCta, watermark: false, quietStart: true, cues: (c) => [{ at: -50, sfx: "riser", volume: 0.4 }, { at: 8, sfx: "impact", volume: 0.55 }, pop(wordAt(c, "bonne", 0, c.vo + 20) + 12, 0.45)] },
  },
};

/** Signature transition: the three F bars sweep across the frame (18 frames). */
export function BarSweep({ light = false }: { light?: boolean }) {
  const frame = useCurrentFrame();
  const bars = [
    { top: 120, h: 300, color: `linear-gradient(90deg, ${B.blue}, ${B.blue2})`, delay: 0 },
    { top: 420, h: 300, color: `linear-gradient(90deg, ${B.green2}, ${B.green})`, delay: 2 },
    { top: 720, h: 300, color: light ? "linear-gradient(90deg, #DCE6F5, #EEF3FA)" : "linear-gradient(90deg, #1D3557, #0E1C30)", delay: 4 },
  ];
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {bars.map((b, i) => {
        const x = interpolate(frame - b.delay, [0, 14], [-2600, 2200], { ...clamp, easing: (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2) });
        return <div key={i} style={{ position: "absolute", left: x, top: b.top, width: 2400, height: b.h, borderRadius: 60, background: b.color, transform: "skewX(-22deg)" }} />;
      })}
    </AbsoluteFill>
  );
}
