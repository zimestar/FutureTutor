import { describe, expect, it } from "vitest";
import { TRAINING_MODULES, scoreTrainingCheck, type L } from "./index";

function walkStrings(value: unknown, visit: (l: L, path: string) => void, path = "") {
  if (value && typeof value === "object") {
    if ("fr" in value && "en" in value && typeof (value as L).fr === "string") {
      visit(value as L, path);
      return;
    }
    for (const [key, child] of Object.entries(value)) walkStrings(child, visit, `${path}.${key}`);
  }
}

describe("TUTOR-TRAINING2 — training content integrity", () => {
  it("has the seven modules, numbered 0–6, with unique slugs", () => {
    expect(TRAINING_MODULES.map((m) => m.number)).toEqual([0, 1, 2, 3, 4, 5, 6]);
    expect(new Set(TRAINING_MODULES.map((m) => m.slug)).size).toBe(7);
  });

  it("every text exists in French and English", () => {
    for (const module of TRAINING_MODULES) {
      walkStrings(module, (text, path) => {
        expect(text.fr.trim(), `${module.slug}${path}.fr`).not.toBe("");
        expect(text.en.trim(), `${module.slug}${path}.en`).not.toBe("");
      });
    }
  });

  it("every check question and scenario has exactly one correct choice, and ids are unique", () => {
    const ids = new Set<string>();
    for (const module of TRAINING_MODULES) {
      expect(module.check.length, module.slug).toBeGreaterThan(0);
      expect(module.pages.length, module.slug).toBeGreaterThan(0);
      for (const q of module.check) {
        expect(ids.has(q.id), q.id).toBe(false);
        ids.add(q.id);
        expect(q.choices.filter((c) => c.correct).length, q.id).toBe(1);
      }
      for (const s of module.scenarios) expect(s.choices.filter((c) => c.correct).length, `${module.slug} scenario`).toBe(1);
    }
  });

  it("child safety requires a perfect check; scoring follows each module's pass mark", () => {
    const safety = TRAINING_MODULES.find((m) => m.slug === "safety")!;
    expect(safety.passPercent).toBe(100);
    const allRight = Object.fromEntries(safety.check.map((q) => [q.id, q.choices.findIndex((c) => c.correct)]));
    expect(scoreTrainingCheck(safety, allRight)).toEqual({ correct: safety.check.length, total: safety.check.length, passed: true });
    const oneWrong = { ...allRight, [safety.check[0].id]: safety.check[0].choices.findIndex((c) => !c.correct) };
    expect(scoreTrainingCheck(safety, oneWrong).passed).toBe(false);

    const platform = TRAINING_MODULES.find((m) => m.slug === "platform")!;
    const fourOfFive = Object.fromEntries(platform.check.map((q, i) => [q.id, i === 0 ? q.choices.findIndex((c) => !c.correct) : q.choices.findIndex((c) => c.correct)]));
    expect(scoreTrainingCheck(platform, fourOfFive).passed).toBe(true);
    expect(scoreTrainingCheck(platform, {}).passed).toBe(false);
  });
});
