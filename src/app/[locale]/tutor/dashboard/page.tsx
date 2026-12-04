import { CalendarDays, Clock3, Sparkles, UserRound, WalletCards } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/lib/auth";
import { redirect } from "@/i18n/navigation";
import { db } from "@/lib/db";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { TutorApprovalJourney } from "@/components/dashboard/TutorApprovalJourney";
import { TutorApplicationTimeline } from "@/components/dashboard/TutorApplicationTimeline";
import { TutorAgreementBanner } from "@/components/dashboard/TutorAgreementBanner";
import { TutorSetupGuide } from "@/components/dashboard/TutorSetupGuide";
import { WorkAuthorizationPrompt } from "@/components/dashboard/WorkAuthorizationPrompt";
import { pendingSessionReports } from "@/services/sessionReports";
import { ClipboardCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Feedback";
import { PageHeader } from "@/components/ui/PageHeader";
import { Surface } from "@/components/ui/Surface";
import { DashboardHero } from "@/components/dashboard/DashboardHero";
import { TutorReferralCard } from "@/components/dashboard/TutorReferralCard";
import { TutorShareProfileCard } from "@/components/dashboard/TutorShareProfileCard";
import { listReferralsOfTutor, TUTOR_REFERRAL_BONUS_CENTS, TUTOR_REFERRAL_QUALIFYING_SESSIONS } from "@/services/tutorReferrals";
import { tutorNavItems } from "@/lib/tutorNav";
import { formatBookingTime } from "@/lib/utils";
import { getTutorExperience, TUTOR_JOURNEY_STEPS } from "@/lib/tutorExperience";
import { missingApplicationDocuments } from "@/services/tutorApplicationWorkflow";
import type { TutorApplicationStatus } from "@/generated/prisma/enums";

const statusBadgeVariant = (status: TutorApplicationStatus) =>
  status === "APPROVED" ? "mint" : status === "REJECTED" || status === "SUSPENDED" ? "outline" : "blue";

export default async function TutorDashboardPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const session = await auth();
  const user = session?.user;
  if (!user || user.role !== "TUTOR") {
    redirect({ href: "/login", locale });
    return;
  }

  const t = await getTranslations({ locale, namespace: "dashboard.tutor" });
  const tNav = await getTranslations({ locale, namespace: "dashboard.nav" });
  const tBookingStatus = await getTranslations({ locale, namespace: "booking.status" });
  const tSubjects = await getTranslations({ locale, namespace: "subjects.items" });
  const tMode = await getTranslations({ locale, namespace: "quickMatch.mode" });
  const tPayouts = await getTranslations({ locale, namespace: "tutorPayouts" });

  const tutorProfile = await db.tutorProfile.findUnique({
    where: { userId: user.id },
    select: {
      id: true,
      slug: true,
      applicationStatus: true,
      tutorAgreementAcceptedAt: true,
      stripeConnectStatus: true,
      workAuthorizationStatus: true,
      user: { select: { image: true } },
    },
  });
  const status = tutorProfile?.applicationStatus ?? "DRAFT";
  const userImage = tutorProfile?.user.image;

  // WORKAUTH1 — anyone past the sign-up step (approved tutors included) who
  // still owes the right-to-work answer or its proof gets a priority prompt.
  const workAuthorizationProofs = tutorProfile
    ? await db.tutorDocument.count({
        where: { tutorProfileId: tutorProfile.id, type: "WORK_AUTHORIZATION", status: { in: ["UPLOADED", "PENDING_REVIEW", "APPROVED"] } },
      })
    : 0;
  // ONBOARD1 — documents are only asked for once the online interview is next.
  const documentsNotYetDue = ["DRAFT", "TRAINING_REQUIRED", "TRAINING_COMPLETED", "EXAM_REQUIRED"].includes(status);
  const workAuthorizationMissing =
    !documentsNotYetDue &&
    (!tutorProfile?.workAuthorizationStatus || tutorProfile.workAuthorizationStatus === "NOT_AUTHORIZED" || workAuthorizationProofs === 0);

  if (status !== "APPROVED") {
    // TUTOR-AUTO1 — the journey is built from what the candidate has actually
    // done, so the older admin-driven order is still described correctly.
    const [completedInterviews, passedExamAttempts, missingDocs] = tutorProfile
      ? await Promise.all([
          db.tutorInterview.count({ where: { tutorProfileId: tutorProfile.id, status: "COMPLETED" } }),
          db.tutorExamAttempt.count({ where: { tutorProfileId: tutorProfile.id, passed: true } }),
          missingApplicationDocuments(db, tutorProfile.id),
        ])
      : [0, 0, { education: true, workAuthorization: true }];
    const experience = getTutorExperience(status, {
      interviewDone: completedInterviews > 0,
      examPassed: passedExamAttempts > 0,
      documentsReady: !missingDocs.education && !missingDocs.workAuthorization,
    });
    const stateKey = `experience.states.${experience.copyKey}` as const;

    // PROD-TUTOR-APPLICATION-NOTIFICATIONS1 — a read-only history view over
    // the same rows the notification outbox already creates, not a second
    // source of truth (see TutorApplicationTimeline's own doc comment).
    const applicationEvents = tutorProfile
      ? await db.tutorApplicationNotification.findMany({
          where: { tutorProfileId: tutorProfile.id },
          orderBy: { createdAt: "asc" },
          select: { id: true, event: true, createdAt: true },
        })
      : [];
    const tTimelineEvent = await getTranslations({ locale, namespace: "tutorApplicationEmail.events" });
    const timelineDateFormatter = new Intl.DateTimeFormat(locale, { dateStyle: "medium" });
    const timelineItems = applicationEvents.map((row) => ({
      id: row.id,
      label: tTimelineEvent(`${row.event}.heading`),
      dateLabel: timelineDateFormatter.format(row.createdAt),
    }));

    return (
      <DashboardShell navItems={tutorNavItems(tNav, status)} userName={user.name ?? ""} userImage={userImage}>
        <PageHeader
          eyebrow={t("experience.modeApproval")}
          title={t(`${stateKey}.title`)}
          description={t(`${stateKey}.description`)}
          status={<Badge variant={statusBadgeVariant(status)}>{t(`applicationStatus.${status}`)}</Badge>}
        />
        {workAuthorizationMissing && <WorkAuthorizationPrompt approved={false} />}

        <div className="mt-8 grid gap-6 xl:grid-cols-[minmax(0,1.45fr)_minmax(18rem,0.75fr)]">
          <div className="space-y-6">
            <Alert tone={experience.tone} title={t(`${stateKey}.actionTitle`)}>
              <p>{t(`${stateKey}.actionDescription`)}</p>
              {experience.nextActionHref && (
                <Button href={experience.nextActionHref} size="sm" className="mt-4">
                  {t(`${stateKey}.actionCta`)}
                </Button>
              )}
            </Alert>

            <Surface>
              <TutorApprovalJourney
                title={t("experience.journeyTitle")}
                label={t("experience.journeyLabel")}
                items={TUTOR_JOURNEY_STEPS.map((step) => {
                  const journeyState = experience.journey[step];
                  const isAction = journeyState === "needsAction" && experience.nextActionHref === `/tutor/${step}`;
                  return {
                    id: step,
                    label: t(`lifecycle.steps.${step}`),
                    description: t(`experience.journeySteps.${step}`),
                    state: journeyState,
                    stateLabel: t(`experience.journeyStates.${journeyState}`),
                    action: isAction
                      ? { href: experience.nextActionHref!, label: t(`${stateKey}.actionCta`) }
                      : journeyState === "needsAction" && step === "documents"
                        ? { href: "/tutor/documents", label: t("experience.documentsCta") }
                        : undefined,
                  };
                })}
              />
            </Surface>

            {timelineItems.length > 0 && (
              <Surface>
                <TutorApplicationTimeline title={t("lifecycle.title")} items={timelineItems} />
              </Surface>
            )}
          </div>

          <Surface className="h-fit border-sun-100 bg-sun-50" aria-labelledby="what-happens-next-title">
            <p className="inline-flex rounded-full bg-sun px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-[0.12em] text-navy">
              {t(`experience.responsible.${experience.responsibleParty}`)}
            </p>
            <h2 id="what-happens-next-title" className="mt-2 text-lg font-extrabold text-text-primary">
              {t("experience.whatNextTitle")}
            </h2>
            <p className="mt-2 text-sm leading-6 text-text-secondary">{t(`${stateKey}.whatNext`)}</p>
          </Surface>
        </div>
      </DashboardShell>
    );
  }

  const now = new Date();
  const [nextBooking, pendingOpportunityCount, availabilityDays, latestEarning] = tutorProfile
    ? await Promise.all([
        db.booking.findFirst({
          where: { tutorProfileId: tutorProfile.id, endAt: { gte: now } },
          select: {
            startAt: true,
            timezone: true,
            mode: true,
            status: true,
            studentProfile: { select: { firstName: true } },
            subject: { select: { slug: true } },
          },
          orderBy: { startAt: "asc" },
        }),
        db.tutorInvitation.count({ where: { tutorProfileId: tutorProfile.id, status: "PENDING" } }),
        db.tutorAvailability.count({ where: { tutorProfileId: tutorProfile.id } }),
        db.tutorEarning.findFirst({
          where: { tutorProfileId: tutorProfile.id },
          select: {
            amountCents: true,
            currency: true,
            status: true,
            booking: { select: { startAt: true, subject: { select: { slug: true } } } },
          },
          orderBy: { createdAt: "desc" },
        }),
      ])
    : [null, 0, 0, null];

  const latestEarningAmount = latestEarning
    ? new Intl.NumberFormat(locale, { style: "currency", currency: latestEarning.currency }).format(
        latestEarning.amountCents / 100,
      )
    : null;

  const pendingReports = tutorProfile ? await pendingSessionReports(tutorProfile.id) : [];

  return (
    <DashboardShell navItems={tutorNavItems(tNav, status)} userName={user.name ?? ""} userImage={userImage}>
      <DashboardHero
        tone="coral"
        headingId="tutor-home-heading"
        title={t("approved.title", { name: user.name?.split(" ")[0] ?? "" })}
        description={t("approved.description")}
        badge={
          <span className="flex flex-wrap gap-2">
            <Badge variant="outline" className="border-navy/15 bg-white text-navy">{t("experience.modeTutoring")}</Badge>
            <Badge variant="mint" className="bg-white">{t("applicationStatus.APPROVED")}</Badge>
          </span>
        }
        actions={
          <>
            <Button href="/tutor/bookings" size="lg">{t("approved.viewBookings")}</Button>
            <Button href="/tutor/availability" size="lg" variant="ghost" className="border border-navy/25 hover:bg-navy/5">{t("approved.manageAvailability")}</Button>
          </>
        }
      />

      {workAuthorizationMissing && <WorkAuthorizationPrompt approved />}

      {!tutorProfile?.tutorAgreementAcceptedAt && (
        <div className="mt-6">
          <TutorAgreementBanner />
        </div>
      )}

      {/* Payouts count as set up once submitted to Stripe (PENDING = Stripe verifying). */}
      <TutorSetupGuide
        availabilityDone={availabilityDays > 0}
        payoutsDone={tutorProfile?.stripeConnectStatus === "ACTIVE" || tutorProfile?.stripeConnectStatus === "PENDING"}
        payoutsNeedVerification={tutorProfile?.stripeConnectStatus === "RESTRICTED" || tutorProfile?.stripeConnectStatus === "DISABLED"}
        allowPopup={!workAuthorizationMissing}
      />

      {/* TUTOR-SHARE1 — the tutor's own profile card, ready to share. */}
      {tutorProfile?.slug && <TutorShareProfileCard locale={locale} slug={tutorProfile.slug} />}

      {/* SESSION-REPORT1 — reports owed to parents after recent sessions. */}
      {pendingReports.length > 0 && (
        <Surface className="mt-6 border-2 border-coral/40" aria-labelledby="pending-reports-title">
          <h2 id="pending-reports-title" className="flex items-center gap-2 text-lg font-extrabold text-navy">
            <ClipboardCheck className="size-5 text-coral" aria-hidden="true" />
            {t("reports.title", { count: pendingReports.length })}
          </h2>
          <p className="mt-1 text-sm leading-6 text-text-secondary">{t("reports.description")}</p>
          <ul className="mt-4 divide-y divide-neutral-100">
            {pendingReports.map((r) => (
              <li key={r.bookingId} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <span className="text-sm text-navy">
                  <span className="font-bold">{r.learnerFirstName}</span> · {tSubjects(r.subjectSlug)} ·{" "}
                  {new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short", timeZone: r.timezone }).format(r.startAt)}
                </span>
                <Button href={`/session/${r.bookingId}#session-report`} size="sm">{t("reports.cta")}</Button>
              </li>
            ))}
          </ul>
        </Surface>
      )}

      <div className="reveal-stagger mt-8 grid gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.65fr)]">
        <Surface className="border-blue-100 bg-blue-50 xl:row-span-2" aria-labelledby="next-booking-title">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-blue text-white">
              <CalendarDays className="size-5" aria-hidden="true" />
            </span>
            <h2 id="next-booking-title" className="text-lg font-extrabold text-text-primary">
              {t("approved.nextBookingTitle")}
            </h2>
          </div>
          {nextBooking ? (
            <div className="mt-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xl font-extrabold text-text-primary">{tSubjects(nextBooking.subject.slug)}</p>
                  <p className="mt-1 text-sm text-text-secondary">
                    {t("approved.withStudent", { name: nextBooking.studentProfile.firstName })}
                  </p>
                </div>
                <Badge variant={nextBooking.status === "CONFIRMED" ? "mint" : "outline"}>
                  {tBookingStatus(nextBooking.status)}
                </Badge>
              </div>
              <dl className="mt-5 grid gap-4 rounded-2xl bg-white p-4 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-text-muted">{t("approved.when")}</dt>
                  <dd className="mt-1 text-sm font-semibold text-text-primary">
                    {formatBookingTime(nextBooking.startAt, nextBooking.timezone, locale)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-text-muted">{t("approved.mode")}</dt>
                  <dd className="mt-1 text-sm font-semibold text-text-primary">{tMode(nextBooking.mode)}</dd>
                </div>
              </dl>
              <Button href="/tutor/bookings" variant="outline" size="sm" className="mt-5 bg-white">
                {t("approved.viewBookings")}
              </Button>
            </div>
          ) : (
            <div className="mt-5 rounded-2xl border-2 border-dashed border-blue-100 bg-white p-6">
              <p className="font-bold text-text-primary">{t("approved.noBookingTitle")}</p>
              <p className="mt-1 text-sm leading-6 text-text-secondary">{t("approved.noBookingDescription")}</p>
              <Button href="/tutor/bookings" variant="outline" size="sm" className="mt-4 bg-white">
                {t("approved.viewBookings")}
              </Button>
            </div>
          )}
        </Surface>

        <Surface className="border-coral-100 bg-coral-50" aria-labelledby="quick-match-summary-title">
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-coral text-navy"><Sparkles className="size-5" aria-hidden="true" /></span>
            <h2 id="quick-match-summary-title" className="font-extrabold text-text-primary">{t("approved.quickMatchTitle")}</h2>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-text-primary">{pendingOpportunityCount}</p>
          <p className="mt-1 text-sm text-text-secondary">{t("approved.quickMatchCount", { count: pendingOpportunityCount })}</p>
          <Button href="/tutor/quick-match" variant="outline" size="sm" className="mt-4 bg-white">{t("approved.openQuickMatch")}</Button>
        </Surface>

        <Surface className="border-mint-100 bg-mint-50" aria-labelledby="availability-summary-title">
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-mint text-navy"><Clock3 className="size-5" aria-hidden="true" /></span>
            <h2 id="availability-summary-title" className="font-extrabold text-text-primary">{t("approved.availabilityTitle")}</h2>
          </div>
          <p className="mt-3 font-bold text-text-primary">
            {availabilityDays > 0 ? t("approved.availabilityConfigured", { count: availabilityDays }) : t("approved.availabilityEmpty")}
          </p>
          <Button href="/tutor/availability" variant="outline" size="sm" className="mt-4 bg-white">{t("approved.manageAvailability")}</Button>
        </Surface>
      </div>

      <div className="reveal-stagger mt-5 grid gap-5 md:grid-cols-2">
        <Surface className="border-sun-100 bg-sun-50" aria-labelledby="earnings-summary-title">
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-sun text-navy"><WalletCards className="size-5" aria-hidden="true" /></span>
            <h2 id="earnings-summary-title" className="font-extrabold text-text-primary">{t("approved.earningsTitle")}</h2>
          </div>
          {latestEarning ? (
            <div className="mt-3">
              <p className="text-2xl font-extrabold text-text-primary">{latestEarningAmount}</p>
              <p className="mt-1 text-sm text-text-secondary">
                {t("approved.latestEarning", {
                  subject: tSubjects(latestEarning.booking.subject.slug),
                  date: new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(latestEarning.booking.startAt),
                })}
              </p>
              <Badge className="mt-3" variant={latestEarning.status === "TRANSFERRED" ? "mint" : "outline"}>
                {tPayouts(`earningStatus.${latestEarning.status}`)}
              </Badge>
            </div>
          ) : <p className="mt-3 text-sm leading-6 text-text-secondary">{t("approved.noEarnings")}</p>}
          <Button href="/tutor/payouts" variant="outline" size="sm" className="mt-4 bg-white">{t("approved.viewPayouts")}</Button>
        </Surface>

        <Surface className="border-lilac-100 bg-lilac-50" aria-labelledby="profile-summary-title">
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-lilac text-white"><UserRound className="size-5" aria-hidden="true" /></span>
            <h2 id="profile-summary-title" className="font-extrabold text-text-primary">{t("approved.profileTitle")}</h2>
          </div>
          <p className="mt-3 text-sm leading-6 text-text-secondary">{t("approved.profileDescription")}</p>
          <Button href="/tutor/profile" variant="outline" size="sm" className="mt-4 bg-white">{t("approved.manageProfile")}</Button>
        </Surface>
      </div>

      {/* REFERRAL1 — invite a colleague; bonus once they're approved and have taught. */}
      <TutorReferralCard
        referrals={(await listReferralsOfTutor(user.id)).map((r) => ({ ...r, invitedAt: r.invitedAt.toISOString() }))}
        bonusCents={TUTOR_REFERRAL_BONUS_CENTS}
        qualifyingSessions={TUTOR_REFERRAL_QUALIFYING_SESSIONS}
      />
    </DashboardShell>
  );
}
