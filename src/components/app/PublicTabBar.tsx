"use client";

import { BookOpen, Home, LayoutDashboard, LogIn, Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSession } from "next-auth/react";
import { usePathname } from "@/i18n/navigation";
import { homePathForRole } from "@/lib/authorization";
import { trackEvent } from "@/lib/analytics";
import { MobileTabBar, type MobileTab } from "@/components/app/MobileTabBar";

/**
 * MOBILE-APP1 — the public site's phone tab bar: Home, Tutors, Library and
 * the visitor's account (sign in, or their own space once signed in).
 * Replaces the old home-only sticky call-to-action bar.
 */
export function PublicTabBar() {
  const t = useTranslations("publicTabs");
  const pathname = usePathname();
  const { data: session } = useSession();
  const role = session?.user?.role;
  const accountHref = role ? homePathForRole(role) : "/login";

  const starts = (prefix: string) => pathname === prefix || pathname.startsWith(`${prefix}/`);
  const tabs: MobileTab[] = [
    { key: "home", href: "/", label: t("home"), icon: Home, active: pathname === "/" },
    { key: "tutors", href: "/find-tutors", label: t("tutors"), icon: Search, active: starts("/find-tutors") || starts("/tutors") || starts("/tutoring") },
    { key: "library", href: "/resources/library", label: t("library"), icon: BookOpen, active: starts("/resources") },
    { key: "account", href: accountHref, label: role ? t("mySpace") : t("signIn"), icon: role ? LayoutDashboard : LogIn, active: starts("/login") || starts("/signup") },
  ];

  return (
    <div onClickCapture={(event) => {
      const link = (event.target as HTMLElement).closest("a");
      if (link?.getAttribute("href")?.endsWith("/find-tutors")) trackEvent("find_tutor_cta_clicked", { cta_location: "sticky_mobile" });
    }}>
      <MobileTabBar tabs={tabs} ariaLabel={t("label")} />
    </div>
  );
}
