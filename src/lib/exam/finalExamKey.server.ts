import "server-only";
import { createHmac, timingSafeEqual } from "crypto";
import { FINAL_EXAM_BANK, FINAL_EXAM_DRAW, FINAL_EXAM_MIN_SAFETY, FINAL_EXAM_PASSING_SCORE } from "./finalExamBank";

/**
 * TUTOR-TRAINING2 — server-only answer key and draw signing for the final
 * exam. The bank authors the correct option first ("a"); options are shuffled
 * for display and graded by id, so position never gives the answer away.
 * The drawn question set is signed so a candidate can't submit a different,
 * easier set than the one they were given.
 */
const ANSWER_KEY: Record<string, string> = Object.fromEntries(FINAL_EXAM_BANK.map((x) => [x.id, "a"]));

function secret(): string {
  const value = process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET;
  if (!value) throw new Error("AUTH_SECRET is not configured");
  return value;
}

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(`final-exam:${payload}`).digest("base64url");
}

/** Token binding a drawn set to one tutor profile. */
export function signFinalExamDraw(tutorProfileId: string, ids: string[]): string {
  const payload = Buffer.from(JSON.stringify({ t: tutorProfileId, q: ids })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function verifyFinalExamDraw(token: string, tutorProfileId: string): string[] | null {
  const [payload, mac] = token.split(".");
  if (!payload || !mac) return null;
  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(mac);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString()) as { t: string; q: string[] };
    if (data.t !== tutorProfileId || !Array.isArray(data.q) || data.q.length !== FINAL_EXAM_DRAW) return null;
    const known = new Set(FINAL_EXAM_BANK.map((x) => x.id));
    if (!data.q.every((id) => known.has(id)) || new Set(data.q).size !== data.q.length) return null;
    const safety = data.q.filter((id) => FINAL_EXAM_BANK.find((x) => x.id === id)?.module === 2).length;
    return safety >= FINAL_EXAM_MIN_SAFETY ? data.q : null;
  } catch {
    return null;
  }
}

export function scoreFinalExam(ids: string[], answers: Record<string, string>): { score: number; passed: boolean } {
  const correct = ids.filter((id) => answers[id] === ANSWER_KEY[id]).length;
  const score = Math.round((correct / ids.length) * 100);
  return { score, passed: score >= FINAL_EXAM_PASSING_SCORE };
}
