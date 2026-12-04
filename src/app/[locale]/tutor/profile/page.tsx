import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/lib/auth";
import { redirect } from "@/i18n/navigation";
import { db } from "@/lib/db";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { TutorProfileForm } from "@/components/dashboard/TutorProfileForm";
import { TutorEducationForm } from "@/components/dashboard/TutorEducationForm";
import { tutorNavItems } from "@/lib/tutorNav";
import { Badge } from "@/components/ui/Badge";
import { PageHeader } from "@/components/ui/PageHeader";
import { Surface } from "@/components/ui/Surface";
import { TutorProfileImageForm } from "@/components/dashboard/TutorProfileImageForm";
import { TutorDocumentsSection } from "@/components/dashboard/TutorDocumentsSection";
import { TutorApplicationSubmitPanel } from "@/components/dashboard/TutorApplicationSubmitPanel";
import { Link } from "@/i18n/navigation";

type WizardStep = "about" | "teaching" | "submit";
const WIZARD_STEPS: WizardStep[] = ["about", "teaching", "submit"];

export default async function TutorProfilePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ step?: string }>;
}) {
  const { locale } = await params;
  const { step: requestedStep } = await searchParams;
  setRequestLocale(locale);

  const session = await auth();
  const user = session?.user;
  if (!user || user.role !== "TUTOR") {
    redirect({ href: "/login", locale });
    return;
  }

  const t = await getTranslations({ locale, namespace: "tutorProfileForm" });
  const tNav = await getTranslations({ locale, namespace: "dashboard.nav" });
  const tDocuments = await getTranslations({ locale, namespace: "tutorDocuments" });

  const tutorProfile = await db.tutorProfile.findUnique({
    where: { userId: user.id },
    include: {
      user: { select: { name: true, image: true } },
      subjects: { select: { subject: { select: { slug: true } } } },
      levels: { select: { academicLevel: { select: { slug: true } } } },
      languages: { select: { language: true } },
      education: true,
      certifications: true,
    },
  });

  if (!tutorProfile) {
    redirect({ href: "/tutor/dashboard", locale });
    return;
  }

  const documents = await db.tutorDocument.findMany({
    where: { tutorProfileId: tutorProfile.id },
    orderBy: { uploadedAt: "desc" },
    select: { id: true, type: true, status: true, originalFileName: true, rejectionReason: true },
  });

  const isDraft = tutorProfile.applicationStatus === "DRAFT";
  // ONBOARD1 — a new application is three short steps, each saved on its own.
  const aboutComplete = Boolean(
    tutorProfile.headline &&
      tutorProfile.bio &&
      tutorProfile.yearsExperience !== null &&
      tutorProfile.city &&
      tutorProfile.province &&
      tutorProfile.dateOfBirth,
  );
  const teachingComplete = Boolean(
    tutorProfile.subjects.length > 0 &&
      tutorProfile.levels.length > 0 &&
      tutorProfile.languages.length > 0 &&
      tutorProfile.learningMode,
  );
  const step: WizardStep = WIZARD_STEPS.includes(requestedStep as WizardStep)
    ? (requestedStep as WizardStep)
    : !aboutComplete
      ? "about"
      : !teachingComplete
        ? "teaching"
        : "submit";
  const stepDone: Record<WizardStep, boolean> = { about: aboutComplete, teaching: teachingComplete, submit: false };

  const formValues = {
    headline: tutorProfile.headline ?? "",
    bio: tutorProfile.bio ?? "",
    subjectSlugs: tutorProfile.subjects.map((s) => s.subject.slug),
    levelSlugs: tutorProfile.levels.map((l) => l.academicLevel.slug),
    languages: tutorProfile.languages.map((l) => l.language),
    yearsExperience: tutorProfile.yearsExperience ?? ("" as const),
    city: tutorProfile.city ?? "",
    province: tutorProfile.province ?? "",
    dateOfBirth: tutorProfile.dateOfBirth ? tutorProfile.dateOfBirth.toISOString().slice(0, 10) : "",
    learningMode: tutorProfile.learningMode ?? ("" as const),
  };

  const photoSection = (
    <Surface className="mt-6 max-w-4xl" padding="lg" aria-labelledby="profile-photo-title">
      <h2 id="profile-photo-title" className="text-lg font-extrabold text-text-primary">{t("photo.title")}</h2>
      <p className="mt-1 text-sm leading-6 text-text-secondary">{t("photo.description")}</p>
      <TutorProfileImageForm name={tutorProfile.user.name ?? user.name ?? "Tutor"} image={tutorProfile.user.image} />
    </Surface>
  );

  const educationSection = (
    <Surface className="mt-6 max-w-4xl" padding="lg" aria-labelledby="profile-qualifications-title">
      <h2 id="profile-qualifications-title" className="text-lg font-extrabold text-text-primary">{t("sections.qualifications.title")}</h2>
      <p className="mt-1 text-sm leading-6 text-text-secondary">{t("sections.qualifications.description")}</p>
      <div className="mt-6">
        <TutorEducationForm
          initialEducation={tutorProfile.education.map((e) => ({
            institution: e.institution,
            degree: e.degree ?? "",
            fieldOfStudy: e.fieldOfStudy ?? "",
            startYear: e.startYear?.toString() ?? "",
            endYear: e.endYear?.toString() ?? "",
          }))}
          initialCertifications={tutorProfile.certifications.map((c) => ({
            name: c.name,
            issuer: c.issuer ?? "",
            issueYear: c.issueYear?.toString() ?? "",
            credentialUrl: c.credentialUrl ?? "",
          }))}
        />
      </div>
    </Surface>
  );

  if (isDraft) {
    const index = WIZARD_STEPS.indexOf(step);
    return (
      <DashboardShell navItems={tutorNavItems(tNav, tutorProfile.applicationStatus)} userName={user.name ?? ""} userImage={tutorProfile.user.image}>
        <PageHeader eyebrow={t("wizard.eyebrow")} title={t("wizard.title")} description={t("wizard.subtitle")} />

        <nav aria-label={t("wizard.progressLabel")} className="mt-8 max-w-4xl">
          <p className="text-sm font-semibold text-text-secondary">{t("wizard.progress", { current: index + 1, total: WIZARD_STEPS.length })}</p>
          <ol className="mt-3 grid grid-cols-3 gap-2">
            {WIZARD_STEPS.map((s, i) => {
              const active = s === step;
              const done = stepDone[s];
              return (
                <li key={s}>
                  <Link
                    href={`/tutor/profile?step=${s}`}
                    aria-current={active ? "step" : undefined}
                    className={`flex h-full flex-col gap-1 rounded-lg border-2 px-3 py-3 text-sm transition-colors ${
                      active ? "border-blue bg-blue/5 text-blue" : done ? "border-success/40 bg-success-light text-text-primary" : "border-border bg-white text-text-secondary hover:border-blue/40"
                    }`}
                  >
                    <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide">
                      <span className={`inline-flex size-6 items-center justify-center rounded-full text-xs font-extrabold ${active ? "bg-blue text-white" : done ? "bg-success text-white" : "bg-neutral-200 text-navy"}`}>
                        {done && !active ? "✓" : i + 1}
                      </span>
                      <span className="hidden sm:inline">{t("wizard.stepLabel", { n: i + 1 })}</span>
                    </span>
                    <span className="font-extrabold">{t(`wizard.steps.${s}.title`)}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>

        {step === "about" && (
          <>
            <Surface className="mt-6 max-w-4xl" padding="lg" aria-labelledby="profile-identity-title">
              <h2 id="profile-identity-title" className="text-lg font-extrabold text-text-primary">{t("wizard.steps.about.title")}</h2>
              <p className="mt-1 text-sm leading-6 text-text-secondary">{t("wizard.steps.about.description")}</p>
              <div className="mt-6">
                <TutorProfileForm part="about" applicationStatus={tutorProfile.applicationStatus} values={formValues} />
              </div>
            </Surface>
            {photoSection}
          </>
        )}

        {step === "teaching" && (
          <>
            <Surface className="mt-6 max-w-4xl" padding="lg" aria-labelledby="profile-teaching-title">
              <h2 id="profile-teaching-title" className="text-lg font-extrabold text-text-primary">{t("wizard.steps.teaching.title")}</h2>
              <p className="mt-1 text-sm leading-6 text-text-secondary">{t("wizard.steps.teaching.description")}</p>
              <div className="mt-6">
                <TutorProfileForm part="teaching" applicationStatus={tutorProfile.applicationStatus} values={formValues} />
              </div>
            </Surface>
            {educationSection}
            <p className="mt-4 max-w-4xl">
              <Link href="/tutor/profile?step=about" className="text-sm font-semibold text-blue hover:text-blue-hover">← {t("wizard.back")}</Link>
            </p>
          </>
        )}

        {step === "submit" && (
          <Surface className="mt-6 max-w-4xl border-2 border-blue/30" padding="lg" aria-labelledby="profile-submit-title">
            <h2 id="profile-submit-title" className="text-lg font-extrabold text-text-primary">{t("wizard.steps.submit.title")}</h2>
            <p className="mt-1 text-sm leading-6 text-text-secondary">{t("wizard.steps.submit.description")}</p>
            <div className="mt-6">
              <TutorApplicationSubmitPanel aboutComplete={aboutComplete} teachingComplete={teachingComplete} />
            </div>
          </Surface>
        )}
      </DashboardShell>
    );
  }

  return (
    <DashboardShell navItems={tutorNavItems(tNav, tutorProfile.applicationStatus)} userName={user.name ?? ""} userImage={tutorProfile.user.image}>
      <PageHeader
        eyebrow={t("sections.publicProfile.eyebrow")}
        title={t("title")}
        description={t("subtitle")}
        status={(tutorProfile.applicationStatus === "DRAFT" || tutorProfile.applicationStatus === "APPROVED")
          ? <Badge variant={tutorProfile.applicationStatus === "APPROVED" ? "mint" : "outline"}>{t("editableStatus")}</Badge>
          : undefined}
      />

      {photoSection}

      <Surface className="mt-6 max-w-4xl" padding="lg" aria-labelledby="profile-identity-title">
        <h2 id="profile-identity-title" className="text-lg font-extrabold text-text-primary">{t("sections.identity.title")}</h2>
        <p className="mt-1 text-sm leading-6 text-text-secondary">{t("sections.identity.description")}</p>
        <div className="mt-6">
        <TutorProfileForm part="all" applicationStatus={tutorProfile.applicationStatus} values={formValues} />
        </div>
      </Surface>

      {educationSection}

      <section className="mt-6 max-w-4xl" aria-labelledby="profile-documents-title">
        <h2 id="profile-documents-title" className="text-lg font-extrabold text-text-primary">{t("sections.documents.title")}</h2>
        <p className="mt-1 text-sm leading-6 text-text-secondary">{t("sections.documents.description")}</p>
        <TutorDocumentsSection documents={documents} t={tDocuments} workAuthorizationStatus={tutorProfile.workAuthorizationStatus} />
      </section>

      <Surface className="mt-6 max-w-4xl bg-surface-subtle" aria-labelledby="public-profile-title">
        <h2 id="public-profile-title" className="text-lg font-extrabold text-text-primary">{t("sections.publicProfile.title")}</h2>
        <p className="mt-2 text-sm leading-6 text-text-secondary">{t("sections.publicProfile.description")}</p>
      </Surface>
    </DashboardShell>
  );
}
