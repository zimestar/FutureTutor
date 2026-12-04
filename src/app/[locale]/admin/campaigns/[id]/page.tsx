import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/lib/auth";
import { redirect } from "@/i18n/navigation";
import { db } from "@/lib/db";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Surface } from "@/components/ui/Surface";
import { Badge } from "@/components/ui/Badge";
import { adminNavItems } from "@/lib/adminNav";
import { campaignFooter, emptyVersion, renderCampaignHtml, versionFor } from "@/lib/campaigns/content";
import { CAMPAIGN_TIME_ZONE, utcToAlbertaLocal } from "@/lib/campaigns/time";
import { campaignAudienceOf, campaignContentOf } from "@/services/emailCampaigns";
import { campaignStats } from "@/services/campaignEmailEvents";
import { CampaignEditor } from "@/components/admin/campaigns/CampaignEditor";
import { loadEditorSupport } from "../editorData";

/** CAMPAIGNS1 — edit a draft / scheduled campaign, or see how a sent one went. */
export default async function CampaignPage({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const session = await auth();
  const user = session?.user;
  if (!user || user.role !== "SUPER_ADMIN") {
    redirect({ href: user ? "/admin" : "/login", locale });
    return;
  }
  const campaign = await db.emailCampaign.findUnique({ where: { id } });
  if (!campaign) notFound();
  const [t, tNav] = await Promise.all([
    getTranslations({ locale, namespace: "adminCampaigns" }),
    getTranslations({ locale, namespace: "dashboard.nav" }),
  ]);
  const nav = await adminNavItems(tNav, user);
  const content = campaignContentOf(campaign.content);
  const firstName = user.name?.split(/\s+/)[0] ?? null;

  if (campaign.status === "DRAFT" || campaign.status === "SCHEDULED") {
    const support = await loadEditorSupport();
    return (
      <DashboardShell navItems={nav} userName={user.name ?? ""}>
        <PageHeader title={campaign.name} description={t("editor.editDescription")} />
        <CampaignEditor
          initial={{
            id: campaign.id,
            name: campaign.name,
            category: campaign.category,
            kind: campaign.kind,
            status: campaign.status,
            audience: campaignAudienceOf(campaign.audience),
            content: { fr: content.fr ?? emptyVersion(), en: content.en ?? emptyVersion() },
            scheduledLocal: campaign.scheduledAt ? utcToAlbertaLocal(campaign.scheduledAt) : null,
          }}
          assets={support.assets}
          segments={support.segments}
          previewName={firstName}
          minScheduleLocal={support.minScheduleLocal}
        />
      </DashboardShell>
    );
  }

  // SENDING / SENT — read-only report.
  const intl = locale === "fr" ? "fr-CA" : "en-CA";
  const dateTime = new Intl.DateTimeFormat(intl, { dateStyle: "long", timeStyle: "short", timeZone: CAMPAIGN_TIME_ZONE });
  const [byLocale, failures, statsMap, people] = await Promise.all([
    db.emailCampaignRecipient.groupBy({ by: ["locale"], where: { campaignId: id }, _count: { _all: true } }),
    db.emailCampaignRecipient.findMany({ where: { campaignId: id, status: "FAILED" }, select: { email: true, error: true }, take: 50 }),
    campaignStats([id]),
    // Who opened / clicked, most engaged first (capped for very large sends).
    db.emailCampaignRecipient.findMany({
      where: { campaignId: id },
      select: { id: true, email: true, firstName: true, locale: true, status: true, openedAt: true, clickedAt: true, bouncedAt: true },
      orderBy: [{ clickedAt: { sort: "desc", nulls: "last" } }, { openedAt: { sort: "desc", nulls: "last" } }, { email: "asc" }],
      take: 500,
    }),
  ]);
  const shortDate = new Intl.DateTimeFormat(intl, { dateStyle: "medium", timeStyle: "short", timeZone: CAMPAIGN_TIME_ZONE });
  const st = statsMap.get(id)!;
  const previews = (["fr", "en"] as const).flatMap((l) => {
    const chosen = versionFor(content, l);
    if (!chosen || chosen.locale !== l) return [];
    return [{ locale: l, subject: chosen.version.subject, html: renderCampaignHtml({ locale: l, version: chosen.version, firstName, footer: campaignFooter(campaign.kind, l, "https://futuretutor.ca") }) }];
  });
  const rate = (value: number | null) => (value === null ? "" : ` (${value} %)`);
  const stats = [
    { label: t("report.recipients"), value: String(st.recipients) },
    { label: t("report.sent"), value: String(st.sent) },
    { label: t("report.opened"), value: `${st.opened}${rate(st.openRate)}` },
    { label: t("report.clicked"), value: `${st.clicked}${rate(st.clickRate)}` },
    { label: t("report.bounced"), value: String(st.bounced) },
    { label: t("report.failed"), value: String(st.failed) },
    { label: t("report.unsubscribed"), value: String(st.unsubscribed) },
  ];

  return (
    <DashboardShell navItems={nav} userName={user.name ?? ""}>
      <PageHeader title={campaign.name} description={t(`kinds.${campaign.kind}`)} />
      <Surface className="mt-6">
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant={campaign.status === "SENT" ? "mint" : "navy"}>{t(`statuses.${campaign.status}`)}</Badge>
          <p className="text-sm text-text-secondary">
            {campaign.sentAt
              ? t("report.sentAt", { date: dateTime.format(campaign.sentAt) })
              : campaign.startedAt
                ? t("report.startedAt", { date: dateTime.format(campaign.startedAt) })
                : null}
          </p>
        </div>
        <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {stats.map((s) => (
            <div key={s.label} className="min-w-0 rounded-xl bg-off-white p-3 sm:p-4">
              <dt className="text-xs font-bold uppercase tracking-wide text-text-muted">{s.label}</dt>
              <dd className="mt-1 text-xl font-extrabold text-navy sm:text-2xl">{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm text-text-secondary">
          {byLocale.map((row) => `${row.locale.toUpperCase()} : ${row._count._all}`).join(" · ")}
        </p>
        <p className="mt-2 text-xs text-text-muted">{t("report.statsNote")}</p>
        {failures.length > 0 && (
          <details className="mt-4 text-sm">
            <summary className="cursor-pointer font-semibold text-error">{t("report.failures", { count: failures.length })}</summary>
            <ul className="mt-2 space-y-1 text-text-secondary">
              {failures.map((f) => (
                <li key={f.email}>{f.email} — {f.error}</li>
              ))}
            </ul>
          </details>
        )}
      </Surface>
      <Surface className="mt-6">
        <h2 className="text-lg font-extrabold text-navy">{t("report.peopleTitle")}</h2>
        <p className="mt-1 text-sm text-text-secondary">{t("report.peopleSummary", { opened: st.opened, notOpened: Math.max(0, st.sent - st.opened) })}</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs font-bold uppercase tracking-wide text-text-muted">
                <th className="py-2 pr-3">{t("report.colRecipient")}</th>
                <th className="py-2 pr-3">{t("report.colLanguage")}</th>
                <th className="py-2 pr-3">{t("report.opened")}</th>
                <th className="py-2">{t("report.clicked")}</th>
              </tr>
            </thead>
            <tbody>
              {people.map((p) => (
                <tr key={p.id} className="border-b border-border/60 last:border-0">
                  <td className="py-2.5 pr-3">
                    <span className="font-semibold text-navy">{p.firstName ?? "—"}</span>
                    <span className="ml-2 text-text-secondary">{p.email}</span>
                  </td>
                  <td className="py-2.5 pr-3 uppercase text-text-secondary">{p.locale}</td>
                  <td className="py-2.5 pr-3">
                    {p.status === "FAILED" ? (
                      <Badge variant="outline" className="border-error/40 text-error">{t("report.failed")}</Badge>
                    ) : p.bouncedAt ? (
                      <Badge variant="outline" className="border-error/40 text-error">{t("report.bounced")}</Badge>
                    ) : p.openedAt ? (
                      <Badge variant="mint">{shortDate.format(p.openedAt)}</Badge>
                    ) : (
                      <span className="text-text-muted">{t("report.notOpened")}</span>
                    )}
                  </td>
                  <td className="py-2.5">{p.clickedAt ? <Badge variant="blue">{shortDate.format(p.clickedAt)}</Badge> : <span className="text-text-muted">—</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Surface>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {previews.map((p) => (
          <Surface key={p.locale} padding="sm">
            <p className="px-1 text-xs font-bold uppercase tracking-wide text-text-muted">{p.locale.toUpperCase()} · {p.subject}</p>
            <iframe title={p.subject} srcDoc={p.html} sandbox="" className="mt-2 h-[640px] w-full rounded-lg border border-neutral-200 bg-white" />
          </Surface>
        ))}
      </div>
    </DashboardShell>
  );
}
