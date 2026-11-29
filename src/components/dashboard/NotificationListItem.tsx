"use client";

import { useLocale, useTranslations } from "next-intl";
import { BadgeDollarSign, Bell, CalendarCheck, CreditCard, GraduationCap, MessageCircle, RotateCcw, ShieldAlert, Sparkles, Video, type LucideIcon } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { NotificationDto } from "@/lib/notificationPresentation";
import type { NotificationCategory } from "@/lib/notificationLocalization";

/**
 * NOTIFICATION-CENTER1 / NOTIF-UI2 — shared by the notification panel and
 * the full /notifications page. Each item: a colored icon for its family,
 * the title (bold when unread), two lines of text, a relative time.
 *
 * Unread is signalled by three non-color-only cues: bold title, a filled
 * dot, and a screen-reader "Unread" label.
 *
 * Read-on-click policy: clicking ALWAYS marks the notification read; with
 * an `href` it also navigates there (that page re-authorizes on its own);
 * without one it simply becomes read in place.
 */
const CATEGORY_STYLE: Record<NotificationCategory, { icon: LucideIcon; className: string }> = {
  booking: { icon: CalendarCheck, className: "bg-blue-50 text-blue" },
  session: { icon: Video, className: "bg-sky-50 text-[#0284c7]" },
  payment: { icon: CreditCard, className: "bg-mint-50 text-[#047857]" },
  payout: { icon: BadgeDollarSign, className: "bg-mint-50 text-[#047857]" },
  refund: { icon: RotateCcw, className: "bg-sun-50 text-[#b45309]" },
  message: { icon: MessageCircle, className: "bg-lilac-50 text-[#6d5bd0]" },
  tutor: { icon: GraduationCap, className: "bg-blue-50 text-navy" },
  match: { icon: Sparkles, className: "bg-lilac-50 text-[#6d5bd0]" },
  alert: { icon: ShieldAlert, className: "bg-coral-50 text-[#c2410c]" },
  other: { icon: Bell, className: "bg-neutral-100 text-slate" },
};

/** "il y a 5 min", "hier", "12 nov." — short and natural. */
export function relativeTime(iso: string, locale: string, now = Date.now()): string {
  const date = new Date(iso);
  const seconds = Math.round((date.getTime() - now) / 1000);
  const abs = Math.abs(seconds);
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto", style: "short" });
  if (abs < 60) return rtf.format(0, "second");
  if (abs < 3600) return rtf.format(Math.round(seconds / 60), "minute");
  if (abs < 86400) return rtf.format(Math.round(seconds / 3600), "hour");
  if (abs < 7 * 86400) return rtf.format(Math.round(seconds / 86400), "day");
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", ...(date.getFullYear() !== new Date(now).getFullYear() ? { year: "numeric" } : {}) }).format(date);
}

export function NotificationListItem({
  notification,
  onMarkRead,
  variant = "panel",
}: {
  notification: NotificationDto;
  onMarkRead: (id: string) => void;
  /** "page" adds a card look for the full /notifications page. */
  variant?: "panel" | "page";
}) {
  const t = useTranslations("notifications");
  const locale = useLocale();
  const isUnread = notification.readAt == null;
  const style = CATEGORY_STYLE[notification.category] ?? CATEGORY_STYLE.other;
  const Icon = style.icon;
  const fullDate = new Intl.DateTimeFormat(locale, { dateStyle: "full", timeStyle: "short" }).format(new Date(notification.createdAt));

  const content = (
    <div
      className={cn(
        "group flex items-start gap-3 px-4 py-3.5 transition-colors",
        variant === "page" ? "rounded-2xl border" : "rounded-xl",
        variant === "page" && (isUnread ? "border-blue/25" : "border-neutral-200"),
        isUnread ? "bg-blue-50/60 hover:bg-blue-50" : "bg-white hover:bg-off-white"
      )}
    >
      <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl", style.className)} aria-hidden="true">
        <Icon className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className={cn("truncate text-[14px] leading-snug", isUnread ? "font-bold text-navy" : "font-semibold text-neutral-700")}>
          {notification.title}
          {isUnread && (
            <span className="sr-only" data-testid="notification-unread-label">
              {" "}
              · {t("unreadLabel")}
            </span>
          )}
        </p>
        <p className={cn("mt-0.5 line-clamp-2 text-[13px] leading-snug", isUnread ? "text-neutral-700" : "text-slate")}>{notification.body}</p>
        <p className="mt-1.5 text-xs font-medium text-slate">
          <time dateTime={notification.createdAt} title={fullDate}>
            {relativeTime(notification.createdAt, locale)}
          </time>
        </p>
      </div>
      <span className={cn("mt-1.5 size-2.5 shrink-0 rounded-full", isUnread ? "bg-blue" : "bg-transparent")} aria-hidden="true" />
    </div>
  );

  if (notification.href) {
    return (
      <li>
        <Link href={notification.href} onClick={() => onMarkRead(notification.id)} className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue/40" data-testid="notification-item-link">
          {content}
        </Link>
      </li>
    );
  }

  return (
    <li>
      <button
        type="button"
        onClick={() => onMarkRead(notification.id)}
        className="block w-full rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue/40"
        data-testid="notification-item-no-link"
      >
        {content}
      </button>
    </li>
  );
}
