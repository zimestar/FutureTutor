import { notFound } from "next/navigation";
import { Lock } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/lib/auth";
import { redirect } from "@/i18n/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { adminNavItems } from "@/lib/adminNav";
import { getMatchingLead } from "@/services/matchingLeads";
import { hasAdminPermission } from "@/lib/adminPermission";
import { updateMatchingLeadAction } from "@/lib/actions/matchingLeads";
import { MATCHING_LEAD_NOTE_MAX, MATCHING_LEAD_STATUSES, MATCHING_LEAD_TEXT_MAX } from "@/schemas/matchingLeads";

/** MATCHING-LEADS1 — one family's request, how to reach them, and the follow-up. */
export default async function AdminMatchingLeadDetailPage({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const session = await auth();
  const user = session?.user;
  if (!user || (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN")) {
    redirect({ href: "/login", locale });
    return;
  }

  const lead = await getMatchingLead(id);
  if (!lead) notFound();

  const [t, tNav, tSubjects, tLevels, canManage] = await Promise.all([
    getTranslations({ locale, namespace: "admin.matchingLeads" }),
    getTranslations({ locale, namespace: "dashboard.nav" }),
    getTranslations({ locale, namespace: "subjects.items" }),
    getTranslations({ locale, namespace: "gradeLevels" }),
    hasAdminPermission(user, "ADMIN_QUICKMATCH_MANAGE"),
  ]);
  const dateFormat = new Intl.DateTimeFormat(locale, { dateStyle: "full", timeStyle: "short", timeZone: "America/Edmonton" });
  const locked = lead.status === "CLOSED";
  const subject = [lead.subjectSlug ? tSubjects(lead.subjectSlug) : null, lead.subjectText].filter(Boolean).join(" — ") || "—";

  const facts: Array<[string, string | null]> = [
    [t("fields.requester"), t(`roles.${lead.requesterRole === "STUDENT" ? "STUDENT" : "PARENT"}`)],
    [t("fields.student"), lead.studentName],
    [t("fields.subject"), subject],
    [t("fields.level"), lead.levelSlug ? tLevels(lead.levelSlug) : null],
    [t("fields.mode"), lead.tutoringMode ? t(`modes.${lead.tutoringMode}`) : null],
    [t("fields.city"), [lead.city, lead.province].filter(Boolean).join(", ") || null],
    [t("fields.requestedStart"), lead.requestedStartAt ? dateFormat.format(lead.requestedStartAt) : null],
    [t("fields.received"), dateFormat.format(lead.createdAt)],
  ];

  return (
    <DashboardShell navItems={await adminNavItems(tNav, user)} userName={user.name ?? ""}>
      <Button href="/admin/matching-leads" variant="outline" size="sm">
        {t("back")}
      </Button>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">{lead.contactName}</h1>
        <Badge variant="outline">{t(`sources.${lead.source}`)}</Badge>
        <Badge variant={lead.status === "ASSIGNED" ? "mint" : "outline"}>{t(`statuses.${lead.status}`)}</Badge>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button href={`mailto:${lead.contactEmail}`} size="sm">
          {t("emailCta")} · {lead.contactEmail}
        </Button>
        {lead.contactPhone && (
          <Button href={`tel:${lead.contactPhone.replace(/[^+\d]/g, "")}`} size="sm" variant="outline">
            {t("callCta")} · {lead.contactPhone}
          </Button>
        )}
      </div>

      <dl className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-neutral-200 bg-white p-5 sm:grid-cols-2">
        {facts.map(([label, value]) =>
          value ? (
            <div key={label}>
              <dt className="text-sm text-slate">{label}</dt>
              <dd className="font-semibold text-navy">{value}</dd>
            </div>
          ) : null
        )}
        {lead.availability && (
          <div className="sm:col-span-2">
            <dt className="text-sm text-slate">{t("fields.availability")}</dt>
            <dd className="mt-1 whitespace-pre-wrap rounded-lg bg-off-white p-3 text-navy">{lead.availability}</dd>
          </div>
        )}
        {lead.message && (
          <div className="sm:col-span-2">
            <dt className="text-sm text-slate">{t("fields.message")}</dt>
            {/* Plain text rendered as text: React escapes it. */}
            <dd className="mt-1 whitespace-pre-wrap rounded-lg bg-off-white p-3 text-navy">{lead.message}</dd>
          </div>
        )}
      </dl>

      {canManage ? (
        <form
          action={updateMatchingLeadAction.bind(null, lead.id)}
          className={`mt-6 flex flex-col gap-4 rounded-2xl border p-5 ${locked ? "border-neutral-200 bg-neutral-100" : "border-neutral-200 bg-white"}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-bold text-navy">{t("handling")}</h2>
            {locked && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-200 px-3 py-1 text-xs font-semibold text-neutral-700">
                <Lock className="size-3.5" aria-hidden="true" />
                {t("lockedBadge")}
              </span>
            )}
          </div>
          {locked && (
            <p className="rounded-lg bg-white px-3 py-2 text-sm text-neutral-700 ring-1 ring-neutral-200">
              {t("lockedNotice", { date: lead.closedAt ? dateFormat.format(lead.closedAt) : "—" })}
            </p>
          )}
          {/* MATCHING-LEADS1 — a closed request is read-only (also enforced server-side). */}
          <fieldset disabled={locked} className="flex flex-col gap-4 disabled:cursor-not-allowed disabled:opacity-60">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="lead-status" className="mb-1.5 block text-sm font-semibold text-navy">
                {t("statusLabel")}
              </label>
              <Select id="lead-status" name="status" defaultValue={lead.status}>
                {MATCHING_LEAD_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {t(`statuses.${status}`)}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <label htmlFor="lead-tutor" className="mb-1.5 block text-sm font-semibold text-navy">
                {t("assignedTutorLabel")}
              </label>
              <Input id="lead-tutor" name="assignedTutorName" maxLength={MATCHING_LEAD_TEXT_MAX} defaultValue={lead.assignedTutorName ?? ""} />
            </div>
          </div>
          <div>
            <label htmlFor="lead-note" className="mb-1.5 block text-sm font-semibold text-navy">
              {t("noteLabel")}
            </label>
            <textarea
              id="lead-note"
              name="adminNote"
              rows={4}
              maxLength={MATCHING_LEAD_NOTE_MAX}
              defaultValue={lead.adminNote ?? ""}
              className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-navy focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/20"
            />
            <p className="mt-1 text-xs text-slate">{t("noteHelp")}</p>
          </div>
          </fieldset>
          {!locked && (
            <div className="flex flex-wrap items-center gap-3">
              <Button type="submit">{t("save")}</Button>
              <p className="text-xs text-slate">{t("closeWarning")}</p>
            </div>
          )}
        </form>
      ) : (
        lead.adminNote && <p className="mt-6 whitespace-pre-wrap rounded-2xl border border-neutral-200 bg-white p-5 text-navy">{lead.adminNote}</p>
      )}
    </DashboardShell>
  );
}
