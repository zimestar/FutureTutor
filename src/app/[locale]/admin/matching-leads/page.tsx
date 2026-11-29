import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/lib/auth";
import { redirect, Link } from "@/i18n/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { adminNavItems } from "@/lib/adminNav";
import { listMatchingLeads } from "@/services/matchingLeads";
import { MATCHING_LEAD_STATUSES } from "@/schemas/matchingLeads";
import type { MatchingLeadStatus } from "@/generated/prisma/enums";

const FILTERS = ["OPEN", ...MATCHING_LEAD_STATUSES, "ALL"] as const;
type Filter = (typeof FILTERS)[number];
const DAY_MS = 24 * 60 * 60 * 1000;

/** MATCHING-LEADS1 — families waiting for the team to find them a tutor. */
export default async function AdminMatchingLeadsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ status?: string }>;
}) {
  const { locale } = await params;
  const { status: rawStatus } = await searchParams;
  setRequestLocale(locale);

  const session = await auth();
  const user = session?.user;
  if (!user || (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN")) {
    redirect({ href: "/login", locale });
    return;
  }

  const filter: Filter = FILTERS.includes(rawStatus as Filter) ? (rawStatus as Filter) : "OPEN";
  const all = await listMatchingLeads(filter === "ALL" || filter === "OPEN" ? undefined : (filter as MatchingLeadStatus));
  const leads = filter === "OPEN" ? all.filter((lead) => lead.status === "NEW" || lead.status === "CONTACTED") : all;
  const [t, tNav, tSubjects] = await Promise.all([
    getTranslations({ locale, namespace: "admin.matchingLeads" }),
    getTranslations({ locale, namespace: "dashboard.nav" }),
    getTranslations({ locale, namespace: "subjects.items" }),
  ]);
  const dateFormat = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" });
  // eslint-disable-next-line react-hooks/purity -- server component, rendered per request
  const now = Date.now();

  return (
    <DashboardShell navItems={await adminNavItems(tNav, user)} userName={user.name ?? ""}>
      <PageHeader title={t("title")} description={t("description")} />

      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((value) => (
          <Button key={value} href={`/admin/matching-leads?status=${value}`} size="sm" variant={value === filter ? "primary" : "outline"}>
            {t(`filters.${value}`)}
          </Button>
        ))}
      </div>

      {leads.length === 0 ? (
        <p className="mt-8 rounded-xl border border-dashed border-neutral-300 bg-white p-10 text-center text-slate">{t("empty")}</p>
      ) : (
        <ul className="mt-6 flex flex-col gap-3">
          {leads.map((lead) => {
            const overdue = lead.status === "NEW" && now - lead.createdAt.getTime() > DAY_MS;
            const subject = lead.subjectSlug ? tSubjects(lead.subjectSlug) : lead.subjectText ?? "—";
            return (
              <li key={lead.id}>
                <Link
                  href={`/admin/matching-leads/${lead.id}`}
                  className="flex flex-col gap-2 rounded-xl border border-neutral-200 bg-white p-4 hover:border-blue/40 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-navy">
                      {lead.contactName} · {subject}
                    </p>
                    <p className="mt-0.5 truncate text-sm text-slate">
                      {lead.contactEmail}
                      {lead.contactPhone ? ` · ${lead.contactPhone}` : ""} · {dateFormat.format(lead.createdAt)}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {overdue && <Badge variant="navy">{t("overdue")}</Badge>}
                    <Badge variant="outline">{t(`sources.${lead.source}`)}</Badge>
                    <Badge variant={lead.status === "ASSIGNED" ? "mint" : "outline"}>{t(`statuses.${lead.status}`)}</Badge>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </DashboardShell>
  );
}
