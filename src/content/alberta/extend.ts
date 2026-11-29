import type { LibraryChapter, LibraryCourse } from "@/content/library";
import type { Pair } from "@/content/librarySheetBuilder";

/**
 * LIBRARY-4 — completes existing courses without rewriting them: each
 * addition goes into the strand with the same English title, or into a new
 * strand placed after the existing ones.
 */
export interface StrandAddition {
  strand: Pair;
  chapters: LibraryChapter[];
}

export type CourseAdditions = Record<string, StrandAddition[]>;

export function extendCourse(course: LibraryCourse, additions: StrandAddition[] | undefined): LibraryCourse {
  if (!additions?.length) return course;
  const strands = course.strands.map((s) => ({ ...s, chapters: [...s.chapters] }));
  for (const addition of additions) {
    const existing = strands.find((s) => s.title.en === addition.strand[1]);
    if (existing) existing.chapters.push(...addition.chapters);
    else strands.push({ title: { fr: addition.strand[0], en: addition.strand[1] }, chapters: [...addition.chapters] });
  }
  return { ...course, strands };
}

/** Merges several addition maps (one per content file). */
export function mergeAdditions(...maps: CourseAdditions[]): CourseAdditions {
  const merged: CourseAdditions = {};
  for (const map of maps) for (const [slug, list] of Object.entries(map)) merged[slug] = [...(merged[slug] ?? []), ...list];
  return merged;
}
