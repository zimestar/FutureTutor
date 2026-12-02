/**
 * ADS1 — "Devenir tuteur" (FR, voice: Léo). One component per voice-over line
 * of ADS.tutors in content.ts; every reveal is cued on the word that says it.
 */
import React from "react";
import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import { ArrowRight, BadgeCheck, CalendarCheck, CheckCircle2, Clock, GraduationCap, MapPin, MonitorUp, PenLine, Sparkles, Users, Video } from "lucide-react";
import {
  BODY, BrowserFrame, C, Chip, Column, Eyebrow, GRAD, HEAD, Headline, Highlight, Logo, NotificationBanner, PhoneFrame, PhotoWindow, SceneShell,
  ShotCursor, Sub, Toast, img, lerp, shot, useScene, useSpring, useWord, wordAt,
} from "./kit";
import type { SceneDef } from "./types";

const NB = " "; // narrow no-break space before ? ! : in French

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

// 1 — Hook --------------------------------------------------------------------------------
function Hook() {
  const { vo } = useScene();
  const second = useWord("vous", 1, vo + 45);
  return (
    <SceneShell>
      <FullBleedPhoto src={img("tutor-hero.png")} focus="72% 35%" gradient="linear-gradient(90deg, rgba(8,20,34,0.97) 0%, rgba(8,20,34,0.9) 34%, rgba(8,20,34,0.35) 62%, rgba(8,20,34,0.05) 85%)" />
      <Column y={210} width={1000} gap={56}>
        <Headline at={vo} size={104} lines={["Vous maîtrisez", `une *matière*${NB}?`]} />
        <Headline at={second} size={104} lines={["Vous aimez", `*expliquer*${NB}?`]} />
      </Column>
    </SceneShell>
  );
}

// 2 — Promise ---------------------------------------------------------------------------
function PromiseScene() {
  const { vo } = useScene();
  const canada = useWord("canadienne", 0, vo + 60);
  return (
    <SceneShell>
      <Column y={250} width={720}>
        <Eyebrow text="Devenir tuteur" at={4} />
        <Headline at={vo} size={96} lines={["Enseignez sur", "*FutureTutor*"]} />
        <Sub at={canada - 6} text="La plateforme canadienne de tutorat en ligne." width={600} />
      </Column>
      <BrowserFrame
        src={shot("p04-become-tutor")} url="futuretutor.ca/fr/become-a-tutor" width={1040} at={2} tilt={-10} style={{ left: 820, top: 205 }}
        cam={[{ f: 0, rect: { x: 0, y: 0, w: 2880, h: 1800 } }, { f: 200, rect: { x: 180, y: 260, w: 2560, h: 1600 } }]}
      />
      <div style={{ position: "absolute", left: 1290, top: 862 }}>
        <Chip icon={MapPin} text="Plateforme canadienne" at={canada} variant="solid" color={C.coral} />
      </div>
    </SceneShell>
  );
}

// 3 — Schedule ----------------------------------------------------------------------------
function Schedule() {
  const { vo } = useScene();
  const minimum = useWord("minimum", 0, vo + 50);
  return (
    <SceneShell>
      <Column y={260} width={720}>
        <Eyebrow text="Liberté" at={4} color={C.mint} />
        <Headline at={vo} size={84} lines={["Vos horaires.", "*Aucun minimum.*"]} />
        <Sub at={vo + 30} text="Les familles réservent seulement dans vos créneaux." width={600} />
      </Column>
      <BrowserFrame
        src={shot("t02-availability")} url="futuretutor.ca/fr/tutor/availability" width={1020} at={2} style={{ left: 840, top: 200 }}
        cam={[{ f: 0, rect: { x: 0, y: 0, w: 2880, h: 1800 } }, { f: 26, rect: { x: 0, y: 0, w: 2880, h: 1800 } }, { f: 62, rect: { x: 600, y: 640, w: 1680, h: 1050 } }]}
      >
        <Highlight rect={{ x: 690, y: 905, w: 1420, h: 104 }} at={vo + 18} until={minimum - 4} color={C.mint} />
        <Highlight rect={{ x: 690, y: 1640, w: 1420, h: 104 }} at={minimum} color={C.mint} />
      </BrowserFrame>
      <div style={{ position: "absolute", left: 1330, top: 838 }}>
        <Chip icon={CalendarCheck} text="Vous fixez vos créneaux" at={vo + 24} variant="solid" color={C.green} />
      </div>
      <div style={{ position: "absolute", left: 1390, top: 930 }}>
        <Chip icon={Clock} text="Aucun minimum d'heures" at={minimum} variant="solid" color={C.blue} />
      </div>
    </SceneShell>
  );
}

// 4 — Demand (Quick Match on the phone, accepted in one click) ---------------------------
function Demand() {
  const { vo, dur } = useScene();
  const arrive = useWord("arrivent", 0, vo + 40);
  const phone = useWord("téléphone", 0, vo + 110);
  const click = Math.min(phone + 8, dur - 30);
  return (
    <SceneShell>
      <Column y={150} width={1080} gap={24}>
        <Eyebrow text="Les élèves viennent à vous" at={4} color={C.sun} />
        <Headline at={vo} size={74} lines={["Les demandes arrivent", "*sur votre téléphone*"]} />
      </Column>
      <BrowserFrame
        src={shot("t07-quick-match")} url="futuretutor.ca/fr/tutor/quick-match" width={960} at={2} tilt={6} style={{ left: 120, top: 410 }}
        cam={[{ f: 0, rect: { x: 0, y: 0, w: 2880, h: 1800 } }, { f: 30, rect: { x: 520, y: 360, w: 2360, h: 1475 } }]}
      >
        <Highlight rect={{ x: 640, y: 660, w: 2140, h: 330 }} at={arrive} until={click - 6} color={C.sun} />
        <ShotCursor from={{ x: 2350, y: 1500 }} to={{ x: 1560, y: 918 }} at={click - 26} travel={22} clickAt={click} />
      </BrowserFrame>
      <PhoneFrame src={shot("m05-tutor-dashboard")} width={390} at={arrive - 10} time="18:42" style={{ left: 1300, top: 96 }}>
        <NotificationBanner at={arrive + 6} title="Nouvelle demande de jumelage rapide" body="Physique 30 · demain 19 h · 34 $" width={346} />
      </PhoneFrame>
      <Toast icon={CheckCircle2} title="Demande acceptée" body="Physique 30 · demain, 19 h" at={click + 5} style={{ left: 640, top: 880 }} />
    </SceneShell>
  );
}

// 5 — Virtual classroom ------------------------------------------------------------------------
function Classroom() {
  const { vo } = useScene();
  const video = useWord("vidéo", 0, vo + 40);
  const board = useWord("tableau", 0, vo + 55);
  const ika = useWord("ika", 0, vo + 70);
  const install = useWord("installer", 0, vo + 100);
  return (
    <SceneShell>
      <Column y={250} width={600}>
        <Eyebrow text="Classe virtuelle" at={4} color={C.lilac} />
        <Headline at={vo} size={92} lines={["Enseignez", "en ligne,", "*sans rien*", "*installer.*"]} />
      </Column>
      <PhotoWindow src={img("tutor-online-board.webp")} x={760} y={170} w={1060} h={620} at={2} label="Aïcha · tutrice" focus="45% 35%" />
      <PhotoWindow src={img("classroom-student-video.webp")} x={1500} y={600} w={380} h={250} at={vo + 12} label="Léa" focus="50% 40%" radius={20} from="right" />
      <div style={{ position: "absolute", left: 760, top: 846, display: "flex", gap: 16 }}>
        <Chip icon={Video} text="Vidéo" at={video} color={C.sky} size={24} />
        <Chip icon={PenLine} text="Tableau blanc" at={board} color={C.mint} size={24} />
        <Chip icon={Sparkles} text="Ika · assistant IA" at={ika} color={C.sun} size={24} />
        <Chip icon={MonitorUp} text="Dans le navigateur" at={install} color={C.lilac} size={24} />
      </div>
    </SceneShell>
  );
}

// 6 — Earnings --------------------------------------------------------------------------------------
function Earnings() {
  const frame = useCurrentFrame();
  const { vo } = useScene();
  const from = useWord("22", 0, vo + 6);
  const to = useWord("39", 0, vo + 26);
  const tiers = useWord("quatre", 0, vo + 90);
  const value = Math.round(lerp(frame, to - 4, to + 16, 22, 39));
  const pFrom = useSpring(from - 4, { damping: 13 });
  const TIERS = [
    { name: "Nouveau", h: 150, color: C.sky },
    { name: "Vérifié", h: 205, color: C.cyan },
    { name: "Senior", h: 260, color: C.mint },
    { name: "Élite", h: 330, color: C.sun },
  ];
  return (
    <SceneShell>
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center" }}>
        <Eyebrow text="Rémunération" at={4} color={C.sun} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 210, textAlign: "center", fontFamily: HEAD, fontWeight: 800, color: C.white, opacity: pFrom, transform: `scale(${0.8 + pFrom * 0.2})` }}>
        <div style={{ fontSize: 230, letterSpacing: -8, lineHeight: 1 }}>
          <span>22{NB}$</span>
          <span style={{ fontSize: 120, margin: "0 40px", color: C.slate, opacity: frame >= to - 6 ? 1 : 0.25 }}>→</span>
          <span style={{ backgroundImage: `linear-gradient(95deg, ${C.sun}, #FF9F43)`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", opacity: frame >= to - 6 ? 1 : 0.15 }}>{value}{NB}$</span>
        </div>
        <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 38, color: C.slate2, marginTop: 6 }}>de l'heure, selon le niveau enseigné</div>
      </div>
      <div style={{ position: "absolute", left: 560, width: 800, bottom: 96, height: 360, display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        {TIERS.map((tier, i) => {
          const p = useSpring(tiers + i * 7, { damping: 14, stiffness: 110 });
          return (
            <div key={tier.name} style={{ width: 160, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
              <div style={{ width: 160, height: tier.h * p, borderRadius: 18, background: `linear-gradient(180deg, ${tier.color}, ${tier.color}33)`, boxShadow: i === 3 ? `0 0 60px ${C.sun}88` : "none" }} />
              <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 26, color: i === 3 ? C.sun : C.white, opacity: p }}>{tier.name}</div>
            </div>
          );
        })}
      </div>
    </SceneShell>
  );
}

// 7 — Payouts --------------------------------------------------------------------------------------
function Payouts() {
  const { vo } = useScene();
  const auto = useWord("automatiquement", 0, vo + 40);
  return (
    <SceneShell>
      <Column y={290} width={760}>
        <Eyebrow text="Versements" at={4} color={C.mint} />
        <Headline at={vo} size={88} lines={["Payé", "*automatiquement*"]} />
        <Sub at={vo + 20} text="Après chaque séance, votre versement part vers votre compte bancaire, via Stripe." width={640} />
      </Column>
      <BrowserFrame
        src={shot("t04-payouts")} url="futuretutor.ca/fr/tutor/payouts" width={940} at={2} tilt={-7} style={{ left: 920, top: 190 }}
        cam={[{ f: 0, rect: { x: 0, y: 0, w: 2880, h: 1800 } }, { f: 24, rect: { x: 0, y: 0, w: 2880, h: 1800 } }, { f: 58, rect: { x: 560, y: 1150, w: 1040, h: 650 } }]}
      >
        <Highlight rect={{ x: 655, y: 1385, w: 880, h: 120 }} at={auto - 4} color={C.mint} />
      </BrowserFrame>
      <Toast icon={BadgeCheck} title="Versement envoyé" body="28,00 $ · vers votre compte bancaire" at={auto + 4} style={{ left: 1130, top: 800 }} />
    </SceneShell>
  );
}

// 8 — Training --------------------------------------------------------------------------------------
function Training() {
  const { vo } = useScene();
  const offered = useWord("offerte", 0, vo + 15);
  const team = useWord("équipe", 0, vo + 50);
  return (
    <SceneShell>
      <Column y={290} width={760}>
        <Eyebrow text="Formation offerte" at={4} color={C.sky} />
        <Headline at={vo} size={88} lines={["Prêt dès votre", "*première séance*"]} />
      </Column>
      <BrowserFrame
        src={shot("t06-training")} url="futuretutor.ca/fr/tutor/training" width={930} at={2} style={{ left: 930, top: 190 }}
        cam={[{ f: 0, rect: { x: 0, y: 0, w: 2880, h: 1800 } }, { f: 20, rect: { x: 0, y: 0, w: 2880, h: 1800 } }, { f: 56, rect: { x: 600, y: 420, w: 2240, h: 1400 } }]}
      >
        <Highlight rect={{ x: 640, y: 512, w: 2150, h: 350 }} at={offered} color={C.green} />
      </BrowserFrame>
      <div style={{ position: "absolute", left: 120, top: 640, display: "flex", flexDirection: "column", gap: 18, alignItems: "flex-start" }}>
        <Chip icon={GraduationCap} text="7 modules, 100 % en ligne" at={offered + 4} color={C.sky} />
        <Chip icon={Users} text="Une équipe à vos côtés" at={team} color={C.mint} />
      </div>
    </SceneShell>
  );
}

// 9 — Call to action -----------------------------------------------------------------------------------
function Cta() {
  const frame = useCurrentFrame();
  const { vo } = useScene();
  const rythm = useWord("enseignez", 0, vo + 30);
  const sign = useWord("inscrivez", 0, vo + 90);
  const button = useSpring(sign - 4, { damping: 12, stiffness: 150 });
  const left = useSpring(2, { damping: 18, stiffness: 80 });
  const right = useSpring(8, { damping: 18, stiffness: 80 });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `radial-gradient(60% 70% at 50% 45%, ${C.blue}55 0%, transparent 70%)` }} />
      <Img src={img("auth-editorial-2.png")} style={{ position: "absolute", left: -30, bottom: -40, height: 900, opacity: left, transform: `translateX(${(1 - left) * -160}px)` }} />
      <Img src={img("auth-editorial-3.png")} style={{ position: "absolute", right: -40, bottom: -40, height: 900, opacity: right, transform: `translateX(${(1 - right) * 160}px)` }} />
      <Logo width={470} at={4} style={{ left: 725, top: 190 }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 360, display: "flex", justifyContent: "center" }}>
        <Headline at={rythm} size={66} align="center" lines={["Enseignez ce que vous aimez,", "*à votre rythme.*"]} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 590, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 16, padding: "24px 46px", borderRadius: 999, background: `linear-gradient(95deg, ${C.blue}, #3B82F6)`, color: "#fff", fontFamily: HEAD, fontWeight: 800, fontSize: 40, boxShadow: `0 24px 60px -12px ${C.blue}AA`, opacity: button, transform: `scale(${0.7 + button * 0.3 + Math.sin(frame / 9) * 0.008})` }}>
          Devenir tuteur <ArrowRight size={40} strokeWidth={3} />
        </div>
        <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 52, backgroundImage: GRAD, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", opacity: button }}>futuretutor.ca</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 34, textAlign: "center", fontFamily: BODY, fontWeight: 500, fontSize: 18, color: C.slate, opacity: 0.75 }}>
        Interface réelle de FutureTutor · personnes et données de démonstration
      </div>
    </AbsoluteFill>
  );
}

export const TUTOR_SCENES: Record<string, SceneDef> = {
  hook: { Visual: Hook, watermark: false, quietStart: true, cues: (c) => [{ at: 0, sfx: "impact", volume: 0.35 }, { at: wordAt(c, "vous", 1, c.vo + 45) - 4, sfx: "swoosh", volume: 0.3 }] },
  promise: { Visual: PromiseScene, cues: (c) => [{ at: wordAt(c, "canadienne", 0, c.vo + 60), sfx: "pop" }] },
  schedule: { Visual: Schedule, cues: (c) => [{ at: c.vo + 24, sfx: "pop" }, { at: wordAt(c, "minimum", 0, c.vo + 50), sfx: "pop" }] },
  demand: {
    Visual: Demand,
    cues: (c) => {
      const arrive = wordAt(c, "arrivent", 0, c.vo + 40);
      const click = Math.min(wordAt(c, "téléphone", 0, c.vo + 110) + 8, c.dur - 30);
      return [{ at: arrive + 6, sfx: "notify", volume: 0.55 }, { at: click, sfx: "click", volume: 0.7 }, { at: click + 5, sfx: "success", volume: 0.4 }];
    },
  },
  classroom: { Visual: Classroom, cues: (c) => ["vidéo", "tableau", "ika", "installer"].map((w, i) => ({ at: wordAt(c, w, 0, c.vo + 40 + i * 20), sfx: "pop" as const, volume: 0.35 })) },
  earnings: {
    Visual: Earnings,
    cues: (c) => [
      { at: wordAt(c, "39", 0, c.vo + 26) - 4, sfx: "tick", volume: 0.35 },
      { at: wordAt(c, "quatre", 0, c.vo + 90) + 21, sfx: "shimmer", volume: 0.4 },
    ],
  },
  payouts: { Visual: Payouts, cues: (c) => [{ at: wordAt(c, "automatiquement", 0, c.vo + 40) + 4, sfx: "success", volume: 0.5 }] },
  training: { Visual: Training, cues: (c) => [{ at: wordAt(c, "offerte", 0, c.vo + 15), sfx: "shimmer", volume: 0.35 }, { at: wordAt(c, "équipe", 0, c.vo + 50), sfx: "pop" }] },
  cta: { Visual: Cta, watermark: false, quietStart: true, cues: (c) => [{ at: -58, sfx: "riser", volume: 0.45 }, { at: 4, sfx: "impact", volume: 0.6 }, { at: wordAt(c, "inscrivez", 0, c.vo + 90) - 4, sfx: "pop", volume: 0.45 }] },
};
