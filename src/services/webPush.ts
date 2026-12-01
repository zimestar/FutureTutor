import "server-only";
import webpush from "web-push";
import { z } from "zod";

import { db } from "@/lib/db";
import { localizeNotification, type NotificationLocale } from "@/lib/notificationLocalization";
import { resolveNotificationLink } from "@/lib/notificationPresentation";

/**
 * PUSH1 — web push notifications for the installed site (iOS 16.4+ once added
 * to the home screen, Android, desktop browsers).
 *
 * Every in-app Notification is also pushed to the user's subscribed devices:
 * notifyUser schedules a dispatch right after the response (next/server
 * `after`), and the 15-minute cron sweep picks up anything that missed it.
 * Only notifications younger than PUSH_MAX_AGE_MS are pushed, and only to
 * devices subscribed before the notification was created, so turning push on
 * never replays an old backlog.
 *
 * Disabled (silently, nothing claimed) when the VAPID keys are not configured.
 */

const PUSH_MAX_AGE_MS = 60 * 60 * 1000;
const MAX_FAILURES = 5;
const URGENT_PREFIXES = ["quickmatch.", "session.", "booking.", "message."];

type VapidConfig = { publicKey: string; privateKey: string; subject: string };

function vapidConfig(): VapidConfig | null {
  const publicKey = process.env.VAPID_PUBLIC_KEY?.trim();
  const privateKey = process.env.VAPID_PRIVATE_KEY?.trim();
  const subject = process.env.VAPID_SUBJECT?.trim() || "mailto:support@futuretutor.ca";
  if (!publicKey || !privateKey) return null;
  return { publicKey, privateKey, subject };
}

/** Public key handed to the browser; null when push is not configured. */
export function webPushPublicKey(): string | null {
  return vapidConfig()?.publicKey ?? null;
}

export const pushSubscriptionInputSchema = z.object({
  endpoint: z
    .string()
    .url()
    .max(2048)
    .refine((value) => value.startsWith("https://"), "https endpoint required"),
  keys: z.object({
    p256dh: z.string().min(16).max(512),
    auth: z.string().min(8).max(256),
  }),
});
export type PushSubscriptionInput = z.infer<typeof pushSubscriptionInputSchema>;

/**
 * Saves (or re-assigns) a device. An endpoint belongs to one browser profile;
 * when another account signs in on the same device, the endpoint moves to it.
 */
export async function savePushSubscription(
  userId: string,
  input: PushSubscriptionInput,
  options: { userAgent?: string | null; locale: NotificationLocale },
): Promise<void> {
  const data = {
    userId,
    p256dh: input.keys.p256dh,
    auth: input.keys.auth,
    userAgent: options.userAgent?.slice(0, 300) ?? null,
    locale: options.locale,
    failureCount: 0,
  };
  await db.pushSubscription.upsert({
    where: { endpoint: input.endpoint },
    create: { endpoint: input.endpoint, ...data },
    update: data,
  });
}

export async function removePushSubscription(userId: string, endpoint: string): Promise<void> {
  await db.pushSubscription.deleteMany({ where: { userId, endpoint } });
}

export async function countPushSubscriptions(userId: string): Promise<number> {
  return db.pushSubscription.count({ where: { userId } });
}

export type PushPayload = { title: string; body: string; url: string; tag?: string };

type SubscriptionRow = { id: string; endpoint: string; p256dh: string; auth: string };

async function deliver(config: VapidConfig, sub: SubscriptionRow, payload: PushPayload, urgent: boolean): Promise<boolean> {
  try {
    await webpush.sendNotification(
      { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
      JSON.stringify(payload),
      {
        vapidDetails: { subject: config.subject, publicKey: config.publicKey, privateKey: config.privateKey },
        TTL: 12 * 60 * 60,
        urgency: urgent ? "high" : "normal",
        timeout: 10_000,
      },
    );
    await db.pushSubscription.update({ where: { id: sub.id }, data: { lastSuccessAt: new Date(), failureCount: 0 } });
    return true;
  } catch (error) {
    const statusCode = (error as { statusCode?: number }).statusCode;
    if (statusCode === 404 || statusCode === 410) {
      // The browser dropped this subscription (permission revoked, app removed).
      await db.pushSubscription.deleteMany({ where: { id: sub.id } });
      return false;
    }
    const updated = await db.pushSubscription
      .update({ where: { id: sub.id }, data: { failureCount: { increment: 1 } }, select: { failureCount: true } })
      .catch(() => null);
    if (updated && updated.failureCount >= MAX_FAILURES) await db.pushSubscription.deleteMany({ where: { id: sub.id } });
    console.error("[web-push] delivery failed", statusCode ?? (error instanceof Error ? error.message : String(error)));
    return false;
  }
}

/** Sends one payload to every device of a user (used by the "send a test" button). */
export async function sendPushToUser(userId: string, payload: PushPayload): Promise<{ sent: number }> {
  const config = vapidConfig();
  if (!config) return { sent: 0 };
  const subs = await db.pushSubscription.findMany({ where: { userId } });
  const results = await Promise.all(subs.map((sub) => deliver(config, sub, payload, true)));
  return { sent: results.filter(Boolean).length };
}

function notificationUrl(locale: NotificationLocale, type: string, metadata: unknown): string {
  const href = resolveNotificationLink(type, metadata) ?? "/notifications";
  return `/${locale}${href}`;
}

/**
 * Pushes recent, not-yet-pushed notifications. Each notification is claimed
 * atomically (pushedAt null -> now) before sending, so concurrent dispatches
 * (several `after` callbacks, the cron sweep) never push it twice.
 */
export async function dispatchPendingPushNotifications(options: { limit?: number; now?: Date } = {}): Promise<{ notifications: number; sent: number; configured: boolean }> {
  const config = vapidConfig();
  if (!config) return { notifications: 0, sent: 0, configured: false };
  const now = options.now ?? new Date();

  const pending = await db.notification.findMany({
    where: {
      pushedAt: null,
      createdAt: { gte: new Date(now.getTime() - PUSH_MAX_AGE_MS) },
      user: { pushSubscriptions: { some: {} } },
    },
    orderBy: { createdAt: "asc" },
    take: options.limit ?? 200,
    select: { id: true, userId: true, type: true, title: true, body: true, metadata: true, createdAt: true },
  });

  let notifications = 0;
  let sent = 0;
  for (const notification of pending) {
    const claimed = await db.notification.updateMany({ where: { id: notification.id, pushedAt: null }, data: { pushedAt: now } });
    if (claimed.count === 0) continue;
    notifications++;

    const subs = await db.pushSubscription.findMany({
      where: { userId: notification.userId, createdAt: { lte: notification.createdAt } },
    });
    const urgent = URGENT_PREFIXES.some((prefix) => notification.type.startsWith(prefix));
    const results = await Promise.all(
      subs.map((sub) => {
        const locale: NotificationLocale = sub.locale === "en" ? "en" : "fr";
        const text = localizeNotification({ title: notification.title, body: notification.body }, locale);
        const meta = notification.metadata && typeof notification.metadata === "object" ? (notification.metadata as Record<string, unknown>) : {};
        return deliver(
          config,
          sub,
          {
            title: text.title,
            body: text.body,
            url: notificationUrl(locale, notification.type, notification.metadata),
            // One visible notification per conversation; others stack.
            tag: typeof meta.conversationId === "string" ? `conversation:${meta.conversationId}` : notification.id,
          },
          urgent,
        );
      }),
    );
    sent += results.filter(Boolean).length;
  }
  return { notifications, sent, configured: true };
}
