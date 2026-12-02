/**
 * ADS2 — style frames for the 100 % vector promotional films. Each frame of
 * this composition is one key image (frame 0..3); the same building blocks
 * will be animated in the final films.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Check, ClipboardCheck, GraduationCap, BookOpen, MessagesSquare, ShieldCheck, Star } from "lucide-react";
import { BODY, HEAD } from "../ads/kit";

export const B = {
  ink: "#050B14", navy: "#0B1626", navy2: "#11213A", blue: "#2E6BFF", blue2: "#5B8CFF", green: "#19D3A2", green2: "#0FB98C",
  sun: "#FFC94D", coral: "#FF7A59", paper: "#F6F8FC", line: "#E3E9F3", text: "#0B1626", mute: "#64748B",
};
const NB = " ";

/** The three slanted bars of the FutureTutor "F" — the film's graphic motif. */
export function FBars({ x, y, scale = 1, opacity = 1, glow = true }: { x: number; y: number; scale?: number; opacity?: number; glow?: boolean }) {
  const bar = (w: number, h: number, top: number, left: number, bg: string) => (
    <div style={{ position: "absolute", left: left * scale, top: top * scale, width: w * scale, height: h * scale, borderRadius: 18 * scale, background: bg, transform: "skewX(-22deg)", boxShadow: glow ? `0 0 ${60 * scale}px ${bg}55` : undefined }} />
  );
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity }}>
      {bar(520, 120, 0, 60, `linear-gradient(90deg, ${B.blue}, ${B.blue2})`)}
      {bar(380, 120, 160, 20, `linear-gradient(90deg, ${B.green2}, ${B.green})`)}
      {bar(130, 160, 320, -20, `linear-gradient(180deg, #1D3557, #0E1C30)`)}
    </div>
  );
}

export function DarkStage({ children }: { children: React.ReactNode }) {
  return (
    <AbsoluteFill style={{ background: `radial-gradient(90% 80% at 70% 40%, #12284A 0%, ${B.navy} 45%, ${B.ink} 100%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(148,163,184,0.16) 1.3px, transparent 1.6px)", backgroundSize: "36px 36px", maskImage: "radial-gradient(60% 60% at 60% 45%, black, transparent)", WebkitMaskImage: "radial-gradient(60% 60% at 60% 45%, black, transparent)" }} />
      {children}
      <AbsoluteFill style={{ background: "radial-gradient(130% 120% at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)" }} />
    </AbsoluteFill>
  );
}

export function LightStage({ children }: { children: React.ReactNode }) {
  return (
    <AbsoluteFill style={{ background: B.paper, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 900, top: -200, width: 1300, height: 1300, borderRadius: 1300, background: `radial-gradient(closest-side, ${B.blue2}40, transparent)` }} />
      <div style={{ position: "absolute", left: -300, top: 500, width: 1000, height: 1000, borderRadius: 1000, background: `radial-gradient(closest-side, ${B.green}30, transparent)` }} />
      {children}
    </AbsoluteFill>
  );
}

const gradText = (g: string): React.CSSProperties => ({ backgroundImage: g, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" });

// 1 — Tutors · hook ---------------------------------------------------------------------
function TutorHook() {
  return (
    <DarkStage>
      <FBars x={1130} y={280} scale={1.1} />
      <div style={{ position: "absolute", left: 140, top: 300, fontFamily: HEAD, fontWeight: 800, color: "#fff", letterSpacing: -3.5, lineHeight: 0.98 }}>
        <div style={{ fontSize: 132 }}>Tu maîtrises</div>
        <div style={{ fontSize: 132 }}>une matière{NB}?</div>
        <div style={{ fontSize: 96, marginTop: 44, ...gradText(`linear-gradient(95deg, ${B.sun}, #FF9F43)`) }}>Elle a de la valeur.</div>
      </div>
    </DarkStage>
  );
}

// 2 — Tutors · request on the phone, one big "Accept" -------------------------------------------
export function Phone({ x, y, children, light = false }: { x: number; y: number; children: React.ReactNode; light?: boolean }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 420, height: 860, borderRadius: 64, padding: 12, background: "linear-gradient(160deg, #3A4659, #0D121C 45%, #232C3D)", boxShadow: light ? "0 60px 120px -40px rgba(15,23,42,0.45)" : "0 60px 140px -30px rgba(0,0,0,0.85), 0 0 120px rgba(46,107,255,0.25)" }}>
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 52, overflow: "hidden", background: light ? "#fff" : "linear-gradient(180deg, #0F1D33, #0A1424)" }}>
        <div style={{ position: "absolute", top: 14, left: "50%", marginLeft: -60, width: 120, height: 34, borderRadius: 20, background: "#000" }} />
        {children}
      </div>
    </div>
  );
}
export function Skeleton({ y, w, light }: { y: number; w: number; light?: boolean }) {
  return <div style={{ position: "absolute", left: 34, top: y, width: w, height: 16, borderRadius: 8, background: light ? "#E8EDF5" : "rgba(255,255,255,0.08)" }} />;
}
function TutorRequest() {
  return (
    <DarkStage>
      <FBars x={-160} y={640} scale={0.9} opacity={0.35} glow={false} />
      <div style={{ position: "absolute", left: 140, top: 330, fontFamily: HEAD, fontWeight: 800, color: "#fff", letterSpacing: -3, lineHeight: 1.0 }}>
        <div style={{ fontSize: 104 }}>Un toucher,</div>
        <div style={{ fontSize: 104, ...gradText(`linear-gradient(95deg, ${B.blue2}, ${B.green})`) }}>c'est réservé.</div>
      </div>
      <Phone x={1180} y={110}>
        <Skeleton y={430} w={300} /><Skeleton y={470} w={220} /><Skeleton y={560} w={320} /><Skeleton y={600} w={180} />
      </Phone>
      {/* notification, larger than the phone: the hero object */}
      <div style={{ position: "absolute", left: 980, top: 230, width: 760, padding: "26px 30px", borderRadius: 34, background: "rgba(255,255,255,0.96)", boxShadow: "0 40px 90px -20px rgba(0,0,0,0.7)", display: "flex", gap: 22, alignItems: "center", fontFamily: BODY }}>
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
      <div style={{ position: "absolute", left: 1180, top: 650, width: 420, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "30px 90px", borderRadius: 999, background: `linear-gradient(95deg, ${B.blue}, ${B.blue2})`, fontFamily: HEAD, fontWeight: 800, fontSize: 44, color: "#fff", boxShadow: `0 0 0 14px ${B.blue}33, 0 30px 70px -10px ${B.blue}` }}>Accepter</div>
      </div>
      <div style={{ position: "absolute", left: 1470, top: 735, width: 70, height: 70, borderRadius: 70, background: "rgba(255,255,255,0.9)", boxShadow: "0 0 0 18px rgba(255,255,255,0.22), 0 0 0 42px rgba(255,255,255,0.08)" }} />
    </DarkStage>
  );
}

// 3 — Parents · vetted tutors ----------------------------------------------------------------------------
function ParentTrust() {
  const badges: [typeof Check, string, string][] = [[GraduationCap, "Diplômes", B.blue], [BookOpen, "Formation", B.green2], [ClipboardCheck, "Examen", B.sun], [MessagesSquare, "Entrevue", B.coral]];
  return (
    <LightStage>
      <div style={{ position: "absolute", left: 140, top: 300, fontFamily: HEAD, fontWeight: 800, color: B.text, letterSpacing: -3, lineHeight: 1.0 }}>
        <div style={{ fontSize: 104 }}>Des tuteurs</div>
        <div style={{ fontSize: 104, ...gradText(`linear-gradient(95deg, ${B.blue}, ${B.green2})`) }}>vérifiés.</div>
        <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: 36, color: B.mute, letterSpacing: 0, marginTop: 28 }}>Avant d'être publiés, sans exception.</div>
      </div>
      {/* the hero card */}
      <div style={{ position: "absolute", left: 1040, top: 220, width: 700, padding: 40, borderRadius: 44, background: "#fff", boxShadow: "0 60px 120px -40px rgba(15,23,42,0.35), 0 0 0 1px #E8EDF5", fontFamily: BODY }}>
        <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
          <div style={{ width: 120, height: 120, borderRadius: 120, background: `linear-gradient(135deg, ${B.blue2}, ${B.green})`, display: "grid", placeItems: "center", fontFamily: HEAD, fontWeight: 800, fontSize: 48, color: "#fff" }}>KB</div>
          <div>
            <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 44, color: B.text }}>Karim</div>
            <div style={{ fontSize: 26, fontWeight: 600, color: B.mute }}>Maths · Physique</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6, fontSize: 26, fontWeight: 700, color: B.text }}><Star size={26} fill="#F5A524" color="#F5A524" /> 4,9</div>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10, padding: "12px 20px", borderRadius: 999, background: "#E7FBF4", color: B.green2, fontWeight: 800, fontSize: 22 }}>
            <ShieldCheck size={28} strokeWidth={2.6} /> Approuvé
          </div>
        </div>
        <div style={{ height: 1, background: B.line, margin: "34px 0 22px" }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          {badges.map(([Icon, label, color]) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 16, padding: "18px 20px", borderRadius: 24, background: `${color}12` }}>
              <Icon size={32} color={color} strokeWidth={2.4} />
              <div style={{ flex: 1, fontWeight: 700, fontSize: 28, color: B.text }}>{label}</div>
              <div style={{ width: 40, height: 40, borderRadius: 40, background: B.green2, display: "grid", placeItems: "center" }}><Check size={26} color="#fff" strokeWidth={3.4} /></div>
            </div>
          ))}
        </div>
      </div>
      <FBars x={1500} y={780} scale={0.5} glow={false} />
    </LightStage>
  );
}

// 4 — Parents · session report ---------------------------------------------------------------------------------
function ParentReport() {
  const rows: [string, string, string][] = [["Notions", "Fractions équivalentes", B.blue], ["Compréhension", "En progrès", B.green2], ["Devoirs", "Exercices 4 à 9", B.sun], ["Prochaine étape", "Dénominateurs communs", B.coral]];
  return (
    <LightStage>
      <div style={{ position: "absolute", left: 140, top: 310, fontFamily: HEAD, fontWeight: 800, color: B.text, letterSpacing: -3, lineHeight: 1.0 }}>
        <div style={{ fontSize: 96 }}>Après chaque</div>
        <div style={{ fontSize: 96 }}>séance, un</div>
        <div style={{ fontSize: 96, ...gradText(`linear-gradient(95deg, ${B.blue}, ${B.green2})`) }}>compte rendu.</div>
      </div>
      <div style={{ position: "absolute", left: 980, top: 170, width: 640, padding: "38px 40px", borderRadius: 40, background: "#fff", boxShadow: "0 60px 120px -40px rgba(15,23,42,0.35), 0 0 0 1px #E8EDF5", fontFamily: BODY }}>
        <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 36, color: B.text }}>Compte rendu · Léa</div>
        <div style={{ fontSize: 22, fontWeight: 600, color: B.mute, marginTop: 4 }}>Mathématiques · par Karim</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 28 }}>
          {rows.map(([k, v, c]) => (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 18, padding: "18px 22px", borderRadius: 22, background: "#F8FAFD", borderLeft: `6px solid ${c}` }}>
              <div style={{ width: 210, fontSize: 21, fontWeight: 700, color: B.mute, textTransform: "uppercase", letterSpacing: 1 }}>{k}</div>
              <div style={{ fontSize: 27, fontWeight: 700, color: B.text }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
      {/* notification on top, the "it arrives" beat */}
      <div style={{ position: "absolute", left: 1200, top: 760, width: 600, padding: "22px 26px", borderRadius: 30, background: B.navy, boxShadow: "0 40px 80px -20px rgba(11,22,38,0.6)", display: "flex", gap: 18, alignItems: "center", fontFamily: BODY }}>
        <div style={{ width: 60, height: 60, borderRadius: 18, background: "#fff", display: "grid", placeItems: "center" }}><div style={{ position: "relative", width: 48, height: 42 }}><FBars x={4} y={0} scale={0.08} glow={false} /></div></div>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#94A3B8", letterSpacing: 1 }}>FUTURETUTOR · maintenant</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#fff", marginTop: 2 }}>Le compte rendu de Léa est arrivé</div>
        </div>
      </div>
    </LightStage>
  );
}

export function StyleFrames() {
  const frame = useCurrentFrame();
  return [<TutorHook key="a" />, <TutorRequest key="b" />, <ParentTrust key="c" />, <ParentReport key="d" />][Math.min(3, frame)];
}
