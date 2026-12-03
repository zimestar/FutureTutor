import type { DashboardNavItem } from "@/components/dashboard/DashboardShell";

/**
 * MOBILE-ADMIN1 — where "back" leads on a page that is not itself a navigation
 * entry (a campaign, a tutor's file, a document…): the closest navigation entry
 * above it, or null on the entries themselves (they are reached from the tab bar
 * or the menu, so they need no back button).
 */
export function backTargetFor(pathname: string, navItems: DashboardNavItem[]): string | null {
  const items = navItems.filter((item) => !item.openInNewTab);
  if (items.some((item) => item.href === pathname || item.activePrefix === pathname)) return null;
  // A section's own pages (e.g. /admin/tutors/{id} under "Tutors", whose entry is
  // /admin/tutors/pipeline) lead back to that section's entry page.
  const parent = items
    .flatMap((item) => [item.href, item.activePrefix].filter((prefix): prefix is string => Boolean(prefix)).map((prefix) => ({ prefix, href: item.href })))
    .filter(({ prefix }) => pathname.startsWith(`${prefix}/`))
    .sort((a, b) => b.prefix.length - a.prefix.length)[0];
  return parent?.href ?? items[0]?.href ?? null;
}
