import { getTranslations, setRequestLocale } from "next-intl/server";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { auth } from "@/lib/auth";
import { Link, redirect } from "@/i18n/navigation";
import { db } from "@/lib/db";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { adminNavItems } from "@/lib/adminNav";
import { albertaDay, CAMPAIGN_TIME_ZONE } from "@/lib/campaigns/time";
import { categoryStyle } from "@/lib/campaigns/categoryStyle";
import { CampaignRowActions } from "@/components/admin/campaigns/CampaignRowActions";
import { cn } from "@/lib/utils";
import { campaignStats } from "@/services/campaignEmailEvents";

/** CAMPAIGNS1 — email campaigns: monthly calendar and the full list (super administrator only). */
export default async function AdminCampaignsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ month?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const session = await auth();
  const user = session?.user;
  if (!user || user.role !== "SUPER_ADMIN") {
    redirect({ href: user ? "/admin" : "/login", locale });
    return;
  }
  const { month } = await searchParams;
  const [t, tNav] = await Promise.all([
    getTranslations({ locale, namespace: "adminCampaigns" }),
    getTranslations({ locale, namespace: "dashboard.nav" }),
  ]);

  const today = albertaDay(new Date());
  const current = /^\d{4}-\d{2}$/.test(month ?? "") ? month! : today.slice(0, 7);
  const [year, monthIndex] = current.split("-").map(Number);
  const monthStart = new Date(Date.UTC(year, monthIndex - 1, 1));
  const shift = (delta: number) => {
    const d = new Date(Date.UTC(year, monthIndex - 1 + delta, 1));
    return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
  };

  const campaigns = await db.emailCampaign.findMany({
    orderBy: [{ updatedAt: "desc" }],
    take: 200,
    select: { id: true, name: true, category: true, kind: true, status: true, scheduledAt: true, sentAt: true, recipientCount: true, sentCount: true, failedCount: true, updatedAt: true },
  });
  const stats = await campaignStats(campaigns.filter((c) => c.status === "SENT" || c.status === "SENDING").map((c) => c.id));
  const dated = campaigns
    .map((c) => ({ ...c, when: c.sentAt ?? c.scheduledAt }))
    .filter((c): c is typeof c & { when: Date } => c.when !== null);
  const byDay = new Map<string, typeof dated>();
  for (const c of dated) {
    const day = albertaDay(c.when);
    byDay.set(day, [...(byDay.get(day) ?? []), c]);
  }

  const intl = locale === "fr" ? "fr-CA" : "en-CA";
  const monthLabel = new Intl.DateTimeFormat(intl, { month: "long", year: "numeric", timeZone: "UTC" }).format(monthStart);
  const weekdayFmt = new Intl.DateTimeFormat(intl, { weekday: "short", timeZone: "UTC" });
  // Weeks start on Monday.
  const weekdays = Array.from({ length: 7 }, (_, i) => weekdayFmt.format(new Date(Date.UTC(2024, 0, 1 + i))));
  const lead = (monthStart.getUTCDay() + 6) % 7;
  const daysInMonth = new Date(Date.UTC(year, monthIndex, 0)).getUTCDate();
  const cells = Array.from({ length: Math.ceil((lead + daysInMonth) / 7) * 7 }, (_, i) => {
    const day = i - lead + 1;
    return day >= 1 && day <= daysInMonth ? `${current}-${String(day).padStart(2, "0")}` : null;
  });
  const dateTime = new Intl.DateTimeFormat(intl, { dateStyle: "medium", timeStyle: "short", timeZone: CAMPAIGN_TIME_ZONE });
  const time = new Intl.DateTimeFormat(intl, { timeStyle: "short", timeZone: CAMPAIGN_TIME_ZONE });
  const statusVariant = { DRAFT: "neutral", SCHEDULED: "blue", SENDING: "navy", SENT: "mint" } as const;

  return (
    <DashboardShell navItems={await adminNavItems(tNav, user)} userName={user.name ?? ""}>
      <PageHeader title={t("title")} description={t("description")} />
      <div className="mt-4">
        <Button href="/admin/campaigns/new">
          <Plus className="size-4" aria-hidden="true" />
          {t("list.new")}
        </Button>
      </div>

      {/* Calendar */}
      <section className="mt-8 rounded-2xl border border-neutral-200 bg-white p-4 sm:p-6" aria-labelledby="campaign-calendar">
        <div className="flex items-center justify-between gap-3">
          <h2 id="campaign-calendar" className="text-lg font-extrabold capitalize text-navy">{monthLabel}</h2>
          <div className="flex items-center gap-1">
            <Link href={`/admin/campaigns?month=${shift(-1)}`} className="rounded-lg p-2 text-navy hover:bg-neutral-100" aria-label={t("calendar.previous")}>
              <ChevronLeft className="size-5" />
            </Link>
            <Link href="/admin/campaigns" className="rounded-lg px-3 py-2 text-sm font-semibold text-navy hover:bg-neutral-100">{t("calendar.today")}</Link>
            <Link href={`/admin/campaigns?month=${shift(1)}`} className="rounded-lg p-2 text-navy hover:bg-neutral-100" aria-label={t("calendar.next")}>
              <ChevronRight className="size-5" />
            </Link>
          </div>
        </div>
        <div className="mt-4 overflow-x-auto">
          <div className="grid min-w-[640px] grid-cols-7 gap-px overflow-hidden rounded-xl border border-neutral-200 bg-neutral-200">
            {weekdays.map((w) => (
              <div key={w} className="bg-off-white px-2 py-1.5 text-xs font-bold uppercase text-text-muted">{w}</div>
            ))}
            {cells.map((day, i) => (
              <div key={day ?? `pad-${i}`} className={cn("min-h-24 bg-white p-1.5", !day && "bg-neutral-50", day === today && "ring-2 ring-inset ring-blue")}>
                {day && <p className="text-xs font-bold text-text-muted">{Number(day.slice(8))}</p>}
                <div className="mt-1 space-y-1">
                  {(day ? byDay.get(day) ?? [] : []).map((c) => (
                    <Link key={c.id} href={`/admin/campaigns/${c.id}`} className={cn("block truncate rounded-md border px-1.5 py-0.5 text-[11px] font-semibold", categoryStyle(c.category))} title={c.name}>
                      {time.format(c.when)} · {c.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {(["newsletter", "tutors", "families", "announcement", "reminder"] as const).map((c) => (
            <span key={c} className={cn("rounded-full border px-2.5 py-0.5 text-xs font-semibold", categoryStyle(c))}>{t(`categories.${c}`)}</span>
          ))}
        </div>
      </section>

      {/* List */}
      <section className="mt-8" aria-labelledby="campaign-list">
        <h2 id="campaign-list" className="text-lg font-extrabold text-navy">{t("list.title")}</h2>
        {campaigns.length === 0 ? (
          <p className="mt-3 rounded-xl border border-dashed border-neutral-300 bg-white p-8 text-center text-slate">{t("list.empty")}</p>
        ) : (
          <div className="mt-3 overflow-x-auto rounded-2xl border border-neutral-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-off-white text-xs uppercase tracking-wide text-slate">
                <tr>
                  <th className="px-4 py-3">{t("list.name")}</th>
                  <th className="px-4 py-3">{t("list.category")}</th>
                  <th className="px-4 py-3">{t("list.status")}</th>
                  <th className="px-4 py-3">{t("list.date")}</th>
                  <th className="px-4 py-3">{t("list.recipients")}</th>
                  <th className="px-4 py-3"><span className="sr-only">{t("list.actions")}</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {campaigns.map((c) => {
                  const when = c.sentAt ?? c.scheduledAt;
                  return (
                    <tr key={c.id}>
                      <td className="px-4 py-3">
                        <Link href={`/admin/campaigns/${c.id}`} className="font-semibold text-blue hover:underline">{c.name}</Link>
                        <p className="text-xs text-text-muted">{t(`kinds.${c.kind}`)}</p>
                      </td>
                      <td className="px-4 py-3">
                        <span className={cn("rounded-full border px-2.5 py-0.5 text-xs font-semibold", categoryStyle(c.category))}>{t(`categories.${c.category}`)}</span>
                      </td>
                      <td className="px-4 py-3"><Badge variant={statusVariant[c.status]}>{t(`statuses.${c.status}`)}</Badge></td>
                      <td className="px-4 py-3 text-text-secondary">{when ? dateTime.format(when) : "—"}</td>
                      <td className="px-4 py-3 text-text-secondary">
                        {c.status === "SENT" || c.status === "SENDING" ? t("list.sentOf", { sent: c.sentCount, total: c.recipientCount }) : "—"}
                        {c.failedCount > 0 && <span className="ml-1 text-error">({t("list.failed", { count: c.failedCount })})</span>}
                        {stats.get(c.id)?.openRate != null && (
                          <p className="text-xs text-text-muted">{t("list.rates", { open: stats.get(c.id)!.openRate!, click: stats.get(c.id)!.clickRate ?? 0 })}</p>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <CampaignRowActions id={c.id} name={c.name} canDelete={c.status === "DRAFT"} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </DashboardShell>
  );
}
