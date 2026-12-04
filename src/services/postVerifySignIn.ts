import { createHash, randomBytes } from "node:crypto";
import { db } from "@/lib/db";

/**
 * ONBOARD1 — signs a person in right after they confirm their email, so they
 * land in their account instead of on "Account activated — now log in".
 *
 * The verify-email Server Action issues a single-use token (only its SHA-256
 * hash is stored, in VerificationToken, for 10 minutes) and immediately
 * redeems it itself through the "post-verify" Credentials provider. The raw
 * token never leaves the server. Redeeming deletes the row first, so a token
 * can never sign anyone in twice; an expired, unknown or foreign token, a
 * deactivated account or an unverified email all return null.
 */
const IDENTIFIER_PREFIX = "post-verify-login:";
const TTL_MS = 10 * 60 * 1000;

const hash = (raw: string) => createHash("sha256").update(raw).digest("hex");

export async function issuePostVerifySignInToken(userId: string, now: Date = new Date()): Promise<string> {
  const raw = randomBytes(32).toString("base64url");
  await db.verificationToken.create({
    data: { identifier: `${IDENTIFIER_PREFIX}${userId}`, token: hash(raw), expires: new Date(now.getTime() + TTL_MS) },
  });
  return raw;
}

export async function consumePostVerifySignInToken(raw: unknown, now: Date = new Date()) {
  if (typeof raw !== "string" || raw.length < 32 || raw.length > 128) return null;
  const tokenHash = hash(raw);
  const row = await db.verificationToken.findUnique({ where: { token: tokenHash } });
  if (!row || !row.identifier.startsWith(IDENTIFIER_PREFIX)) return null;
  const consumed = await db.verificationToken.deleteMany({ where: { identifier: row.identifier, token: tokenHash } });
  if (consumed.count === 0 || row.expires.getTime() < now.getTime()) return null;

  const user = await db.user.findUnique({
    where: { id: row.identifier.slice(IDENTIFIER_PREFIX.length) },
    select: { id: true, name: true, email: true, role: true, deactivatedAt: true, emailVerified: true },
  });
  if (!user || user.deactivatedAt || !user.emailVerified) return null;
  return { id: user.id, name: user.name, email: user.email, role: user.role };
}
