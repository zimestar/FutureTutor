/**
 * ADS1 — "Parents et élèves" (FR, voice: Audrey). One component per voice-over
 * line of ADS.parents in content.ts; every reveal is cued on the word that says it.
 */
import React from "react";
import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import { ArrowRight, BookOpen, CalendarX2, Check, ClipboardCheck, Globe, GraduationCap, Lock, MessagesSquare, PenLine, ShieldCheck, Star, Video } from "lucide-react";
import {
  BODY, BrowserFrame, C, Chip, Column, Eyebrow, GRAD, HEAD, Headline, Highlight, Logo, NotificationBanner, PhoneFrame, PhotoWindow, SceneShell,
  Sub, img, shot, useScene, useSpring, useWord, wordAt,
} from "./kit";
import type { SceneDef } from "./types";

const NB = " ";

function FullBleedPhoto({ src, focus = "60% 40%", gradient }: { src: string; focus?: string; gradient: string }) {
  const frame = useCurrentFrame();
  const { dur } = useScene();
  const k = interpolate(frame, [0, dur], [1.0, 1.09]);
  return (
    <AbsoluteFill>
      <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: focus, transform: `scale(${k})`, transformOrigin: focus }} />
      <AbsoluteFill style={{ background: gradient }} />
    </AbsoluteFill>
  );
}

// 1 — Hook ------------------------------------------------------------------------------------
function Hook() {
  const { vo } = useScene();
  const second = useWord("les", 0, vo + 40);
  return (
    <SceneShell>
      <FullBleedPhoto src={img("parent-homework-help-v2.webp")} focus="68% 40%" gradient="linear-gradient(90deg, rgba(8,20,34,0.97) 0%, rgba(8,20,34,0.88) 36%, rgba(8,20,34,0.35) 63%, rgba(8,20,34,0.05) 88%)" />
      <Column y={200} width={1000} gap={60}>
        <Headline at={vo} size={100} lines={["Votre enfant", `*bloque* en maths${NB}?`]} />
        <Headline at={second} size={84} color={C.slate2} lines={["Les devoirs tournent", `à la *bataille*${NB}?`]} />
      </Column>
    </SceneShell>
  );
}

// 2 — Search: tutor cards cascade --------------------------------------------------------------------
const CARDS = [
  { name: "Karim Benali", subject: "Maths · Physique", rating: "4,9", reviews: 38, photo: "karim.jpg" },
  { name: "Aïcha Diallo", subject: "Français · Immersion", rating: "5,0", reviews: 24, photo: "aicha.jpg" },
  { name: "Julien Moreau", subject: "Chimie · Biologie", rating: "4,9", reviews: 29, photo: "julien.jpg" },
  { name: "Camille Tremblay", subject: "Aide aux devoirs", rating: "4,9", reviews: 41, photo: "camille.jpg" },
];
function TutorCard({ card, at, x, y }: { card: (typeof CARDS)[number]; at: number; x: number; y: number }) {
  const p = useSpring(at, { damping: 15, stiffness: 130 });
  return (
    <div
      style={{
        position: "absolute", left: x, top: y, width: 470, display: "flex", alignItems: "center", gap: 20, padding: "18px 24px 18px 18px", borderRadius: 24,
        background: "#fff", boxShadow: "0 30px 70px -24px rgba(2,6,23,0.65)", fontFamily: BODY,
        opacity: interpolate(p, [0, 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), transform: `translateX(${(1 - p) * 220}px) scale(${0.9 + p * 0.1})`,
      }}
    >
      <Img src={img(card.photo)} style={{ width: 86, height: 86, borderRadius: 86, objectFit: "cover" }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 27, color: C.ink }}>{card.name}</div>
        <div style={{ fontSize: 21, fontWeight: 600, color: "#475569", marginTop: 2 }}>{card.subject}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6, fontSize: 20, fontWeight: 700, color: C.ink }}>
          <Star size={20} fill="#F59E0B" color="#F59E0B" /> {card.rating} <span style={{ fontWeight: 500, color: "#64748B" }}>({card.reviews} avis)</span>
        </div>
      </div>
      <div style={{ display: "grid", placeItems: "center", width: 44, height: 44, borderRadius: 44, background: `${C.green}1F` }}>
        <ShieldCheck size={24} color={C.green} strokeWidth={2.4} />
      </div>
    </div>
  );
}
function Search() {
  const { vo } = useScene();
  const find = useWord("trouvez", 0, vo + 20);
  return (
    <SceneShell>
      <Column y={260} width={760}>
        <Eyebrow text="Trouver un tuteur" at={4} />
        <Headline at={vo} size={92} lines={["Le bon tuteur,", "en quelques", "*minutes.*"]} />
      </Column>
      <BrowserFrame
        src={shot("p02-find-tutors")} url="futuretutor.ca/fr/find-tutors" width={900} at={2} tilt={-9} style={{ left: 900, top: 150, opacity: 0.96 }}
        cam={[{ f: 0, rect: { x: 0, y: 0, w: 2880, h: 1800 } }, { f: 60, rect: { x: 380, y: 260, w: 2140, h: 1338 } }]}
      />
      {CARDS.map((card, i) => (
        <TutorCard key={card.name} card={card} at={find + i * 7} x={1080 + (i % 2) * 70} y={430 + i * 140} />
      ))}
    </SceneShell>
  );
}

// 3 — Trust: vetting checklist ------------------------------------------------------------------------
function CheckRow({ icon: Icon, text, at }: { icon: typeof Check; text: string; at: number }) {
  const p = useSpring(at, { damping: 12, stiffness: 170 });
  const on = p > 0.05;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "14px 0", borderTop: "1px solid #E2E8F0", opacity: 0.45 + Math.min(1, p) * 0.55 }}>
      <div style={{ width: 46, height: 46, borderRadius: 14, background: "#EFF6FF", display: "grid", placeItems: "center" }}>
        <Icon size={24} color={C.blue} strokeWidth={2.4} />
      </div>
      <div style={{ flex: 1, fontFamily: BODY, fontWeight: 700, fontSize: 25, color: C.ink }}>{text}</div>
      <div style={{ width: 40, height: 40, borderRadius: 40, display: "grid", placeItems: "center", background: on ? C.green : "#E2E8F0", transform: `scale(${0.6 + Math.min(1.1, p) * 0.4})` }}>
        {on ? <Check size={24} color="#fff" strokeWidth={3.4} /> : null}
      </div>
    </div>
  );
}
function Trust() {
  const { vo } = useScene();
  const diplomas = useWord("diplômes", 0, vo + 60);
  const training = useWord("formation", 0, vo + 75);
  const exam = useWord("examen", 0, vo + 90);
  const interview = useWord("entrevue", 0, vo + 105);
  const card = useSpring(diplomas - 14, { damping: 16 });
  return (
    <SceneShell>
      <Column y={270} width={720}>
        <Eyebrow text="Tuteurs vérifiés" at={4} color={C.mint} />
        <Headline at={vo} size={96} lines={["Chaque tuteur", "est *vérifié*"]} />
        <Sub at={vo + 34} text="Avant d'être publié, chaque profil franchit toutes les étapes." width={600} />
      </Column>
      <BrowserFrame
        src={shot("p03-profile")} url="futuretutor.ca/fr/tutors/karim-benali" width={940} at={2} style={{ left: 880, top: 170 }}
        cam={[{ f: 0, rect: { x: 0, y: 0, w: 2880, h: 1800 } }, { f: 50, rect: { x: 160, y: 200, w: 2560, h: 1600 } }]}
      />
      <div style={{ position: "absolute", left: 1290, top: 455, width: 520, padding: "24px 30px 14px", borderRadius: 28, background: "#fff", boxShadow: "0 50px 100px -30px rgba(2,6,23,0.7)", opacity: card, transform: `translateY(${(1 - card) * 80}px)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: HEAD, fontWeight: 800, fontSize: 28, color: C.ink, paddingBottom: 10 }}>
          <ShieldCheck size={32} color={C.green} strokeWidth={2.4} /> Profil approuvé
        </div>
        <CheckRow icon={GraduationCap} text="Diplômes vérifiés" at={diplomas} />
        <CheckRow icon={BookOpen} text="Formation complétée" at={training} />
        <CheckRow icon={ClipboardCheck} text="Examen réussi" at={exam} />
        <CheckRow icon={MessagesSquare} text="Entrevue avec l'équipe" at={interview} />
      </div>
    </SceneShell>
  );
}

// 4 — Price ------------------------------------------------------------------------------------------------
function Price() {
  const { vo } = useScene();
  const price = useWord("32", 0, vo + 50);
  const sub = useWord("abonnement", 0, vo + 90);
  const tag = useSpring(price - 6, { damping: 11, stiffness: 140 });
  return (
    <SceneShell>
      <Column y={270} width={720}>
        <Eyebrow text="Prix clair" at={4} color={C.sun} />
        <Headline at={vo} size={96} lines={["Le prix,", "*avant de payer*"]} />
        <Sub at={vo + 30} text="Paiement à la séance, prix exact affiché avant de confirmer." width={600} />
      </Column>
      <BrowserFrame src={shot("p08-pricing")} url="futuretutor.ca/fr/pricing" width={920} at={2} tilt={-8} style={{ left: 900, top: 170 }} />
      <div style={{ position: "absolute", left: 1250, top: 520, width: 460, padding: "28px 36px", borderRadius: 30, background: "#fff", boxShadow: "0 50px 100px -30px rgba(2,6,23,0.75)", fontFamily: HEAD, color: C.ink, opacity: tag, transform: `rotate(${(1 - tag) * -8 - 2}deg) scale(${0.7 + tag * 0.3})` }}>
        <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 26, color: "#64748B" }}>Séance de tutorat · dès</div>
        <div style={{ fontWeight: 800, fontSize: 132, letterSpacing: -4, lineHeight: 1.05, backgroundImage: `linear-gradient(95deg, ${C.blue}, ${C.green})`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>32{NB}$</div>
        <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 26, color: "#475569" }}>de l'heure, selon le niveau</div>
      </div>
      <div style={{ position: "absolute", left: 1170, top: 870, display: "flex", gap: 16 }}>
        <Chip icon={CalendarX2} text="Sans abonnement" at={sub} variant="solid" color={C.coral} size={24} />
        <Chip icon={Lock} text="Paiement sécurisé" at={sub + 10} variant="solid" color={C.green} size={24} />
      </div>
    </SceneShell>
  );
}

// 5 — Virtual classroom ---------------------------------------------------------------------------------------
function Classroom() {
  const { vo } = useScene();
  const browser = useWord("navigateur", 0, vo + 50);
  const install = useWord("installer", 0, vo + 90);
  return (
    <SceneShell>
      <Column y={260} width={640}>
        <Eyebrow text="Classe virtuelle" at={4} color={C.lilac} />
        <Headline at={vo} size={96} lines={["En ligne,", "*sans rien*", "*installer.*"]} />
      </Column>
      <PhotoWindow src={img("online-classroom-session.webp")} x={760} y={170} w={1060} h={620} at={2} label="Noah · en séance" focus="55% 45%" />
      <PhotoWindow src={img("classroom-tutor-video.webp")} x={1490} y={600} w={390} h={260} at={vo + 12} label="Karim · tuteur" focus="55% 35%" radius={20} from="right" />
      <div style={{ position: "absolute", left: 760, top: 846, display: "flex", gap: 16 }}>
        <Chip icon={Video} text="Vidéo et micro" at={vo + 8} color={C.sky} size={24} />
        <Chip icon={PenLine} text="Tableau blanc" at={vo + 22} color={C.mint} size={24} />
        <Chip icon={Globe} text="Dans le navigateur" at={browser} color={C.lilac} size={24} />
      </div>
      <div style={{ position: "absolute", left: 120, top: 760 }}>
        <Chip icon={Check} text="Rien à télécharger" at={install} variant="solid" color={C.green} />
      </div>
    </SceneShell>
  );
}

// 6 — Session report ----------------------------------------------------------------------------------------------
function Report() {
  const { vo } = useScene();
  const topics = useWord("notions", 0, vo + 60);
  const understanding = useWord("compréhension", 0, vo + 85);
  const homework = useWord("devoirs", 0, vo + 105);
  const next = useWord("prochaine", 0, vo + 125);
  return (
    <SceneShell>
      <div style={{ position: "absolute", left: 0, right: 0, top: 92, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
        <Eyebrow text="Compte rendu" at={4} color={C.mint} />
        <Headline at={vo} size={74} align="center" lines={["Après chaque séance, *un compte rendu*"]} />
      </div>
      <BrowserFrame
        src={shot("s02-report-view")} url="futuretutor.ca/fr/session/…" width={1120} at={2} tilt={0} style={{ left: 400, top: 306 }}
        cam={[{ f: 0, rect: { x: 560, y: 380, w: 2240, h: 1400 } }, { f: topics - 8, rect: { x: 560, y: 380, w: 2240, h: 1400 } }, { f: topics + 14, rect: { x: 600, y: 600, w: 1500, h: 937 } }]}
      >
        <Highlight rect={{ x: 672, y: 672, w: 672, h: 144 }} at={topics} until={understanding - 2} color={C.mint} />
        <Highlight rect={{ x: 672, y: 864, w: 672, h: 112 }} at={understanding} until={homework - 2} color={C.sky} />
        <Highlight rect={{ x: 1360, y: 864, w: 688, h: 112 }} at={homework} until={next - 2} color={C.sun} />
        <Highlight rect={{ x: 672, y: 1024, w: 672, h: 128 }} at={next} color={C.lilac} />
      </BrowserFrame>
    </SceneShell>
  );
}

// 7 — Family space ------------------------------------------------------------------------------------------------
function Family() {
  const { vo } = useScene();
  const messages = useWord("messages", 0, vo + 50);
  const bubble = useSpring(messages, { damping: 14, stiffness: 140 });
  return (
    <SceneShell>
      <Column y={290} width={740}>
        <Eyebrow text="Espace famille" at={4} color={C.sky} />
        <Headline at={vo} size={88} lines={["Tout,", "au *même endroit*"]} />
        <Sub at={vo + 24} text="Vos enfants, les réservations et les messages avec le tuteur." width={620} />
      </Column>
      <BrowserFrame
        src={shot("s01-dashboard")} url="futuretutor.ca/fr/dashboard" width={940} at={2} tilt={-7} style={{ left: 900, top: 170 }}
        cam={[{ f: 0, rect: { x: 0, y: 0, w: 2880, h: 1800 } }, { f: 40, rect: { x: 0, y: 0, w: 2880, h: 1800 } }, { f: 80, rect: { x: 560, y: 300, w: 2240, h: 1400 } }]}
      />
      <div style={{ position: "absolute", left: 1180, top: 760, width: 560, display: "flex", gap: 16, alignItems: "flex-end", opacity: bubble, transform: `translateY(${(1 - bubble) * 50}px) scale(${0.9 + bubble * 0.1})` }}>
        <Img src={img("karim.jpg")} style={{ width: 64, height: 64, borderRadius: 64, objectFit: "cover", boxShadow: "0 0 0 4px #fff" }} />
        <div style={{ flex: 1, padding: "18px 24px", borderRadius: "26px 26px 26px 8px", background: "#fff", boxShadow: "0 30px 70px -20px rgba(2,6,23,0.65)", fontFamily: BODY }}>
          <div style={{ fontWeight: 700, fontSize: 19, color: C.blue }}>Karim · tuteur de Léa</div>
          <div style={{ fontWeight: 500, fontSize: 22, color: C.ink, marginTop: 4, lineHeight: 1.35 }}>Parfait, on révise les dénominateurs communs demain. Je lui prépare une fiche de rappel.</div>
        </div>
      </div>
    </SceneShell>
  );
}

// 8 — Phone notifications ----------------------------------------------------------------------------------------------
function Phone() {
  const { vo } = useScene();
  const reminders = useWord("rappels", 0, vo + 10);
  return (
    <SceneShell>
      <Column y={300} width={760}>
        <Eyebrow text="Notifications" at={4} color={C.coral} />
        <Headline at={vo - 6} size={92} lines={["Les rappels,", "*sur votre*", "*téléphone*"]} />
      </Column>
      <PhoneFrame src={shot("m01-parent-dashboard")} width={410} at={0} time="18:30" style={{ left: 1180, top: 64 }}>
        <NotificationBanner at={reminders - 4} title="Rappel · séance demain" body="Maths avec Karim · mer. 16 h 30" top={58} width={362} />
        <NotificationBanner at={reminders + 10} title="Compte rendu disponible" body="Karim a envoyé le compte rendu de la séance de Léa." top={168} width={362} />
        <NotificationBanner at={reminders + 24} title="Nouveau message de Karim" body="Parfait, on révise les dénominateurs communs demain." top={298} width={362} />
      </PhoneFrame>
    </SceneShell>
  );
}

// 9 — Call to action ----------------------------------------------------------------------------------------------------
function Cta() {
  const frame = useCurrentFrame();
  const { vo } = useScene();
  const tagline = useWord("bonne", 0, vo + 20);
  const find = useWord("trouvez", 0, vo + 70);
  const people = useSpring(2, { damping: 18, stiffness: 80 });
  const button = useSpring(find - 4, { damping: 12, stiffness: 150 });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `radial-gradient(55% 75% at 30% 55%, ${C.blue}55 0%, transparent 70%)` }} />
      <Img src={img("home-hero-cutout.webp")} style={{ position: "absolute", left: 40, bottom: -30, width: 900, opacity: people, transform: `translateY(${(1 - people) * 120}px) scale(${0.94 + people * 0.06})` }} />
      <Logo width={430} at={4} style={{ left: 1010, top: 230 }} />
      <div style={{ position: "absolute", left: 1010, top: 360 }}>
        <Headline at={tagline} size={80} lines={["La bonne personne", "*change tout.*"]} />
      </div>
      <div style={{ position: "absolute", left: 1010, top: 620, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 22 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 16, padding: "24px 46px", borderRadius: 999, background: `linear-gradient(95deg, ${C.blue}, #3B82F6)`, color: "#fff", fontFamily: HEAD, fontWeight: 800, fontSize: 40, boxShadow: `0 24px 60px -12px ${C.blue}AA`, opacity: button, transform: `scale(${0.7 + button * 0.3 + Math.sin(frame / 9) * 0.008})`, transformOrigin: "left center" }}>
          Trouver un tuteur <ArrowRight size={40} strokeWidth={3} />
        </div>
        <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 52, backgroundImage: GRAD, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", opacity: button }}>futuretutor.ca</div>
      </div>
      <div style={{ position: "absolute", left: 1010, bottom: 40, fontFamily: BODY, fontWeight: 500, fontSize: 18, color: C.slate, opacity: 0.8 }}>
        Interface réelle de FutureTutor · personnes et données de démonstration
      </div>
    </AbsoluteFill>
  );
}

export const PARENT_SCENES: Record<string, SceneDef> = {
  hook: { Visual: Hook, watermark: false, quietStart: true, cues: (c) => [{ at: 0, sfx: "impact", volume: 0.35 }, { at: wordAt(c, "les", 0, c.vo + 40) - 4, sfx: "swoosh", volume: 0.3 }] },
  search: { Visual: Search, cues: (c) => [0, 1, 2, 3].map((i) => ({ at: wordAt(c, "trouvez", 0, c.vo + 20) + i * 7, sfx: "pop" as const, volume: 0.32 })) },
  trust: { Visual: Trust, cues: (c) => ["diplômes", "formation", "examen", "entrevue"].map((w, i) => ({ at: wordAt(c, w, 0, c.vo + 60 + i * 15), sfx: "pop" as const, volume: 0.4 })) },
  price: { Visual: Price, cues: (c) => [{ at: wordAt(c, "32", 0, c.vo + 50) - 6, sfx: "shimmer", volume: 0.4 }, { at: wordAt(c, "abonnement", 0, c.vo + 90), sfx: "pop" }] },
  classroom: { Visual: Classroom, cues: (c) => [{ at: c.vo + 8, sfx: "pop", volume: 0.3 }, { at: c.vo + 22, sfx: "pop", volume: 0.3 }, { at: wordAt(c, "navigateur", 0, c.vo + 50), sfx: "pop", volume: 0.3 }] },
  report: { Visual: Report, cues: (c) => ["notions", "compréhension", "devoirs", "prochaine"].map((w, i) => ({ at: wordAt(c, w, 0, c.vo + 60 + i * 20), sfx: "pop" as const, volume: 0.35 })) },
  family: { Visual: Family, cues: (c) => [{ at: wordAt(c, "messages", 0, c.vo + 50), sfx: "notify", volume: 0.4 }] },
  phone: { Visual: Phone, cues: (c) => [0, 14, 28].map((d) => ({ at: wordAt(c, "rappels", 0, c.vo + 10) - 4 + d, sfx: "notify" as const, volume: 0.45 })) },
  cta: { Visual: Cta, watermark: false, quietStart: true, cues: (c) => [{ at: -58, sfx: "riser", volume: 0.45 }, { at: 4, sfx: "impact", volume: 0.6 }, { at: wordAt(c, "trouvez", 0, c.vo + 70) - 4, sfx: "pop", volume: 0.45 }] },
};
