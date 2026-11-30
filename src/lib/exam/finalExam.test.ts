import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
process.env.AUTH_SECRET = process.env.AUTH_SECRET ?? "test-secret-for-final-exam";
const { FINAL_EXAM_BANK, drawFinalExam, localiseFinalExam } = await import("./finalExamBank");
const { signFinalExamDraw, verifyFinalExamDraw, scoreFinalExam } = await import("./finalExamKey.server");

describe("TUTOR-TRAINING2 — final exam bank", () => {
  it("has 40 bilingual questions with unique ids", () => {
    expect(FINAL_EXAM_BANK).toHaveLength(40);
    expect(new Set(FINAL_EXAM_BANK.map((q) => q.id)).size).toBe(40);
    for (const q of FINAL_EXAM_BANK) {
      expect(q.text.fr && q.text.en).toBeTruthy();
      expect(q.options.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("draws 20 distinct questions with at least 6 on child safety, every time", () => {
    for (let i = 0; i < 200; i++) {
      const ids = drawFinalExam();
      expect(ids).toHaveLength(20);
      expect(new Set(ids).size).toBe(20);
      expect(ids.filter((id) => FINAL_EXAM_BANK.find((q) => q.id === id)!.module === 2).length).toBeGreaterThanOrEqual(6);
    }
    expect(localiseFinalExam(drawFinalExam(), "fr")[0].text).toMatch(/\S/);
  });

  it("only accepts the signed draw of the same tutor, untampered", () => {
    const ids = drawFinalExam();
    const token = signFinalExamDraw("tutor-1", ids);
    expect(verifyFinalExamDraw(token, "tutor-1")).toEqual(ids);
    expect(verifyFinalExamDraw(token, "tutor-2")).toBeNull();
    const [payload, mac] = token.split(".");
    const swapped = Buffer.from(JSON.stringify({ t: "tutor-1", q: [...ids.slice(1), ids[0] === "x40" ? "x39" : "x40"] })).toString("base64url");
    expect(verifyFinalExamDraw(`${swapped}.${mac}`, "tutor-1")).toBeNull();
    expect(verifyFinalExamDraw(`${payload}.x${mac.slice(1)}`, "tutor-1")).toBeNull();
  });

  it("passes at 80 % (16/20), fails below", () => {
    const ids = drawFinalExam();
    const answers = Object.fromEntries(ids.map((id, i) => [id, i < 16 ? "a" : "b"]));
    expect(scoreFinalExam(ids, answers)).toEqual({ score: 80, passed: true });
    const fewer = Object.fromEntries(ids.map((id, i) => [id, i < 15 ? "a" : "b"]));
    expect(scoreFinalExam(ids, fewer).passed).toBe(false);
  });
});
