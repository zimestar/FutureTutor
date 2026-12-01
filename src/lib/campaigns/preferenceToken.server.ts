import "server-only";
import { createHmac, timingSafeEqual } from "crypto";

/**
 * CAMPAIGNS1 — signed, login-free link to a person's email preferences
 * (one-click unsubscribe). Carries the user id and, when it comes from a
 * campaign, that campaign's id so the unsubscribe is attributed to it.
 */
function secret(): string {
  const value = process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET;
  if (!value) throw new Error("AUTH_SECRET is not configured");
  return value;
}

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(`email-preferences:${payload}`).digest("base64url");
}

export function createPreferenceToken(userId: string, campaignId?: string | null): string {
  const payload = Buffer.from(JSON.stringify({ u: userId, c: campaignId ?? null })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function readPreferenceToken(token: string | null | undefined): { userId: string; campaignId: string | null } | null {
  if (!token || token.length > 500) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { u?: unknown; c?: unknown };
    if (typeof parsed.u !== "string" || !parsed.u) return null;
    return { userId: parsed.u, campaignId: typeof parsed.c === "string" ? parsed.c : null };
  } catch {
    return null;
  }
}
