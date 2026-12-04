import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/lib/auth";
import { redirect } from "@/i18n/navigation";
import { db } from "@/lib/db";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { InterviewRoom } from "@/components/interview/InterviewRoom";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Surface } from "@/components/ui/Surface";
import { tutorNavItems } from "@/lib/tutorNav";
import { missingApplicationDocuments } from "@/services/tutorApplicationWorkflow";
import {
  INTERVIEW_MAX_ANSWER_SECONDS,
  INTERVIEW_MIN_ANSWER_SECONDS,
  INTERVIEW_PREP_SECONDS,
  INTERVIEW_QUESTIONS,
  INTERVIEW_RETAKES_PER_QUESTION,
  interviewQuestionText,
} from "@/lib/interview/questions";

/** TUTOR-AUTO1 — the candidate's online interview, open once the exam is passed. */
export default async function TutorInterviewPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const session = await auth();
  const user = session?.user;
  if (!user || user.role !== "TUTOR") {
    redirect({ href: "/login", locale });
    return;
  }
  const tutorProfile = await db.tutorProfile.findUnique({ where: { userId: user.id }, select: { id: true, applicationStatus: true, user: { select: { image: true } } } });
  if (!tutorProfile) {
    redirect({ href: "/tutor/dashboard", locale });
    return;
  }
  const [t, tNav] = await Promise.all([getTranslations({ locale, namespace: "tutorInterview" }), getTranslations({ locale, namespace: "dashboard.nav" })]);
  const status = tutorProfile.applicationStatus;
  const examPassed = (await db.tutorExamAttempt.count({ where: { tutorProfileId: tutorProfile.id, passed: true } })) > 0;
  const open = status === "INTERVIEW_REQUIRED" && examPassed;
  // ONBOARD1 — documents are due before the interview starts.
  const missingDocs = open ? await missingApplicationDocuments(db, tutorProfile.id) : null;
  const docsDue = Boolean(missingDocs && (missingDocs.education || missingDocs.workAuthorization));
  const finished = ["INTERVIEW_COMPLETED", "FINAL_REVIEW", "APPROVED"].includes(status) && examPassed;

  return (
    <DashboardShell navItems={tutorNavItems(tNav, status)} userName={user.name ?? ""} userImage={tutorProfile.user.image}>
      <PageHeader title={t("title")} description={t("description")} />
      <div className="mt-6">
        {open && docsDue ? (
          <Surface className="mx-auto max-w-2xl">
            <h2 className="text-lg font-extrabold text-navy">{t("documentsDue.title")}</h2>
            <p className="mt-2 text-sm leading-6 text-text-secondary">{t("documentsDue.text")}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-text-primary">
              {missingDocs?.education && <li>{t("documentsDue.education")}</li>}
              {missingDocs?.workAuthorization && <li>{t("documentsDue.workAuthorization")}</li>}
            </ul>
            <Button href="/tutor/documents" className="mt-4">{t("documentsDue.cta")}</Button>
          </Surface>
        ) : open ? (
          <InterviewRoom
            locale={locale}
            questions={INTERVIEW_QUESTIONS.map((question) => ({ key: question.key, text: interviewQuestionText(question, locale) }))}
            prepSeconds={INTERVIEW_PREP_SECONDS}
            maxAnswerSeconds={INTERVIEW_MAX_ANSWER_SECONDS}
            minAnswerSeconds={INTERVIEW_MIN_ANSWER_SECONDS}
            retakes={INTERVIEW_RETAKES_PER_QUESTION}
          />
        ) : (
          <Surface className="mx-auto max-w-2xl">
            <h2 className="text-lg font-extrabold text-navy">{finished ? t("closed.finishedTitle") : t("closed.lockedTitle")}</h2>
            <p className="mt-2 text-sm leading-6 text-text-secondary">{finished ? t("closed.finishedText") : t("closed.lockedText")}</p>
            <Button href="/tutor/dashboard" variant="outline" className="mt-4">{t("closed.cta")}</Button>
          </Surface>
        )}
      </div>
    </DashboardShell>
  );
}
