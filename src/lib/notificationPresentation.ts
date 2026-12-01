import { localizeNotification, notificationCategory, type NotificationCategory, type NotificationLocale } from "@/lib/notificationLocalization";

/**
 * NOTIFICATION-CENTER1 — deep-link resolution for the in-app notification
 * center. Deliberately type-prefix-based (not an exhaustive switch over
 * every known `type` string) so a genuinely new/future notification type
 * (a future messaging NEW_MESSAGE event, or any other producer added
 * later) safely falls through to `null` (non-clickable, still readable —
 * see the mission's own "leave non-clickable" policy) rather than
 * throwing or guessing a destination from unknown data.
 *
 * Every destination here is either a fixed, always-safe route for the
 * authenticated viewer's OWN data (/tutor/dashboard, /tutor/payouts,
 * /tutor/quick-match — no id needed, no cross-user risk possible) or a
 * per-booking route (/session/<bookingId>) gated by that page's own
 * existing participant authorization — this function never grants access
 * on its own, it only ever proposes a destination that page will
 * independently re-authorize.
 *
 * Never parses notification body text — only ever reads the structured
 * `metadata` Json already written by the trusted server-side producer at
 * creation time (see each service's own notifyUser call site).
 */
export function resolveNotificationLink(type: string, metadata: unknown): string | null {
  const meta = metadata && typeof metadata === "object" ? (metadata as Record<string, unknown>) : {};

  if (
    (type.startsWith("booking.") || type.startsWith("payment.") || type.startsWith("session.")) &&
    typeof meta.bookingId === "string" &&
    meta.bookingId.length > 0
  ) {
    return `/session/${meta.bookingId}`;
  }
  // SESSION-REPORT1 — the parent opens the report on the session page.
  if (type === "SESSION_REPORT" && typeof meta.bookingId === "string" && meta.bookingId.length > 0) {
    return `/session/${meta.bookingId}#session-report`;
  }
  if (type.startsWith("tutor_application.")) return "/tutor/dashboard";
  // TUTOR-PIPELINE1 — admin alerts open the application, or the board for the digest.
  if (type.startsWith("admin_alert.")) {
    // SAFETY-REPORTS1 — an explicit admin page wins (safety concerns).
    if (typeof meta.adminPath === "string" && /^\/admin\/[A-Za-z0-9/_-]+$/.test(meta.adminPath)) return meta.adminPath;
    return typeof meta.tutorProfileId === "string" && meta.tutorProfileId.length > 0
      ? `/admin/tutors/${meta.tutorProfileId}`
      : "/admin/tutors/pipeline";
  }
  if (type === "tutor_transfer.completed") return "/tutor/payouts";
  // REFERRAL1 — referral progress and bonus.
  if (type === "tutor_referral.bonus_paid") return "/tutor/payouts";
  if (type.startsWith("tutor_referral.")) return "/tutor/dashboard";
  if (type.startsWith("family_referral.")) return "/dashboard";
  if (type.startsWith("quickmatch.")) return "/tutor/quick-match";
  // MESSAGING-MVP1C — metadata carries only { conversationId }, an opaque
  // id, never authorization: /messages/[conversationId] independently
  // re-authorizes via canReadConversation on every load, exactly like
  // /session/<bookingId> already does for the booking-family types above.
  if (type === "message.new" && typeof meta.conversationId === "string" && meta.conversationId.length > 0) {
    return `/messages/${meta.conversationId}`;
  }
  return null;
}

export interface NotificationDto {
  id: string;
  type: string;
  title: string;
  body: string;
  /** ISO string, or null when unread. Never a raw Date across the server
   * action boundary. */
  readAt: string | null;
  createdAt: string;
  /** Pre-resolved server-side — the client never sees raw `metadata`
   * (which could, for a future producer, carry something not meant for
   * display) and never re-derives a link from anything but this field. */
  href: string | null;
  /** NOTIF-I18N1 — icon/color family in the notification center. */
  category: NotificationCategory;
}

export function toNotificationDto(row: {
  id: string;
  type: string;
  title: string;
  body: string;
  readAt: Date | null;
  createdAt: Date;
  metadata: unknown;
}, locale: NotificationLocale = "en"): NotificationDto {
  // NOTIF-I18N1 — always in the reader's language, whatever the stored text.
  const text = localizeNotification({ title: row.title, body: row.body }, locale);
  return {
    id: row.id,
    type: row.type,
    title: text.title,
    body: text.body,
    category: notificationCategory(row.type),
    readAt: row.readAt ? row.readAt.toISOString() : null,
    createdAt: row.createdAt.toISOString(),
    href: resolveNotificationLink(row.type, row.metadata),
  };
}
