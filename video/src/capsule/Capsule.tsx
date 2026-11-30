import { AbsoluteFill, Audio, Img, interpolate, Easing, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { CalculateMetadataFunction } from "remotion";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import {
  AlertTriangle, Ban, BatteryCharging, BookOpen, Briefcase, Building2, CalendarDays, Camera, Check, CheckCircle2, Clock3, Compass,
  Eye, FileText, Flag, Gift, GraduationCap, Hand, Headphones, Heart, Lightbulb, List, Lock, MessageCircle, Mic, Monitor, Phone,
  Scale, ShieldCheck, Sparkles, Star, Target, User, Users, Video, Wallet, Wifi, type LucideIcon,
} from "lucide-react";
import { CAPSULE_EXTRAS, type SceneExtra } from "./extras";

/**
 * TUTOR-CAPSULE2 — premium motion-design capsule, no characters: a living
 * navy backdrop, an animated emblem per scene, karaoke-style narration text
 * synced word by word with the ElevenLabs timestamps, keyword chips cued on
 * the voice, and a soft instrumental bed. Data: public/capsules/<slug>/<locale>.json
 * (scripts/build-capsule.ts).
 */
const { fontFamily: HEAD } = loadJakarta("normal", { weights: ["700", "800"], subsets: ["latin", "latin-ext"] });
const { fontFamily: BODY } = loadInter("normal", { weights: ["500", "600"], subsets: ["latin", "latin-ext"] });

export type Locale = "fr" | "en";
interface Word { text: string; start: number; end: number }
interface Scene { icon: string; line: string; audio: string; duration: number; words: Word[] }
interface Manifest { slug: string; number: number; title: string; accent: string; music: string | null; scenes: Scene[] }

export type CapsuleProps = { slug: string; locale: Locale; manifest: Manifest | null };

const FPS = 30;
const INTRO = 105;
const LEAD = 8;
const GAP = 22;
const OUTRO = 120;

const ICONS: Record<string, LucideIcon> = {
  users: Users, graduation: GraduationCap, building: Building2, shield: ShieldCheck, clock: Clock3, star: Star, briefcase: Briefcase,
  calendar: CalendarDays, check: CheckCircle2, message: MessageCircle, video: Video, wallet: Wallet, user: User, sparkles: Sparkles,
  alert: AlertTriangle, gift: Gift, lock: Lock, phone: Phone, scale: Scale, book: BookOpen, target: Target, lightbulb: Lightbulb,
  heart: Heart, monitor: Monitor, wifi: Wifi, camera: Camera, mic: Mic, headphones: Headphones, battery: BatteryCharging, eye: Eye,
  hand: Hand, ban: Ban, file: FileText, flag: Flag, compass: Compass, list: List,
};

const ACCENTS: Record<string, [string, string]> = {
  blue: ["#3B82F6", "#1D4ED8"], mint: ["#10B981", "#047857"], coral: ["#FF7A59", "#EA580C"], sun: ["#FFC83D", "#F59E0B"],
  lilac: ["#8B7CF6", "#6D5BD0"], sky: ["#5CC8FF", "#2563EB"], navy: ["#3B82F6", "#1E3A5F"],
};

const NAVY = "#081422";
const WHITE = "#F8FAFC";

const T = {
  fr: { eyebrow: (n: number) => `Formation des tuteurs · Module ${n}`, outroTitle: "À vous de jouer !", outroSub: "Place aux pages interactives." },
  en: { eyebrow: (n: number) => `Tutor training · Module ${n}`, outroTitle: "Your turn!", outroSub: "Now on to the interactive pages." },
};

const sceneFrames = (s: Scene) => LEAD + Math.ceil(s.duration * FPS) + GAP;

export const calculateCapsuleMetadata: CalculateMetadataFunction<CapsuleProps> = async ({ props }) => {
  const manifest = (await (await fetch(staticFile(`capsules/${props.slug}/${props.locale}.json`))).json()) as Manifest;
  const total = INTRO + manifest.scenes.reduce((sum, s) => sum + sceneFrames(s), 0) + OUTRO;
  return { durationInFrames: total, props: { ...props, manifest } };
};

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");

// --- Backdrop -----------------------------------------------------------------

function Backdrop({ accent }: { accent: [string, string] }) {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const blob = (x: number, y: number, size: number, color: string, opacity: number) => (
    <div style={{ position: "absolute", left: x - size, top: y - size, width: size * 2, height: size * 2, background: `radial-gradient(closest-side, ${color} 0%, ${color}00 100%)`, opacity }} />
  );
  return (
    <AbsoluteFill style={{ background: `radial-gradient(120% 90% at 30% 20%, #10243C 0%, ${NAVY} 55%, #050D17 100%)`, overflow: "hidden" }}>
      {blob(420 + Math.sin(t * 0.35) * 120, 380 + Math.cos(t * 0.3) * 90, 760, accent[0], 0.32)}
      {blob(1500 + Math.cos(t * 0.27) * 140, 760 + Math.sin(t * 0.33) * 100, 820, "#2563EB", 0.22)}
      {blob(1250 + Math.sin(t * 0.21) * 160, 160 + Math.cos(t * 0.25) * 60, 520, "#10B981", 0.12)}
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(rgba(248,250,252,0.10) 1.4px, transparent 1.6px)",
          backgroundSize: "44px 44px",
          backgroundPosition: `${(t * 6) % 44}px ${(t * 3) % 44}px`,
        }}
      />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 100%)" }} />
    </AbsoluteFill>
  );
}

// --- Intro / outro ------------------------------------------------------------

function Intro({ m, locale, accent }: { m: Manifest; locale: Locale; accent: [string, string] }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logo = spring({ frame, fps, config: { damping: 18 } });
  const out = interpolate(frame, [INTRO - 14, INTRO], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const words = m.title.split(" ");
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: out, transform: `scale(${interpolate(out, [0, 1], [1.04, 1])})` }}>
      <Img src={staticFile("brand/logo-horizontal-dark.png")} style={{ height: 70, opacity: logo, transform: `translateY(${(1 - logo) * 20}px)`, marginBottom: 56 }} />
      <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 28, letterSpacing: 4, textTransform: "uppercase", color: accent[0], opacity: interpolate(frame, [10, 24], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" }) }}>
        {T[locale].eyebrow(m.number)}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 26px", maxWidth: 1500, marginTop: 22 }}>
        {words.map((w, i) => {
          const s = spring({ frame: frame - 18 - i * 4, fps, config: { damping: 16, mass: 0.7 } });
          return (
            <span key={i} style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 104, lineHeight: 1.1, color: WHITE, opacity: s, transform: `translateY(${(1 - s) * 50}px)`, display: "inline-block" }}>
              {w}
            </span>
          );
        })}
      </div>
      <div style={{ marginTop: 40, height: 8, borderRadius: 8, width: 260 * spring({ frame: frame - 36, fps, config: { damping: 20 } }), background: `linear-gradient(90deg, ${accent[0]}, ${accent[1]})` }} />
    </AbsoluteFill>
  );
}

function Outro({ locale, accent }: { locale: Locale; accent: [string, string] }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 15 } });
  const s2 = spring({ frame: frame - 10, fps, config: { damping: 18 } });
  const fade = interpolate(frame, [OUTRO - 24, OUTRO], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: fade }}>
      <div style={{ width: 150, height: 150, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: `linear-gradient(135deg, ${accent[0]}, ${accent[1]})`, transform: `scale(${s}) rotate(${(1 - s) * -30}deg)`, }}>
        <Check size={84} color={WHITE} strokeWidth={2.6} />
      </div>
      <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 96, color: WHITE, marginTop: 48, opacity: s2, transform: `translateY(${(1 - s2) * 30}px)` }}>{T[locale].outroTitle}</div>
      <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: 40, color: "rgba(248,250,252,0.75)", marginTop: 14, opacity: s2 }}>{T[locale].outroSub}</div>
      <Img src={staticFile("brand/logo-horizontal-dark.png")} style={{ position: "absolute", bottom: 70, height: 44, opacity: 0.8 * s2 }} />
    </AbsoluteFill>
  );
}

// --- Scene ----------------------------------------------------------------------

function Emblem({ icon, accent, total }: { icon: string; accent: [string, string]; total: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const Icon = ICONS[icon] ?? Sparkles;
  const enter = spring({ frame, fps, config: { damping: 13, mass: 0.9 } });
  const exit = interpolate(frame, [total - 12, total], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const float = Math.sin(frame / 22) * 8;
  const ripple = (offset: number) => {
    const p = ((frame + offset) % 75) / 75;
    return (
      <div key={offset} style={{ position: "absolute", inset: 0, margin: "auto", width: 320, height: 320, borderRadius: "50%", border: `3px solid ${accent[0]}`, opacity: (1 - p) * 0.45 * enter, transform: `scale(${1 + p * 0.9})` }} />
    );
  };
  return (
    <div style={{ position: "absolute", left: 210, top: 250, width: 620, height: 620, opacity: exit, transform: `translateY(${float}px) scale(${0.6 + enter * 0.4 - (1 - exit) * 0.1})` }}>
      <div style={{ position: "absolute", inset: -60, background: `radial-gradient(closest-side, ${accent[0]}55, ${accent[0]}00)` }} />
      {[0, 25, 50].map(ripple)}
      <div style={{ position: "absolute", inset: 0, margin: "auto", width: 470, height: 470, borderRadius: "50%", border: "2px dashed rgba(248,250,252,0.16)", transform: `rotate(${frame * 0.4}deg)` }}>
        {[0, 120, 240].map((a) => (
          <div key={a} style={{ position: "absolute", left: 235 + Math.cos((a * Math.PI) / 180) * 235 - 9, top: 235 + Math.sin((a * Math.PI) / 180) * 235 - 9, width: 18, height: 18, borderRadius: "50%", background: a === 0 ? accent[0] : "rgba(248,250,252,0.55)" }} />
        ))}
      </div>
      <div
        style={{
          position: "absolute", inset: 0, margin: "auto", width: 320, height: 320, borderRadius: "50%",
          background: `linear-gradient(145deg, ${accent[0]} 0%, ${accent[1]} 100%)`,
          boxShadow: "inset 0 2px 0 rgba(255,255,255,0.35)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
      >
        <div style={{ transform: `scale(${enter}) rotate(${(1 - enter) * -25}deg)` }}>
          <Icon size={150} color={WHITE} strokeWidth={1.8} />
        </div>
      </div>
    </div>
  );
}

function Narration({ scene, index, count, accent, total, extra, locale }: { scene: Scene; index: number; count: number; accent: [string, string]; total: number; extra?: SceneExtra; locale: Locale }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = (frame - LEAD) / FPS;
  const enter = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const exit = interpolate(frame, [total - 12, total], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const size = scene.line.length > 170 ? 48 : scene.line.length > 120 ? 54 : 60;

  // Cue each chip on the first matching spoken word, in order.
  const chips = extra?.chips[locale] ?? [];
  let from = 0;
  const cues = chips.map((chip) => {
    const at = scene.words.findIndex((w, i) => i >= from && norm(w.text).includes(norm(chip.cue)));
    if (at >= 0) from = at + 1;
    return at >= 0 ? scene.words[at].start : null;
  });

  return (
    <div style={{ position: "absolute", left: 930, top: 0, bottom: 0, width: 830, display: "flex", flexDirection: "column", justifyContent: "center", opacity: enter * exit, transform: `translateX(${(1 - enter) * 40}px)` }}>
      <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 26, letterSpacing: 3, color: accent[0], marginBottom: 26 }}>
        {String(index + 1).padStart(2, "0")} <span style={{ color: "rgba(248,250,252,0.35)" }}>/ {String(count).padStart(2, "0")}</span>
      </div>
      <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: size, lineHeight: 1.28, color: WHITE, display: "flex", flexWrap: "wrap", gap: `0 ${size * 0.26}px` }}>
        {scene.words.map((w, i) => {
          const spoken = interpolate(t, [w.start - 0.05, w.start + 0.12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const active = t >= w.start && t < w.end;
          return (
            <span key={i} style={{ opacity: 0.26 + spoken * 0.74, color: active ? "#FFFFFF" : undefined, borderBottom: `4px solid ${active ? accent[0] : "transparent"}` }}>
              {w.text}
            </span>
          );
        })}
      </div>
      {chips.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: extra?.style === "steps" ? 0 : 16, marginTop: 44 }}>
          {chips.map((chip, i) => {
            const steps = extra?.style === "steps";
            const startFrame = cues[i] === null ? 30 + i * 12 : LEAD + Math.round(cues[i]! * FPS) - 4;
            const s = spring({ frame: frame - startFrame, fps, config: { damping: 14, mass: 0.7 } });
            const pill = (
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: steps ? "12px 18px" : "14px 26px", borderRadius: 999, background: "rgba(248,250,252,0.08)", border: `2px solid ${accent[0]}88`, fontFamily: BODY, fontWeight: 600, fontSize: steps ? 25 : 30, color: WHITE, opacity: s, transform: `translateY(${(1 - s) * 24}px) scale(${0.85 + s * 0.15})` }}>
                <div style={{ width: 30, height: 30, borderRadius: "50%", background: accent[0], display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {extra?.style === "steps" ? <span style={{ fontSize: 17, fontWeight: 700 }}>{i + 1}</span> : <Check size={18} color={WHITE} strokeWidth={3} />}
                </div>
                {chip.label}
              </div>
            );
            return (
              <div key={i} style={{ display: "flex", alignItems: "center" }}>
                {steps && i > 0 && <div style={{ width: 18, height: 3, background: accent[0], opacity: s, transform: `scaleX(${s})`, transformOrigin: "left" }} />}
                {pill}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Progress({ manifest, accent }: { manifest: Manifest; accent: [string, string] }) {
  const frame = useCurrentFrame();
  let start = INTRO;
  return (
    <div style={{ position: "absolute", left: 210, right: 160, bottom: 70, display: "flex", gap: 10 }}>
      {manifest.scenes.map((s, i) => {
        const len = sceneFrames(s);
        const p = interpolate(frame, [start, start + len], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        start += len;
        return (
          <div key={i} style={{ flex: 1, height: 6, borderRadius: 6, background: "rgba(248,250,252,0.12)", overflow: "hidden" }}>
            <div style={{ width: `${p * 100}%`, height: "100%", background: `linear-gradient(90deg, ${accent[1]}, ${accent[0]})` }} />
          </div>
        );
      })}
    </div>
  );
}

export function Capsule({ locale, manifest }: CapsuleProps) {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  if (!manifest) return <AbsoluteFill style={{ background: NAVY }} />;
  const accent = ACCENTS[manifest.accent] ?? ACCENTS.blue;
  const extras = CAPSULE_EXTRAS[manifest.slug] ?? {};
  const bodyEnd = durationInFrames - OUTRO;

  // Music sits under the voice and swells a little on the title and the ending.
  const musicVolume = (f: number) =>
    interpolate(f, [0, 20, INTRO - 20, INTRO + 10, bodyEnd - 5, bodyEnd + 20, durationInFrames - 30, durationInFrames], [0, 0.3, 0.3, 0.11, 0.11, 0.3, 0.3, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  let cursor = INTRO;
  const sequences = manifest.scenes.map((scene, i) => {
    const len = sceneFrames(scene);
    const from = cursor;
    cursor += len;
    return (
      <Sequence key={i} from={from} durationInFrames={len} name={`Scene ${i + 1}`}>
        <Emblem icon={scene.icon} accent={accent} total={len} />
        <Narration scene={scene} index={i} count={manifest.scenes.length} accent={accent} total={len} extra={extras[i]} locale={locale} />
        <Sequence from={LEAD}>
          <Audio src={staticFile(scene.audio)} />
        </Sequence>
      </Sequence>
    );
  });

  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Backdrop accent={accent} />
      {manifest.music && <Audio src={staticFile(manifest.music)} volume={musicVolume} />}
      <Sequence durationInFrames={INTRO} name="Intro">
        <Intro m={manifest} locale={locale} accent={accent} />
      </Sequence>
      {sequences}
      {frame >= INTRO && frame < bodyEnd && <Progress manifest={manifest} accent={accent} />}
      <Sequence from={bodyEnd} durationInFrames={OUTRO} name="Outro">
        <Outro locale={locale} accent={accent} />
      </Sequence>
    </AbsoluteFill>
  );
}
