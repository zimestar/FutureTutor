"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Bell, BellRing, CheckCheck, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { NotificationListItem } from "@/components/dashboard/NotificationListItem";
import {
  getNotificationSummaryAction,
  markAllNotificationsReadAction,
  markNotificationReadAction,
} from "@/lib/actions/notifications";
import type { NotificationSummary } from "@/lib/actions/notifications";
import type { NotificationDto } from "@/lib/notificationPresentation";

/**
 * NOTIFICATION-CENTER1 / NOTIF-UI2 — the bell and its notification panel.
 *
 * Self-contained: DashboardShell renders it with no props and it fetches its
 * own summary through a Server Action (on mount, and again each time the
 * panel opens). The unread count is always the server's value, except for
 * the deliberate optimistic decrement when one item is marked read.
 *
 * The panel slides in from the right on every screen size (the bell lives
 * in the left sidebar on desktop and the top bar on mobile): tabs All /
 * Unread, items grouped Today / Yesterday / Earlier, mark all as read, and
 * a link to the full /notifications page. Escape or the backdrop closes it.
 */
type Tab = "all" | "unread";

function groupByDay(items: NotificationDto[], now = new Date()) {
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startYesterday = startToday - 24 * 3600_000;
  const groups: Record<"today" | "yesterday" | "earlier", NotificationDto[]> = { today: [], yesterday: [], earlier: [] };
  for (const item of items) {
    const time = new Date(item.createdAt).getTime();
    if (time >= startToday) groups.today.push(item);
    else if (time >= startYesterday) groups.yesterday.push(item);
    else groups.earlier.push(item);
  }
  return groups;
}

export function NotificationBell() {
  const t = useTranslations("notifications");
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>("all");
  const [summary, setSummary] = useState<NotificationSummary | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const refresh = useCallback(() => {
    let cancelled = false;
    getNotificationSummaryAction().then((result) => {
      if (!cancelled) setSummary(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    return refresh();
  }, [refresh]);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("button, a")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [open, close]);

  function openPanel() {
    setOpen(true);
    refresh();
  }

  function handleMarkOne(id: string) {
    setSummary((prev) => {
      if (!prev) return prev;
      const wasUnread = prev.recent.some((n) => n.id === id && n.readAt == null);
      return {
        unreadCount: wasUnread ? Math.max(0, prev.unreadCount - 1) : prev.unreadCount,
        recent: prev.recent.map((n) => (n.id === id && n.readAt == null ? { ...n, readAt: new Date().toISOString() } : n)),
      };
    });
    void markNotificationReadAction(id);
  }

  function handleMarkAll() {
    setSummary((prev) =>
      prev
        ? {
            unreadCount: 0,
            recent: prev.recent.map((n) => (n.readAt ? n : { ...n, readAt: new Date().toISOString() })),
          }
        : prev
    );
    void markAllNotificationsReadAction();
  }

  const unreadCount = summary?.unreadCount ?? 0;
  const badgeLabel = unreadCount > 99 ? "99+" : String(unreadCount);
  const items = (summary?.recent ?? []).filter((n) => tab === "all" || n.readAt == null);
  const groups = groupByDay(items);

  return (
    <>
      <button
        type="button"
        onClick={openPanel}
        aria-label={t("bellLabel", { count: unreadCount })}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="relative flex size-11 shrink-0 items-center justify-center rounded-xl text-text-secondary transition-colors hover:bg-surface-subtle hover:text-text-primary"
        data-testid="notification-bell"
      >
        <Bell className="size-5" aria-hidden="true" />
        {unreadCount > 0 && (
          <span
            className="absolute right-1 top-1 flex h-[1.15rem] min-w-[1.15rem] items-center justify-center rounded-full bg-coral px-1 text-[10px] font-bold leading-none text-white ring-2 ring-white"
            data-testid="notification-unread-badge"
            aria-hidden="true"
          >
            {badgeLabel}
          </span>
        )}
      </button>

      {/* MOBILE-APP1 — portalled to <body>: the app bar's backdrop blur would otherwise
          become the containing block of this fixed overlay and clip it to 56px. */}
      {open && typeof document !== "undefined" && createPortal(
        <div className="fixed inset-0 z-[60]">
          <button type="button" aria-label={t("close")} className="absolute inset-0 bg-navy/35 backdrop-blur-[2px]" onClick={close} />
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={t("title")}
            className="absolute inset-y-0 right-0 flex w-full flex-col bg-white pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] shadow-pop sm:w-[26rem] sm:rounded-l-3xl"
            data-testid="notification-panel"
          >
            <header className="border-b border-neutral-100 px-5 pb-3 pt-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-blue to-[#1d4ed8] text-white shadow-sm" aria-hidden="true">
                    <BellRing className="size-[18px]" />
                  </span>
                  <h2 className="text-lg font-extrabold tracking-tight text-navy">{t("title")}</h2>
                  {unreadCount > 0 && <span className="rounded-full bg-coral-50 px-2 py-0.5 text-xs font-bold text-[#c2410c]">{t("unreadChip", { count: unreadCount })}</span>}
                </div>
                <button type="button" onClick={close} aria-label={t("close")} className="grid size-9 place-items-center rounded-lg text-slate hover:bg-off-white hover:text-navy">
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="flex gap-1 rounded-xl bg-off-white p-1" role="tablist" aria-label={t("title")}>
                  {(["all", "unread"] as const).map((value) => (
                    <button
                      key={value}
                      type="button"
                      role="tab"
                      aria-selected={tab === value}
                      onClick={() => setTab(value)}
                      className={cn("whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors", tab === value ? "bg-white text-navy shadow-sm" : "text-slate hover:text-navy")}
                    >
                      {t(`tabs.${value}`)}
                    </button>
                  ))}
                </div>
                {unreadCount > 0 && (
                  <button type="button" onClick={handleMarkAll} className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold text-blue hover:underline sm:text-sm" data-testid="mark-all-read">
                    <CheckCheck className="size-4" aria-hidden="true" />
                    {t("markAllRead")}
                  </button>
                )}
              </div>
            </header>

            <div className="flex-1 overflow-y-auto px-3 py-3" data-testid="notification-list">
              {summary === null ? (
                <ul className="space-y-2 px-1" aria-hidden="true">
                  {[0, 1, 2].map((i) => (
                    <li key={i} className="flex animate-pulse gap-3 rounded-xl p-3">
                      <span className="size-10 rounded-xl bg-neutral-100" />
                      <span className="flex-1 space-y-2">
                        <span className="block h-3 w-2/3 rounded bg-neutral-100" />
                        <span className="block h-3 w-full rounded bg-neutral-100" />
                      </span>
                    </li>
                  ))}
                </ul>
              ) : items.length === 0 ? (
                <div className="flex flex-col items-center px-6 py-16 text-center">
                  <span className="grid size-14 place-items-center rounded-2xl bg-mint-50 text-[#047857]" aria-hidden="true">
                    <CheckCheck className="size-7" />
                  </span>
                  <p className="mt-4 font-bold text-navy">{tab === "unread" ? t("emptyUnreadTitle") : t("emptyTitle")}</p>
                  <p className="mt-1 text-sm text-slate">{t("empty")}</p>
                </div>
              ) : (
                (["today", "yesterday", "earlier"] as const).map((key) =>
                  groups[key].length ? (
                    <section key={key} className="mb-2">
                      <h3 className="px-2 pb-1 pt-2 text-[11px] font-bold uppercase tracking-[0.08em] text-slate">{t(`groups.${key}`)}</h3>
                      <ul className="flex flex-col gap-1">
                        {groups[key].map((notification) => (
                          <NotificationListItem key={notification.id} notification={notification} onMarkRead={handleMarkOne} />
                        ))}
                      </ul>
                    </section>
                  ) : null
                )
              )}
            </div>

            <footer className="border-t border-neutral-100 p-3">
              <Link
                href="/notifications"
                onClick={close}
                className="flex h-11 items-center justify-center rounded-xl bg-off-white text-sm font-semibold text-navy transition-colors hover:bg-blue-50 hover:text-blue"
              >
                {t("viewAll")}
              </Link>
            </footer>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
