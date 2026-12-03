"use client";

import { useCallback, useState, type ReactNode } from "react";
import {
  BookOpenCheck, CalendarDays, ClipboardCheck, CreditCard, FileText, FileSearch,
  GraduationCap, Heart, LayoutDashboard, Mail, MessageCircle, MessageSquareWarning,
  Search, ShieldAlert, ShieldCheck, SlidersHorizontal, Sparkles, UserCog, UserRound,
  UsersRound, Video, WalletCards, Receipt, ScrollText, Baby, Bot, Ellipsis, Megaphone, Mic, ChevronLeft,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { Logo } from "@/components/marketing/Logo";
import { Drawer } from "@/components/ui/Dialog";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/Avatar";
import { NotificationBell } from "@/components/dashboard/NotificationBell";
import { AccountMenu } from "@/components/dashboard/AccountMenu";
import { MobileTabBar, type MobileTab } from "@/components/app/MobileTabBar";
import { PushPrompt } from "@/components/pwa/PushNotifications";
import { backTargetFor } from "@/lib/dashboardBackTarget";

export interface DashboardNavItem {
  label: string;
  href: string;
  group?: string;
  /**
   * PROD-TUTOR-UX2 — a small number of nav items point outside this app's
   * authenticated shell (e.g. the public /tutor-agreement legal page, shared
   * with the marketing site's Terms/Privacy/Cookies pages, has no Tutor
   * sidebar of its own). Opening those in a new tab, matching the exact
   * convention this codebase already uses for the same link elsewhere
   * (TutorAgreementBanner.tsx, TutorProfileForm.tsx — both target="_blank"),
   * keeps the current dashboard tab (and its sidebar) untouched rather than
   * navigating the tutor away from their own navigation entirely.
   */
  openInNewTab?: boolean;
  /** DESIGN-SYSTEM2 — the item is also active anywhere under this path (e.g. a
   * section whose entry page is one of several tabs). */
  activePrefix?: string;
}

const navIcons: Record<string, typeof LayoutDashboard> = {
  "/dashboard": LayoutDashboard,
  "/find-tutors": Search,
  "/dashboard/find-tutors": Search,
  "/dashboard/favorites": Heart,
  "/dashboard/quick-match": Sparkles,
  "/dashboard/assistant": Bot,
  "/tutor/assistant": Bot,
  "/dashboard/bookings": CalendarDays,
  "/messages": MessageCircle,
  "/dashboard/payments": CreditCard,
  "/dashboard/profile": UserRound,
  "/dashboard/family": UsersRound,
  "/tutor/dashboard": LayoutDashboard,
  "/tutor/profile": UserRound,
  "/tutor/documents": FileText,
  "/tutor/training": GraduationCap,
  "/tutor/exam": ClipboardCheck,
  "/tutor/interview": Mic,
  "/tutor/availability": CalendarDays,
  "/tutor/quick-match": Sparkles,
  "/tutor/bookings": BookOpenCheck,
  "/tutor/payouts": WalletCards,
  "/admin": LayoutDashboard,
  "/admin/tutors": UsersRound,
  "/admin/tutors/pipeline": UsersRound,
  "/admin/students": GraduationCap,
  "/admin/parents": Baby,
  "/admin/family": Mail,
  "/admin/bookings": CalendarDays,
  "/admin/sessions": Video,
  "/admin/users": UserRound,
  "/admin/admins": UserCog,
  "/admin/pricing": SlidersHorizontal,
  "/admin/quick-match": Sparkles,
  "/admin/payments": CreditCard,
  "/admin/financial-ops": Receipt,
  "/admin/message-reports": MessageSquareWarning,
  "/admin/safety-reports": ShieldAlert,
  "/admin/audit-log": ScrollText,
  "/admin/marketing": Megaphone,
  "/tutor-agreement": ShieldCheck,
  "/report-concern": FileSearch,
};

/** APP-COLOR — every navigation entry carries its own accent chip, cycling
 * through the brand palette; the active entry becomes a solid blue pill. */
const NAV_CHIP_TONES = [
  "bg-blue-50 text-blue",
  "bg-coral-50 text-[#c2410c]",
  "bg-mint-50 text-emerald-700",
  "bg-sun-50 text-amber-700",
  "bg-lilac-50 text-[#6d5bd0]",
  "bg-sky-50 text-sky-700",
];

function isActiveRoute(pathname: string, href: string) {
  if (href === "/dashboard" || href === "/tutor/dashboard" || href === "/admin") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function DashboardNavigation({ navItems, onNavigate }: { navItems: DashboardNavItem[]; onNavigate?: () => void }) {
  const pathname = usePathname();
  const groups = navItems.reduce<Array<{ label?: string; items: DashboardNavItem[] }>>((result, item) => {
    const last = result[result.length - 1];
    if (!last || last.label !== item.group) result.push({ label: item.group, items: [item] });
    else last.items.push(item);
    return result;
  }, []);

  return (
    <nav aria-label="Dashboard" className="flex flex-col gap-6">
      {groups.map((group, index) => (
        <div key={`${group.label ?? "navigation"}-${index}`}>
          {group.label && <p className="mb-2 px-3 text-[11px] font-extrabold uppercase tracking-[0.14em] text-neutral-400">{group.label}</p>}
          <ul className="flex flex-col gap-1">
            {group.items.map((item, itemIndex) => {
              const chipTone = NAV_CHIP_TONES[(index * 3 + itemIndex) % NAV_CHIP_TONES.length];
              const active = isActiveRoute(pathname, item.href) || (item.activePrefix !== undefined && isActiveRoute(pathname, item.activePrefix));
              const Icon = navIcons[item.href] ?? LayoutDashboard;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={onNavigate}
                    {...(item.openInNewTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={cn(
                      "group flex min-h-11 items-center gap-3 rounded-2xl px-2.5 py-1.5 text-sm font-semibold transition-colors",
                      active ? "bg-blue text-white shadow-(--shadow-action)" : "text-neutral-700 hover:bg-neutral-100 hover:text-navy"
                    )}
                  >
                    <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-xl transition-colors", active ? "bg-white/20 text-white" : chipTone)}>
                      <Icon className="size-[17px]" aria-hidden="true" />
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

/**
 * MOBILE-APP1 — the four destinations promoted to the phone tab bar, in
 * priority order, per space (learner/parent, tutor, applicant, admin). Only
 * entries present in the person's own navigation are used; everything else
 * stays one tap away under "More".
 */
const TAB_PRIORITY: { href: string; key: string }[] = [
  { href: "/dashboard", key: "home" },
  { href: "/tutor/dashboard", key: "home" },
  { href: "/admin", key: "home" },
  { href: "/dashboard/find-tutors", key: "tutors" },
  { href: "/tutor/bookings", key: "sessions" },
  { href: "/admin/tutors", key: "tutors" },
  { href: "/dashboard/bookings", key: "sessions" },
  // Applicants (TUTOR-AUTO1): the three steps they do themselves come first.
  { href: "/tutor/training", key: "training" },
  { href: "/tutor/exam", key: "exam" },
  { href: "/tutor/interview", key: "interview" },
  { href: "/tutor/availability", key: "availability" },
  { href: "/admin/bookings", key: "sessions" },
  { href: "/messages", key: "messages" },
  { href: "/tutor/profile", key: "profile" },
  { href: "/tutor/training", key: "training" },
  { href: "/admin/marketing", key: "marketing" },
  { href: "/admin/payments", key: "payments" },
];

function pickTabs(navItems: DashboardNavItem[]) {
  const present = new Set(navItems.filter((item) => !item.openInNewTab).map((item) => item.href));
  const picked: { href: string; key: string }[] = [];
  for (const candidate of TAB_PRIORITY) {
    if (picked.length === 4) break;
    if (present.has(candidate.href) && !picked.some((p) => p.href === candidate.href)) picked.push(candidate);
  }
  return picked;
}

function MobileBackButton({ fallbackHref, label }: { fallbackHref: string; label: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => {
        // The installed app (standalone) has no browser back button: go back when there
        // is somewhere to go back to, otherwise up to the parent section.
        if (window.history.length > 1) router.back();
        else router.push(fallbackHref);
      }}
      className="app-press -ml-2 flex size-11 shrink-0 items-center justify-center rounded-full text-navy"
      aria-label={label}
    >
      <ChevronLeft className="size-6" aria-hidden="true" />
    </button>
  );
}

export function DashboardShell({ navItems, userName, userImage, children }: { navItems: DashboardNavItem[]; userName: string; userImage?: string | null; children: ReactNode }) {
  const t = useTranslations("dashboard");
  const tTabs = useTranslations("dashboard.tabs");
  const pathname = usePathname();
  const [navigationOpen, setNavigationOpen] = useState(false);
  const closeNavigation = useCallback(() => setNavigationOpen(false), []);
  const backTarget = backTargetFor(pathname, navItems);
  const tabs: MobileTab[] = pickTabs(navItems).map((tab) => {
    const item = navItems.find((n) => n.href === tab.href);
    return {
      key: tab.href,
      href: tab.href,
      label: tTabs(tab.key),
      icon: navIcons[tab.href] ?? LayoutDashboard,
      active: isActiveRoute(pathname, tab.href) || (item?.activePrefix !== undefined && isActiveRoute(pathname, item.activePrefix)),
    };
  });

  return (
    <div className="min-h-screen bg-canvas lg:grid lg:grid-cols-[17.5rem_minmax(0,1fr)]">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[17.5rem] flex-col border-r border-border bg-surface lg:flex">
        <div className="flex min-h-[72px] items-center justify-between border-b border-border px-5">
          <Logo className="h-8" />
          <NotificationBell />
        </div>
        <div className="flex-1 overflow-y-auto px-3 py-5"><DashboardNavigation navItems={navItems} /></div>
        <div className="border-t border-border p-3">
          <AccountMenu userName={userName} userImage={userImage} />
        </div>
      </aside>

      <div className="min-w-0 lg:col-start-2">
        {/* MOBILE-APP1 — compact app bar on phones: brand, notifications, account. Navigation lives in the bottom tab bar. */}
        <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-neutral-200/70 bg-white/85 pl-4 pr-2 pt-[env(safe-area-inset-top)] backdrop-blur-xl sm:pl-6 lg:hidden">
          {backTarget && <MobileBackButton fallbackHref={backTarget} label={t("back")} />}
          <Logo className="h-7" />
          <div className="ml-auto flex min-w-0 items-center gap-0.5">
            <NotificationBell />
            <button type="button" onClick={() => setNavigationOpen(true)} className="app-press flex size-11 items-center justify-center rounded-full" aria-label={t("openNavigation")} aria-expanded={navigationOpen} aria-controls="dashboard-mobile-navigation">
              <Avatar name={userName || "FutureTutor"} src={userImage ?? undefined} size={32} />
            </button>
          </div>
        </header>

        <main id="dashboard-main" className="relative min-h-[calc(100dvh-3.5rem)] bg-[radial-gradient(700px_380px_at_100%_0%,var(--color-sun-50)_0%,transparent_70%),radial-gradient(600px_400px_at_0%_100%,var(--color-blue-50)_0%,transparent_70%)] px-4 py-5 sm:px-(--spacing-page-x) sm:py-(--spacing-page-y) lg:min-h-screen">{pathname !== "/notifications" && <PushPrompt />}{children}</main>
        <MobileTabBar tabs={tabs} ariaLabel={t("tabBarLabel")} action={{ label: tTabs("more"), icon: Ellipsis, onClick: () => setNavigationOpen(true), expanded: navigationOpen, controls: "dashboard-mobile-navigation" }} />
      </div>

      <Drawer open={navigationOpen} onClose={closeNavigation} id="dashboard-mobile-navigation" title={<Logo className="h-8" />} closeLabel={t("closeNavigation")}>
        <div className="flex-1 overflow-y-auto px-4 py-6"><DashboardNavigation navItems={navItems} onNavigate={closeNavigation} /></div>
        <div className="border-t border-border p-3">
          <AccountMenu userName={userName} userImage={userImage} onNavigate={closeNavigation} />
        </div>
      </Drawer>
    </div>
  );
}
