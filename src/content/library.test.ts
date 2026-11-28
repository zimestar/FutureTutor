import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { countSheets, getLibraryChapter, getLibraryCourse, libraryProvinces } from "@/content/library";

describe("LIBRARY-1 — curriculum library content", () => {
  const available = libraryProvinces.filter((p) => p.available);

  it("only lists provinces with real courses as available", () => {
    for (const province of libraryProvinces) {
      expect(province.available).toBe(province.courses.length > 0);
    }
  });

  it("links every course to its official provincial source", () => {
    for (const province of available) {
      for (const course of province.courses) {
        expect(course.officialUrl).toMatch(/^https:\/\/curriculum\.learnalberta\.ca\//);
        expect(course.officialStatus.fr.length).toBeGreaterThan(0);
        expect(course.officialStatus.en.length).toBeGreaterThan(0);
      }
    }
  });

  it("uses unique chapter slugs within a course and resolves every chapter", () => {
    for (const province of available) {
      for (const course of province.courses) {
        const slugs = course.strands.flatMap((s) => s.chapters.map((c) => c.slug));
        expect(new Set(slugs).size).toBe(slugs.length);
        for (const slug of slugs) expect(getLibraryChapter(province.slug, course.slug, slug)).toBeDefined();
      }
    }
  });

  it("gives every sheet bilingual text, worked examples and practice with answers", () => {
    for (const province of available) {
      for (const course of province.courses) {
        for (const chapter of course.strands.flatMap((s) => s.chapters)) {
          const sheet = chapter.sheet;
          if (!sheet) continue;
          expect(sheet.examples.length).toBeGreaterThanOrEqual(2);
          expect(sheet.practice.length).toBeGreaterThanOrEqual(5);
          for (const text of [sheet.summary, ...sheet.mustKnow, ...sheet.explanation, ...sheet.commonMistakes, ...sheet.parentTips, ...sheet.practice.flatMap((p) => [p.question, p.answer])]) {
            expect(text.fr.trim().length).toBeGreaterThan(0);
            expect(text.en.trim().length).toBeGreaterThan(0);
          }
        }
      }
    }
  });

  it("keeps draft sheets out of search engines (index only when reviewed)", () => {
    const page = readFileSync("src/app/[locale]/resources/library/[province]/[course]/[chapter]/page.tsx", "utf8");
    expect(page).toContain('const index = found.chapter.sheet?.reviewStatus === "reviewed";');
    expect(page).toContain('sheet.reviewStatus === "draft"');
  });

  it("covers every grade from 1 to 12 in every core subject (LIBRARY-3)", () => {
    const alberta = libraryProvinces.find((p) => p.slug === "alberta")!;
    for (let grade = 1; grade <= 12; grade++) {
      const subjects = new Set(alberta.courses.filter((c) => c.grade === grade).map((c) => c.subject));
      for (const core of ["math", "english", "french", "social"] as const) expect(subjects.has(core), `grade ${grade} ${core}`).toBe(true);
      expect(subjects.has("science") || (subjects.has("biology") && subjects.has("chemistry") && subjects.has("physics")), `grade ${grade} science`).toBe(true);
    }
    for (const slug of ["biology-30", "chemistry-30", "physics-30", "math-30-1", "math-31", "english-30-1", "french-30-1", "social-30-1"]) expect(getLibraryCourse("alberta", slug)).toBeDefined();
  });

  it("ships a sheet for every chapter, with unique course slugs", () => {
    const alberta = libraryProvinces.find((p) => p.slug === "alberta")!;
    const slugs = alberta.courses.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const course of alberta.courses) {
      const chapters = course.strands.flatMap((s) => s.chapters);
      expect(chapters.length, course.slug).toBeGreaterThan(0);
      expect(countSheets(course), course.slug).toBe(chapters.length);
    }
  });

  it("writes English text with English number formats (no decimal commas)", () => {
    const offenders: string[] = [];
    for (const course of libraryProvinces.flatMap((p) => p.courses)) {
      for (const chapter of course.strands.flatMap((s) => s.chapters)) {
        const sheet = chapter.sheet!;
        const texts = [sheet.summary, ...sheet.mustKnow, ...sheet.explanation, ...sheet.commonMistakes, ...sheet.parentTips, ...sheet.examples.flatMap((e) => [e.problem, e.answer, ...e.steps]), ...sheet.practice.flatMap((p) => [p.question, p.answer])];
        for (const text of texts) if (/\d,\d{1,2}(?!\d)/.test(text.en)) offenders.push(`${course.slug}/${chapter.slug}: ${text.en}`);
      }
    }
    expect(offenders).toEqual([]);
  });
});
