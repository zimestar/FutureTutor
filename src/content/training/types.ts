/**
 * TUTOR-TRAINING2 — interactive tutor training content (lot 3), bilingual.
 * Source scripts: docs/training/module-*.md. Every rule taught points to the
 * Tutor Independent Service Provider Agreement (§n) or real platform
 * behaviour; nothing here creates a new rule.
 */
export interface L {
  fr: string;
  en: string;
}

export const l = (fr: string, en: string): L => ({ fr, en });

export type TrainingIcon =
  | "users" | "graduation" | "building" | "shield" | "clock" | "star" | "briefcase" | "calendar" | "check"
  | "message" | "video" | "wallet" | "user" | "sparkles" | "alert" | "gift" | "lock" | "phone" | "scale"
  | "book" | "target" | "lightbulb" | "heart" | "monitor" | "wifi" | "camera" | "mic" | "headphones"
  | "battery" | "eye" | "hand" | "ban" | "file" | "flag" | "compass" | "list";

export type TrainingInteraction =
  /** Tap each tile to reveal its explanation. */
  | { type: "reveal"; items: { icon: TrainingIcon; title: L; body: L }[] }
  /** Cards to flip (front → back). */
  | { type: "flip"; cards: { icon: TrainingIcon; front: L; back: L }[] }
  /** Tabs, one panel at a time. */
  | { type: "tabs"; tabs: { label: L; body: L }[] }
  /** Sort each statement into one of two buckets; feedback on every choice. */
  | { type: "sort"; buckets: [L, L]; items: { text: L; bucket: 0 | 1 }[] }
  /** A clickable, numbered sequence. */
  | { type: "steps"; steps: { title: L; body: L }[] }
  /** A checklist the tutor ticks themself. */
  | { type: "checklist"; items: { icon: TrainingIcon; text: L }[] }
  /** A single highlighted rule. */
  | { type: "callout"; icon: TrainingIcon; tone: "blue" | "coral" | "mint" | "sun"; title: L; body: L };

export interface TrainingPage {
  title: L;
  /** One-line instruction above the interaction ("Select each tab."). */
  instruction?: L;
  intro?: L;
  interaction: TrainingInteraction;
  /** Agreement references shown discreetly, e.g. "§45". */
  refs?: string;
}

export interface TrainingChoice {
  text: L;
  correct: boolean;
  feedback?: L;
}

export interface TrainingScenario {
  /** Who / what happens, e.g. "Mélanie, 14, asks for your number." */
  situation: L;
  choices: TrainingChoice[];
}

export interface TrainingQuestion {
  id: string;
  question: L;
  choices: TrainingChoice[];
}

export interface TrainingCapsuleScene {
  /** What the animation shows (kept for the video renderer, not displayed). */
  visual: string;
  icon: TrainingIcon;
  line: L;
}

export interface TrainingModuleContent {
  slug: string;
  number: number;
  title: L;
  summary: L;
  minutes: number;
  accent: "blue" | "mint" | "coral" | "sun" | "lilac" | "sky" | "navy";
  /** Percentage of check questions to get right to complete the module. */
  passPercent: number;
  capsule: { scenes: TrainingCapsuleScene[] };
  pages: TrainingPage[];
  scenarios: TrainingScenario[];
  check: TrainingQuestion[];
}

export const pick = (value: L, locale: string) => (locale === "fr" ? value.fr : value.en);
