import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { calculateAgeAsOf } from "@/lib/studentAgePolicy";
import { auth } from "@/lib/auth";
import { Link, redirect } from "@/i18n/navigation";
import { db } from "@/lib/db";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Input";
import { AdminInterviewSection } from "@/components/dashboard/AdminInterviewSection";
import { AiInterviewReview } from "@/components/admin/AiInterviewReview";
import { TutorPayoutTierSelect } from "@/components/dashboard/TutorPayoutTierSelect";
import {
  hasApprovedEducationDocument,
  interviewIsFullyScored,
  allRequiredTrainingComplete,
  hasPassedExam,
  hasApprovedWorkAuthorization,
  tutorMeetsAgeRequirement,
} from "@/services/tutorApplicationWorkflow";
import {
  startDocumentReviewAction,
  requireInterviewAction,
  sendToFinalReviewAction,
  approveTutorAction,
  rejectTutorAction,
  suspendTutorAction,
  reactivateTutorAction,
} from "@/lib/actions/adminTutorReview";
import { approveDocumentAction, rejectDocumentAction, requestDocumentReplacementAction } from "@/lib/actions/tutorDocuments";
import { verifyEducationAction, verifyCertificationAction } from "@/lib/actions/tutorEducation";
import { requireTrainingAction } from "@/lib/actions/tutorTraining";
import { requireExamAction } from "@/lib/actions/tutorExam";
import { adminNavItems } from "@/lib/adminNav";
import { Avatar } from "@/components/ui/Avatar";
import { getTutorLifecycle } from "@/lib/lifecycle";
import { loadAdminReminderRows } from "@/lib/lifecycle/reminders/adminObservability";
import { LifecycleSummaryCard } from "@/components/admin/LifecycleSummaryCard";
import { Stars } from "@/components/reviews/RateSessionForm";
import { setReviewStatusAction } from "@/lib/actions/reviews";
import { PUBLIC_RATING_MIN_REVIEWS } from "@/lib/ratings";

export default async function AdminTutorDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const session = await auth();
  const user = session?.user;
  if (!user || (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN")) {
    redirect({ href: "/login", locale });
    return;
  }

  const t = await getTranslations({ locale, namespace: "admin.tutorDetail" });
  const tInterview = await getTranslations({ locale, namespace: "tutorInterview.admin" });
  const tNav = await getTranslations({ locale, namespace: "dashboard.nav" });
  const tStatus = await getTranslations({ locale, namespace: "dashboard.tutor.applicationStatus" });
  const tDocType = await getTranslations({ locale, namespace: "tutorDocuments.types" });
  const tDocStatus = await getTranslations({ locale, namespace: "tutorDocuments.status" });
  const tLifecycle = await getTranslations({ locale, namespace: "admin" });
  const tReviews = await getTranslations({ locale, namespace: "reviews" });

  const tutor = await db.tutorProfile.findUnique({
    where: { id },
    include: {
      user: { select: { name: true, email: true, image: true } },
      education: true,
      certifications: true,
      documents: { orderBy: { uploadedAt: "desc" } },
      interviews: { orderBy: { scheduledAt: "desc" }, include: { evaluations: true, answers: { orderBy: { position: "asc" } } } },
      trainingProgress: true,
      examAttempts: { orderBy: { attemptNumber: "desc" } },
      scores: { where: { scopeType: "OVERALL", scopeKey: "OVERALL" } },
      reviews: {
        orderBy: { createdAt: "desc" },
        take: 50,
        include: { studentProfile: { select: { firstName: true } }, booking: { select: { startAt: true, subject: { select: { slug: true } } } } },
      },
    },
  });
  if (!tutor) notFound();

  const [docsGateOk, interviewGateOk, trainingGateOk, examGateOk, trainingModules, workGateOk] = await Promise.all([
    hasApprovedEducationDocument(db, tutor.id),
    interviewIsFullyScored(db, tutor.id),
    allRequiredTrainingComplete(db, tutor.id),
    hasPassedExam(db, tutor.id),
    db.trainingModule.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } }),
    hasApprovedWorkAuthorization(db, tutor.id),
  ]);
  // WORKAUTH1 — declared right to work in Canada and the state of its proof.
  const tWork = await getTranslations({ locale, namespace: "tutorDocuments.workAuthorization" });
  const workProofs = tutor.documents.filter((d) => d.type === "WORK_AUTHORIZATION");
  const workProofState = workProofs.some((d) => d.status === "APPROVED")
    ? "approved"
    : workProofs.some((d) => d.status === "UPLOADED" || d.status === "PENDING_REVIEW")
      ? "pending"
      : "missing";

  // TUTOR-AGE1 — age of majority of the province.
  const ageGateOk = tutorMeetsAgeRequirement(tutor);
  const status = tutor.applicationStatus;
  const approvedDocuments = tutor.documents.filter((d) => d.status === "APPROVED");
  const latestInterview = tutor.interviews[0];
  const score = tutor.scores[0];
  const lifecycle = await getTutorLifecycle(db, tutor.id);
  const reminders = await loadAdminReminderRows(db, tutor.id, "TUTOR_CERTIFICATION");

  return (
    <DashboardShell
      navItems={await adminNavItems(tNav, user)}
      userName={user.name ?? ""}
    >
      <div className="flex flex-wrap items-center gap-4">
        <Avatar name={tutor.user.name ?? tutor.user.email} src={tutor.user.image ?? undefined} size={72} />
        <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">{tutor.user.name}</h1>
        <Badge variant={status === "APPROVED" ? "mint" : "outline"}>{tStatus(status)}</Badge>
        {tutor.validationVersion && (
          <span className="text-xs text-slate">{t("validationVersion", { version: tutor.validationVersion })}</span>
        )}
        </div>
      </div>
      <p className="mt-1 text-sm text-slate [overflow-wrap:anywhere]">{tutor.user.email}</p>
      <p className="mt-1 text-xs text-slate">
        {tutor.tutorAgreementAcceptedAt
          ? t("tutorAgreementAccepted", {
              version: tutor.tutorAgreementAcceptedVersion ?? "?",
              date: new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(tutor.tutorAgreementAcceptedAt),
              lang: tutor.tutorAgreementAcceptedLocale ?? "?",
            })
          : t("tutorAgreementNotAccepted")}
      </p>
      <p className={`mt-1 text-xs font-semibold ${ageGateOk ? "text-success" : "text-error"}`}>
        {tutor.dateOfBirth
          ? t(ageGateOk ? "age.ok" : "age.under", { age: calculateAgeAsOf(tutor.dateOfBirth, new Date()), province: tutor.province ?? "?" })
          : t("age.missing")}
      </p>
      <p className={`mt-1 text-xs font-semibold ${workGateOk ? "text-success" : "text-error"}`}>
        {t("workAuthorization.line", {
          status: tutor.workAuthorizationStatus ? tWork(`options.${tutor.workAuthorizationStatus}`) : t("workAuthorization.notDeclared"),
          proof: t(`workAuthorization.proof.${workProofState}`),
        })}
      </p>

      <TutorPayoutTierSelect
        tutorProfileId={tutor.id}
        currentTier={tutor.payoutTier}
        label={t("payoutTierLabel")}
        tierLabels={{
          NEW: t("payoutTiers.NEW"),
          VERIFIED: t("payoutTiers.VERIFIED"),
          SENIOR: t("payoutTiers.SENIOR"),
          ELITE: t("payoutTiers.ELITE"),
        }}
      />

      <LifecycleSummaryCard state={lifecycle} t={tLifecycle} locale={locale} reminders={reminders} />

      {/* --- Stage actions --- */}
      <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl border border-neutral-200 bg-white p-5">
        {status === "SUBMITTED" && (
          <form action={startDocumentReviewAction.bind(null, tutor.id)}>
            <Button type="submit" size="sm">
              {t("startDocumentReview")}
            </Button>
          </form>
        )}
        {status === "UNDER_REVIEW" && (
          <form action={requireInterviewAction.bind(null, tutor.id)}>
            <Button type="submit" size="sm" disabled={!docsGateOk}>
              {t("requireInterview")}
            </Button>
          </form>
        )}
        {status === "UNDER_REVIEW" && !docsGateOk && (
          <p className="text-sm text-slate">{t("requireInterviewGateHint")}</p>
        )}
        {status === "INTERVIEW_COMPLETED" && (
          <form action={requireTrainingAction.bind(null, tutor.id)}>
            <Button type="submit" size="sm">
              {t("requireTraining")}
            </Button>
          </form>
        )}
        {status === "TRAINING_COMPLETED" && (
          <form action={requireExamAction.bind(null, tutor.id)}>
            <Button type="submit" size="sm">
              {t("requireExam")}
            </Button>
          </form>
        )}
        {status === "EXAM_COMPLETED" && (
          <form action={sendToFinalReviewAction.bind(null, tutor.id)}>
            <Button type="submit" size="sm">
              {t("sendToFinalReview")}
            </Button>
          </form>
        )}
        {status === "FINAL_REVIEW" && (
          <form action={approveTutorAction.bind(null, tutor.id)}>
            <Button type="submit" size="sm" disabled={!docsGateOk || !interviewGateOk || !trainingGateOk || !examGateOk || !workGateOk || !ageGateOk}>
              {t("approveTutor")}
            </Button>
          </form>
        )}
        {status !== "APPROVED" && status !== "REJECTED" && (
          <details className="w-full">
            <summary className="cursor-pointer text-sm font-semibold text-error">{t("rejectTutor")}</summary>
            <form action={rejectTutorAction.bind(null, tutor.id)} className="mt-2 flex gap-2">
              <input
                type="text"
                name="reason"
                required
                placeholder={t("reasonPlaceholder")}
                className="h-10 flex-1 rounded-md border border-neutral-300 px-3 text-sm"
              />
              <Button type="submit" variant="outline" size="sm">
                {t("confirmReject")}
              </Button>
            </form>
          </details>
        )}
        {status === "APPROVED" && (
          <details className="w-full">
            <summary className="cursor-pointer text-sm font-semibold text-error">{t("suspendTutor")}</summary>
            <form action={suspendTutorAction.bind(null, tutor.id)} className="mt-2 flex gap-2">
              <input
                type="text"
                name="reason"
                required
                placeholder={t("reasonPlaceholder")}
                className="h-10 flex-1 rounded-md border border-neutral-300 px-3 text-sm"
              />
              <Button type="submit" variant="outline" size="sm">
                {t("confirmSuspend")}
              </Button>
            </form>
          </details>
        )}
        {status === "SUSPENDED" && (
          <form action={reactivateTutorAction.bind(null, tutor.id)} className="flex gap-2">
            <input
              type="text"
              name="reason"
              required
              placeholder={t("reasonPlaceholder")}
              className="h-10 flex-1 rounded-md border border-neutral-300 px-3 text-sm"
            />
            <Button type="submit" size="sm">
              {t("reactivateTutor")}
            </Button>
          </form>
        )}
      </div>

      {/* --- Education --- */}
      <section className="mt-8">
        <h2 className="mb-3 text-lg font-bold text-navy">{t("educationTitle")}</h2>
        {tutor.education.length === 0 ? (
          <p className="text-sm text-slate">{t("noEducation")}</p>
        ) : (
          <div className="flex flex-col gap-3">
            {tutor.education.map((edu) => (
              <div key={edu.id} className="rounded-lg border border-neutral-200 bg-white p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold text-navy">
                    {edu.institution}
                    {edu.degree ? ` — ${edu.degree}` : ""}
                  </p>
                  <Badge variant={edu.verificationStatus === "VERIFIED" ? "mint" : "outline"}>
                    {t(`verificationStatus.${edu.verificationStatus}`)}
                  </Badge>
                </div>
                {edu.fieldOfStudy && <p className="text-sm text-slate">{edu.fieldOfStudy}</p>}
                {edu.verificationStatus === "UNVERIFIED" && approvedDocuments.length > 0 && (
                  <form action={verifyEducationAction.bind(null, edu.id)} className="mt-3 flex flex-wrap items-center gap-2">
                    <Select name="documentId" required className="h-9 text-sm" containerClassName="w-auto max-w-full">
                      <option value="">{t("selectDocument")}</option>
                      {approvedDocuments.map((doc) => (
                        <option key={doc.id} value={doc.id}>
                          {tDocType(doc.type)} — {doc.originalFileName}
                        </option>
                      ))}
                    </Select>
                    <label className="flex items-center gap-1.5 text-sm text-navy">
                      <input type="checkbox" name="isRelevantToSubjects" />
                      {t("relevantToSubjects")}
                    </label>
                    <Button type="submit" variant="outline" size="sm">
                      {t("verify")}
                    </Button>
                  </form>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* --- Certifications --- */}
      <section className="mt-8">
        <h2 className="mb-3 text-lg font-bold text-navy">{t("certificationsTitle")}</h2>
        {tutor.certifications.length === 0 ? (
          <p className="text-sm text-slate">{t("noCertifications")}</p>
        ) : (
          <div className="flex flex-col gap-3">
            {tutor.certifications.map((cert) => (
              <div key={cert.id} className="rounded-lg border border-neutral-200 bg-white p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold text-navy">{cert.name}</p>
                  <Badge variant={cert.verificationStatus === "VERIFIED" ? "mint" : "outline"}>
                    {t(`verificationStatus.${cert.verificationStatus}`)}
                  </Badge>
                </div>
                {cert.issuer && <p className="text-sm text-slate">{cert.issuer}</p>}
                {cert.verificationStatus === "UNVERIFIED" && approvedDocuments.length > 0 && (
                  <form
                    action={verifyCertificationAction.bind(null, cert.id)}
                    className="mt-3 flex flex-wrap items-center gap-2"
                  >
                    <Select name="documentId" required className="h-9 text-sm" containerClassName="w-auto max-w-full">
                      <option value="">{t("selectDocument")}</option>
                      {approvedDocuments.map((doc) => (
                        <option key={doc.id} value={doc.id}>
                          {tDocType(doc.type)} — {doc.originalFileName}
                        </option>
                      ))}
                    </Select>
                    <label className="flex items-center gap-1.5 text-sm text-navy">
                      <input type="checkbox" name="isRelevantToSubjects" />
                      {t("relevantToSubjects")}
                    </label>
                    <Button type="submit" variant="outline" size="sm">
                      {t("verify")}
                    </Button>
                  </form>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* --- Documents --- */}
      <section className="mt-8">
        <h2 className="mb-3 text-lg font-bold text-navy">{t("documentsTitle")}</h2>
        {tutor.documents.length === 0 ? (
          <p className="text-sm text-slate">{t("noDocuments")}</p>
        ) : (
          <div className="flex flex-col gap-3">
            {tutor.documents.map((doc) => (
              <div key={doc.id} className="rounded-lg border border-neutral-200 bg-white p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-navy">{tDocType(doc.type)}</p>
                    {/* MOBILE-ADMIN1 — in-app viewer with a way back (the raw file took the whole screen in the installed app). */}
                    <Link
                      href={`/admin/tutors/${tutor.id}/documents/${doc.id}`}
                      className="text-sm text-blue underline [overflow-wrap:anywhere]"
                    >
                      {doc.originalFileName}
                    </Link>
                  </div>
                  <Badge variant={doc.status === "APPROVED" ? "mint" : "outline"}>{tDocStatus(doc.status)}</Badge>
                </div>
                {doc.status === "PENDING_REVIEW" && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <form action={approveDocumentAction.bind(null, doc.id)}>
                      <Button type="submit" size="sm">
                        {t("approveDocument")}
                      </Button>
                    </form>
                    {/* TUTOR-PIPELINE1 — one reason, two outcomes: "request a replacement"
                        (the document is the wrong kind or unreadable: please resubmit) or
                        "reject". Both email the reason to the candidate, who can then upload
                        a replacement from their Documents page. */}
                    <form action={rejectDocumentAction.bind(null, doc.id)} className="flex flex-wrap gap-2">
                      <input
                        type="text"
                        name="reason"
                        required
                        aria-label={t("reasonPlaceholder")}
                        placeholder={t("reasonPlaceholder")}
                        className="h-9 min-w-56 flex-1 rounded-md border border-neutral-300 px-2 text-sm"
                      />
                      <Button
                        type="submit"
                        variant="outline"
                        size="sm"
                        formAction={requestDocumentReplacementAction.bind(null, doc.id)}
                      >
                        {t("requestReplacement")}
                      </Button>
                      <Button type="submit" variant="outline" size="sm">
                        {t("rejectDocument")}
                      </Button>
                    </form>
                  </div>
                )}
                {doc.rejectionReason && <p className="mt-2 text-sm text-error">{doc.rejectionReason}</p>}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* --- Interview --- */}
      <section className="mt-8">
        <h2 className="mb-3 text-lg font-bold text-navy">{t("interviewTitle")}</h2>
        {latestInterview?.mode === "AI" && latestInterview.answers.length > 0 && (
          <AiInterviewReview interview={latestInterview} tutorProfileId={tutor.id} t={(key, values) => tInterview(key, values)} />
        )}
        <AdminInterviewSection
          tutorProfileId={tutor.id}
          showInitial={status === "INTERVIEW_REQUIRED" || Boolean(latestInterview)}
          interview={
            latestInterview
              ? {
                  id: latestInterview.id,
                  scheduledAt: latestInterview.scheduledAt ? latestInterview.scheduledAt.toISOString() : null,
                  completedAt: latestInterview.completedAt ? latestInterview.completedAt.toISOString() : null,
                  status: latestInterview.status,
                  evaluations: latestInterview.evaluations.map((e) => ({ criterion: e.criterion, score: e.score, notes: e.notes })),
                }
              : null
          }
          locale={locale}
        />
      </section>

      {/* --- Training --- */}
      <section className="mt-8">
        <h2 className="mb-3 text-lg font-bold text-navy">{t("trainingTitle")}</h2>
        <div className="flex flex-col gap-2">
          {trainingModules.map((mod) => {
            const progress = tutor.trainingProgress.find((p) => p.trainingModuleId === mod.id);
            return (
              <div
                key={mod.id}
                className="flex items-center justify-between rounded-lg border border-neutral-200 bg-white p-3"
              >
                <p className="text-sm font-semibold text-navy">{mod.title}</p>
                <Badge variant={progress?.completedAt ? "mint" : "outline"}>
                  {progress?.completedAt ? t("completed") : t("notCompleted")}
                </Badge>
              </div>
            );
          })}
        </div>
      </section>

      {/* --- Exam attempts --- */}
      <section className="mt-8">
        <h2 className="mb-3 text-lg font-bold text-navy">{t("examTitle")}</h2>
        {tutor.examAttempts.length === 0 ? (
          <p className="text-sm text-slate">{t("noExamAttempts")}</p>
        ) : (
          <div className="flex flex-col gap-2">
            {tutor.examAttempts.map((attempt) => (
              <div
                key={attempt.id}
                className="flex items-center justify-between rounded-lg border border-neutral-200 bg-white p-3 text-sm"
              >
                <span>{t("attemptNumber", { number: attempt.attemptNumber })}</span>
                <span className="font-semibold text-navy">{attempt.score}%</span>
                <Badge variant={attempt.passed ? "mint" : "outline"}>
                  {attempt.passed ? t("passed") : t("failed")}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* --- RATINGS1: family ratings --- */}
      <section className="mt-8" aria-labelledby="tutor-ratings-title">
        <h2 id="tutor-ratings-title" className="mb-3 text-lg font-bold text-navy">{tReviews("adminTitle")}</h2>
        <div className="rounded-lg border border-neutral-200 bg-white p-4">
          {tutor.reviewCount > 0 ? (
            <p className="flex flex-wrap items-center gap-2 text-sm text-slate">
              <span className="text-2xl font-extrabold text-navy">{tutor.ratingAverage.toFixed(2)}</span>
              <Stars value={tutor.ratingAverage} className="size-5" />
              <span>{tReviews("adminCount", { count: tutor.reviewCount })}</span>
              <Badge variant={tutor.reviewCount >= PUBLIC_RATING_MIN_REVIEWS ? "mint" : "outline"}>
                {tutor.reviewCount >= PUBLIC_RATING_MIN_REVIEWS ? tReviews("adminPublic") : tReviews("adminNotYetPublic", { min: PUBLIC_RATING_MIN_REVIEWS })}
              </Badge>
            </p>
          ) : (
            <p className="text-sm text-slate">{tReviews("adminEmpty")}</p>
          )}
        </div>
        {tutor.reviews.length > 0 && (
          <ul className="mt-3 flex flex-col gap-2">
            {tutor.reviews.map((review) => (
              <li key={review.id} className={`rounded-lg border border-neutral-200 p-3 text-sm ${review.status === "HIDDEN" ? "bg-neutral-50 opacity-70" : "bg-white"}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-2">
                    <Stars value={review.rating} />
                    <span className="text-slate">
                      {review.studentProfile.firstName} · {new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(review.booking.startAt)}
                    </span>
                    {review.status === "HIDDEN" && <Badge variant="outline">{tReviews("adminHidden")}</Badge>}
                  </span>
                  <form action={setReviewStatusAction}>
                    <input type="hidden" name="reviewId" value={review.id} />
                    <input type="hidden" name="status" value={review.status === "HIDDEN" ? "PUBLISHED" : "HIDDEN"} />
                    <button type="submit" className="text-xs font-semibold text-blue hover:text-blue-hover">
                      {review.status === "HIDDEN" ? tReviews("adminRepublish") : tReviews("adminHide")}
                    </button>
                  </form>
                </div>
                {review.comment && <p className="mt-2 whitespace-pre-wrap text-navy">{review.comment}</p>}
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* --- Score --- */}
      {score && (
        <section className="mt-8">
          <h2 className="mb-3 text-lg font-bold text-navy">{t("scoreTitle")}</h2>
          <div className="rounded-lg border border-neutral-200 bg-white p-4">
            <p className="text-2xl font-extrabold text-navy">{score.score}/100</p>
            <p className="text-sm text-slate">
              {t("confidence", { level: score.confidence })} · {score.scoreVersion}
            </p>
          </div>
        </section>
      )}
    </DashboardShell>
  );
}
