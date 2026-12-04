import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/lib/auth";
import { redirect } from "@/i18n/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { adminNavItems } from "@/lib/adminNav";
import { requireAdminPermission } from "@/services/adminPermissions";
import { getMarketingOverview, type PeriodValue } from "@/services/marketingMetrics";
import { getGoogleMarketing } from "@/services/googleMarketing";
import { GoogleMarketingSection } from "@/components/admin/GoogleMarketingSection";
import { getPostHogMarketing } from "@/services/posthogMarketing";
import { getBingMarketing } from "@/services/bingMarketing";
import { BingMarketingSection, PostHogMarketingSection } from "@/components/admin/SiteInsightsSections";

/**
 * MARKETING1 — acquisition and conversion at a glance, from FutureTutor's
 * own data. Needs ADMIN_PAYMENTS_READ (it shows revenue). Google Analytics
 * and Search Console are listed as a pending connection, never faked.
 */
const PERIODS = [7, 30, 90] as const;

function Delta({ value, label }: { value: PeriodValue; label: (key: string, values?: Record<string, string>) => string }) {
  if (value.previous === 0 && value.current === 0) return <span className="text-xs text-text-muted">{label("noChange")}</span>;
  if (value.previous === 0) return <span className="text-xs font-semibold text-[#047857]">{label("newThisPeriod")}</span>;
  const pct = Math.round(((value.current - value.previous) / value.previous) * 100);
  const tone = pct > 0 ? "text-[#047857]" : pct < 0 ? "text-[#b91c1c]" : "text-text-muted";
  return <span className={`text-xs font-semibold ${tone}`}>{label("vsPrevious", { pct: `${pct > 0 ? "+" : ""}${pct} %` })}</span>;
}

export default async function AdminMarketingPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ days?: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const session = await auth();
  const user = session?.user;
  if (!user || (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN")) {
    redirect({ href: "/login", locale });
    return;
  }
  await requireAdminPermission(session, "ADMIN_PAYMENTS_READ");
  const { days } = await searchParams;
  const periodDays = PERIODS.find((p) => String(p) === days) ?? 30;

  const [t, tNav, data, google, posthog, bing] = await Promise.all([getTranslations({ locale, namespace: "admin.marketing" }), getTranslations({ locale, namespace: "dashboard.nav" }), getMarketingOverview({ periodDays }), getGoogleMarketing({ periodDays }), getPostHogMarketing({ periodDays }), getBingMarketing({ periodDays })]);
  const money = new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });
  const day = new Intl.DateTimeFormat(locale === "fr" ? "fr-CA" : "en-CA", { day: "numeric", month: "short", timeZone: "UTC" });
  const label = (key: string, values?: Record<string, string>) => t(`delta.${key}`, values);
  const conversionPct = data.recentSignupConversion.signups ? Math.round((data.recentSignupConversion.paid / data.recentSignupConversion.signups) * 100) : 0;
  const maxWeekly = Math.max(1, ...data.weekly.map((w) => w.families));

  const tiles: { key: string; value: string; delta: PeriodValue; tone: string }[] = [
    { key: "newFamilies", value: String(data.newFamilies.current), delta: data.newFamilies, tone: "border-t-blue" },
    { key: "firstTimePayers", value: String(data.firstTimePayers.current), delta: data.firstTimePayers, tone: "border-t-mint" },
    { key: "paidSessions", value: String(data.paidSessions.current), delta: data.paidSessions, tone: "border-t-sun" },
    { key: "revenue", value: money.format(data.revenueCents.current / 100), delta: data.revenueCents, tone: "border-t-coral" },
    { key: "newTutorApplicants", value: String(data.newTutorApplicants.current), delta: data.newTutorApplicants, tone: "border-t-lilac" },
    { key: "matchingLeads", value: String(data.matchingLeads.created.current), delta: data.matchingLeads.created, tone: "border-t-sky" },
  ];

  return (
    <DashboardShell navItems={await adminNavItems(tNav, user)} userName={user.name ?? ""}>
      <PageHeader title={t("title")} description={t("description")} />

      <nav className="mt-5 flex flex-wrap gap-2" aria-label={t("periodLabel")}>
        {PERIODS.map((p) => (
          <Button key={p} href={`/admin/marketing?days=${p}`} size="sm" variant={p === periodDays ? "primary" : "outline"} aria-current={p === periodDays ? "page" : undefined}>
            {t("period", { days: p })}
          </Button>
        ))}
      </nav>

      <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-label={t("kpiLabel")}>
        {tiles.map((tile) => (
          <div key={tile.key} className={`rounded-2xl border border-border border-t-[5px] bg-white p-5 ${tile.tone}`}>
            <p className="text-sm text-text-secondary">{t(`tiles.${tile.key}`)}</p>
            <p className="mt-1 text-3xl font-bold text-navy">{tile.value}</p>
            <div className="mt-1"><Delta value={tile.delta} label={label} /></div>
          </div>
        ))}
      </section>

      {/* MARKETING2 — website traffic and Google search, from Google Analytics and Search Console. */}
      <GoogleMarketingSection result={google} t={(key, values) => t(key, values)} locale={locale} />

      {/* MARKETING3 — on-site behaviour (PostHog) and Bing search. */}
      <PostHogMarketingSection result={posthog} t={(key, values) => t(key, values)} locale={locale} />
      <BingMarketingSection result={bing} t={(key, values) => t(key, values)} locale={locale} />

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="min-w-0 rounded-2xl border border-border bg-white p-5 sm:p-6" aria-labelledby="weekly-title">
          <h2 id="weekly-title" className="text-lg font-bold text-navy">{t("weekly.title")}</h2>
          <p className="mt-1 text-sm text-text-secondary">{t("weekly.description")}</p>
          <div className="mt-6 flex h-48 items-end gap-1 sm:gap-2" role="img" aria-label={t("weekly.aria")}>
            {data.weekly.map((week) => (
              <div key={week.weekStart} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1">
                <span className="text-xs font-semibold text-navy">{week.families || ""}</span>
                <div className="relative w-full rounded-t-md bg-blue-100" style={{ height: `${(week.families / maxWeekly) * 100}%`, minHeight: week.families ? 6 : 2 }}>
                  {week.firstPayments > 0 && <div className="absolute inset-x-0 bottom-0 rounded-t-md bg-mint" style={{ height: `${Math.min(100, (week.firstPayments / Math.max(1, week.families)) * 100)}%` }} />}
                </div>
                <span className="max-w-full truncate text-[10px] text-text-muted">{day.format(new Date(`${week.weekStart}T00:00:00Z`))}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-text-secondary">
            <span className="inline-flex items-center gap-1.5"><span className="size-3 rounded-sm bg-blue-100" aria-hidden="true" />{t("weekly.families")}</span>
            <span className="inline-flex items-center gap-1.5"><span className="size-3 rounded-sm bg-mint" aria-hidden="true" />{t("weekly.firstPayments")}</span>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-white p-6" aria-labelledby="conversion-title">
          <h2 id="conversion-title" className="text-lg font-bold text-navy">{t("conversion.title")}</h2>
          <p className="mt-4 text-5xl font-bold text-navy">{conversionPct} %</p>
          <p className="mt-2 text-sm leading-6 text-text-secondary">{t("conversion.description", { paid: data.recentSignupConversion.paid, signups: data.recentSignupConversion.signups })}</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-4 text-sm">
            <div><dt className="text-text-secondary">{t("leads.directoryForm")}</dt><dd className="mt-1 text-xl font-bold text-navy">{data.matchingLeads.directoryForm}</dd></div>
            <div><dt className="text-text-secondary">{t("leads.quickMatchNoTutor")}</dt><dd className="mt-1 text-xl font-bold text-navy">{data.matchingLeads.quickMatchNoTutor}</dd></div>
            <div><dt className="text-text-secondary">{t("leads.stillNew")}</dt><dd className="mt-1 text-xl font-bold text-navy">{data.matchingLeads.stillNew}</dd></div>
            <div><dt className="text-text-secondary">{t("leads.overdue")}</dt><dd className={`mt-1 text-xl font-bold ${data.matchingLeads.overdue ? "text-[#b91c1c]" : "text-navy"}`}>{data.matchingLeads.overdue}</dd></div>
          </dl>
          {data.matchingLeads.stillNew > 0 && <Button href="/admin/matching-leads" variant="outline" size="sm" className="mt-4">{t("leads.cta")}</Button>}
          <div className="mt-6 border-t border-border pt-4">
            <h3 className="text-sm font-bold text-navy">{t("campaigns.title")}</h3>
            {data.campaignLeads.length === 0 ? (
              <p className="mt-2 text-sm text-text-secondary">{t("campaigns.empty")}</p>
            ) : (
              <table className="mt-2 w-full text-sm">
                <thead><tr className="text-left text-text-secondary"><th className="py-1 font-medium">{t("campaigns.campaign")}</th><th className="py-1 font-medium">{t("campaigns.source")}</th><th className="py-1 text-right font-medium">{t("campaigns.leads")}</th></tr></thead>
                <tbody>
                  {data.campaignLeads.map((row) => (
                    <tr key={`${row.campaign}-${row.source}`} className="border-t border-border"><td className="py-1.5 text-navy">{row.campaign}</td><td className="py-1.5 text-navy">{row.source}</td><td className="py-1.5 text-right font-bold text-navy">{row.count}</td></tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>
      </div>

      <section className="mt-6 rounded-2xl border border-border bg-white p-6" aria-labelledby="signup-sources-title">
        <h2 id="signup-sources-title" className="text-lg font-bold text-navy">{t("signupSources.title")}</h2>
        {data.signupSources.length === 0 ? (
          <p className="mt-2 text-sm text-text-secondary">{t("signupSources.empty")}</p>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-left text-text-secondary"><th className="py-1 font-medium">{t("signupSources.source")}</th><th className="py-1 font-medium">{t("signupSources.campaign")}</th><th className="py-1 font-medium">{t("signupSources.content")}</th><th className="py-1 text-right font-medium">{t("signupSources.families")}</th><th className="py-1 text-right font-medium">{t("signupSources.tutors")}</th><th className="py-1" /></tr></thead>
              <tbody>
                {data.signupSources.map((row) => (
                  <tr key={`${row.source}-${row.campaign}-${row.content}`} className="border-t border-border">
                    <td className="py-1.5 text-navy">{row.source}</td>
                    <td className="py-1.5 text-navy">{row.campaign ?? "—"}</td>
                    <td className="py-1.5 text-navy">{row.content ?? "—"}</td>
                    <td className="py-1.5 text-right font-bold text-navy">{row.families}</td>
                    <td className="py-1.5 text-right font-bold text-navy">{row.tutors}</td>
                    <td className="py-1.5 text-right">{row.campaign && <a href={`/${locale}/admin/users?campaign=${encodeURIComponent(row.campaign)}`} className="font-semibold text-blue hover:underline">{t("signupSources.view")}</a>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-border bg-white p-6" aria-labelledby="promo-title">
          <h2 id="promo-title" className="text-lg font-bold text-navy">{t("promotions.title")}</h2>
          <p className="mt-1 text-sm text-text-secondary">{t("promotions.summary", { count: data.promotions.redemptions.current, amount: money.format(data.promotions.discountCents / 100) })}</p>
          {data.promotions.topCodes.length > 0 ? (
            <ul className="mt-4 divide-y divide-border">
              {data.promotions.topCodes.map((code) => (
                <li key={code.code} className="flex items-center justify-between py-2 text-sm"><span className="font-mono font-semibold text-navy">{code.code}</span><span className="text-text-secondary">{t("promotions.uses", { count: code.uses })}</span></li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-text-muted">{t("promotions.empty")}</p>
          )}
        </section>

        <section className="rounded-2xl border border-border bg-white p-6" aria-labelledby="referral-title">
          <h2 id="referral-title" className="text-lg font-bold text-navy">{t("referrals.title")}</h2>
          <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
            <div><dt className="text-text-secondary">{t("referrals.familySignups")}</dt><dd className="mt-1 text-xl font-bold text-navy">{data.referrals.familySignups.current}</dd><Delta value={data.referrals.familySignups} label={label} /></div>
            <div><dt className="text-text-secondary">{t("referrals.familyQualified")}</dt><dd className="mt-1 text-xl font-bold text-navy">{data.referrals.familyQualified}</dd></div>
            <div><dt className="text-text-secondary">{t("referrals.tutorInvites")}</dt><dd className="mt-1 text-xl font-bold text-navy">{data.referrals.tutorInvites.current}</dd><Delta value={data.referrals.tutorInvites} label={label} /></div>
            <div><dt className="text-text-secondary">{t("referrals.tutorQualified")}</dt><dd className="mt-1 text-xl font-bold text-navy">{data.referrals.tutorQualified}</dd></div>
          </dl>
          <Button href="/admin/referrals" variant="outline" size="sm" className="mt-4">{t("referrals.cta")}</Button>
        </section>
      </div>

    </DashboardShell>
  );
}
