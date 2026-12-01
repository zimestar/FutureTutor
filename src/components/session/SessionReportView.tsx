import { getTranslations } from "next-intl/server";
import { ClipboardList } from "lucide-react";
import { Surface } from "@/components/ui/Surface";

/** SESSION-REPORT1 — the submitted report, as the parent (and tutor) see it. */
export async function SessionReportView({
  locale,
  report,
  tutorName,
}: {
  locale: string;
  tutorName: string;
  report: {
    topics: string;
    engagement: number;
    understanding: "MASTERED" | "PROGRESSING" | "NEEDS_REVIEW";
    homework: string | null;
    summary: string;
    nextSteps: string | null;
    submittedAt: Date;
  };
}) {
  const t = await getTranslations({ locale, namespace: "sessionReport" });
  const submitted = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(report.submittedAt);
  const rows = [
    { label: t("view.topics"), value: report.topics },
    { label: t("view.engagement"), value: `${report.engagement}/5 · ${t(`engagementScale.${report.engagement}`)}` },
    { label: t("view.understanding"), value: t(`understandingScale.${report.understanding}`) },
    { label: t("view.homework"), value: report.homework ?? t("view.noHomework") },
    ...(report.nextSteps ? [{ label: t("view.nextSteps"), value: report.nextSteps }] : []),
  ];
  return (
    <Surface id="session-report" aria-labelledby="session-report-view-title">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue">
          <ClipboardList className="size-5" aria-hidden="true" />
        </span>
        <div>
          <h2 id="session-report-view-title" className="text-lg font-extrabold text-navy">{t("view.title")}</h2>
          <p className="mt-1 text-xs text-text-muted">{t("view.by", { name: tutorName, date: submitted })}</p>
        </div>
      </div>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        {rows.map((row) => (
          <div key={row.label} className="rounded-xl bg-off-white p-3">
            <dt className="text-xs font-bold uppercase tracking-wide text-text-muted">{row.label}</dt>
            <dd className="mt-1 text-sm font-semibold text-navy">{row.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 rounded-xl border border-neutral-200 p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-text-muted">{t("view.summary")}</p>
        <p className="mt-2 whitespace-pre-line text-sm leading-6 text-text-primary">{report.summary}</p>
      </div>
    </Surface>
  );
}
