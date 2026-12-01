"use server";

import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { pushSubscriptionInputSchema, removePushSubscription, savePushSubscription, sendPushToUser, webPushPublicKey } from "@/services/webPush";

/** PUSH1 — the signed-in user turns push notifications on/off for this device. */
export type PushActionResult = { ok: true } | { ok: false; error: "unauthenticated" | "invalid" | "unexpected" };

export async function savePushSubscriptionAction(subscription: unknown, locale: string): Promise<PushActionResult> {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return { ok: false, error: "unauthenticated" };
  const parsed = pushSubscriptionInputSchema.safeParse(subscription);
  if (!parsed.success) return { ok: false, error: "invalid" };
  try {
    const userAgent = (await headers()).get("user-agent");
    await savePushSubscription(userId, parsed.data, { userAgent, locale: locale === "en" ? "en" : "fr" });
    return { ok: true };
  } catch (error) {
    console.error("[web-push] save failed", error instanceof Error ? error.message : String(error));
    return { ok: false, error: "unexpected" };
  }
}

export async function removePushSubscriptionAction(endpoint: unknown): Promise<PushActionResult> {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return { ok: false, error: "unauthenticated" };
  if (typeof endpoint !== "string" || endpoint.length > 2048) return { ok: false, error: "invalid" };
  await removePushSubscription(userId, endpoint);
  return { ok: true };
}

/** The VAPID public key (not a secret); null when push is not configured. */
export async function getPushPublicKeyAction(): Promise<string | null> {
  const session = await auth();
  if (!session?.user?.id) return null;
  return webPushPublicKey();
}

const lastTestAt = new Map<string, number>();

export async function sendTestPushAction(locale: string): Promise<{ ok: boolean; sent: number }> {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return { ok: false, sent: 0 };
  // One test per 20 seconds per user and server instance.
  const last = lastTestAt.get(userId) ?? 0;
  if (Date.now() - last < 20_000) return { ok: false, sent: 0 };
  lastTestAt.set(userId, Date.now());
  const fr = locale !== "en";
  const { sent } = await sendPushToUser(userId, {
    title: fr ? "Notifications activées" : "Notifications are on",
    body: fr ? "Vous recevrez ici vos réservations, rappels de séance et messages." : "You'll get your bookings, session reminders and messages here.",
    url: `/${fr ? "fr" : "en"}/notifications`,
    tag: "push-test",
  });
  return { ok: sent > 0, sent };
}
