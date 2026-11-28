import type { LibraryChapter, LibraryCourse, LibrarySheet, LibrarySubject } from "@/content/library";

/**
 * LIBRARY-2 — compact builder for library sheets. Every text is a
 * [français, English] pair; French uses decimal commas and spaced thousands,
 * English uses decimal points. New sheets start as drafts until a tutor
 * reviews them.
 */
export type Pair = readonly [fr: string, en: string];

export interface SheetSpec {
  summary: Pair;
  mustKnow: Pair[];
  explanation: Pair[];
  examples: { problem: Pair; steps: Pair[]; answer: Pair }[];
  mistakes: Pair[];
  /** [question, answer] */
  practice: [Pair, Pair][];
  tips: Pair[];
}

const l = ([fr, en]: Pair) => ({ fr, en });

export function sheet(spec: SheetSpec): LibrarySheet {
  return {
    reviewStatus: "draft",
    summary: l(spec.summary),
    mustKnow: spec.mustKnow.map(l),
    explanation: spec.explanation.map(l),
    examples: spec.examples.map((e) => ({ problem: l(e.problem), steps: e.steps.map(l), answer: l(e.answer) })),
    commonMistakes: spec.mistakes.map(l),
    practice: spec.practice.map(([q, a]) => ({ question: l(q), answer: l(a) })),
    parentTips: spec.tips.map(l),
  };
}

/** Same text in both languages (pure math notation). */
export const same = (text: string): Pair => [text, text];

/* ------------------------------------------------------------------ */
/* LIBRARY-3 — compact course builders for the full Grade 1–12 library */
/* ------------------------------------------------------------------ */

/** A chapter with its sheet: slug, [title], [goal], sheet spec. */
export function chapter(slug: string, title: Pair, goal: Pair, spec?: SheetSpec): LibraryChapter {
  return { slug, title: l(title), goal: l(goal), sheet: spec ? sheet(spec) : undefined };
}

export interface CourseSpec {
  slug: string;
  subject: LibrarySubject;
  grade: number;
  title: Pair;
  level: Pair;
  officialName: Pair;
  officialStatus: Pair;
  officialUrl: string;
  strands: { title: Pair; chapters: LibraryChapter[] }[];
}

export function course(spec: CourseSpec): LibraryCourse {
  return { ...spec, title: l(spec.title), level: l(spec.level), officialName: l(spec.officialName), officialStatus: l(spec.officialStatus), strands: spec.strands.map((s) => ({ title: l(s.title), chapters: s.chapters })) };
}

/** Grade label pair: 1 -> ["1re année", "Grade 1"]. */
export function gradeLevel(grade: number): Pair {
  return [`${grade}${grade === 1 ? "re" : "e"} année`, `Grade ${grade}`];
}

export const LEARNALBERTA_HOME = "https://curriculum.learnalberta.ca/curriculum/en";
export const LEARNALBERTA_MATH = "https://curriculum.learnalberta.ca/curriculum/en/area/MAT";
