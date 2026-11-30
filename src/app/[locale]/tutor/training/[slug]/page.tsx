import { notFound } from "next/navigation";
import fs from "node:fs";
import path from "node:path";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { auth } from "@/lib/auth";
import { redirect, Link } from "@/i18n/navigation";
import { db } from "@/lib/db";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { TrainingPlayer } from "@/components/training/TrainingPlayer";
import { tutorNavItems } from "@/lib/tutorNav";
import { findTrainingModule } from "@/content/training";
import { loadTrainingProgress } from "@/lib/trainingProgress";

/** The produced capsule video, if it has been rendered: public/training/capsules/<slug>-<locale>.mp4. */
function capsuleVideo(slug: string, locale: string): string | null {
  const file = `${slug}-${locale === "fr" ? "fr" : "en"}.mp4`;
  return fs.existsSync(path.join(process.cwd(), "public", "training", "capsules", file)) ? `/training/capsules/${file}` : null;
}

/** TUTOR-TRAINING2 — one interactive module. */
export default async function TrainingModulePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const content = findTrainingModule(slug);
  if (!content) notFound();
  const session = await auth();
  const user = session?.user;
  if (!user || user.role !== "TUTOR") {
    redirect({ href: "/login", locale });
    return;
  }
  const tutorProfile = await db.tutorProfile.findUnique({ where: { userId: user.id }, select: { id: true, applicationStatus: true, user: { select: { image: true } } } });
  if (!tutorProfile || tutorProfile.applicationStatus === "DRAFT") {
    redirect({ href: "/tutor/training", locale });
    return;
  }
  const reviewMode = tutorProfile.applicationStatus !== "TRAINING_REQUIRED";
  const { states } = await loadTrainingProgress(tutorProfile.id, reviewMode);
  const state = states.find((s) => s.module.slug === slug)?.state;
  if (state === "locked") {
    redirect({ href: "/tutor/training", locale });
    return;
  }
  const [t, tNav] = await Promise.all([getTranslations({ locale, namespace: "tutorTraining" }), getTranslations({ locale, namespace: "dashboard.nav" })]);

  return (
    <DashboardShell navItems={tutorNavItems(tNav, tutorProfile.applicationStatus)} userName={user.name ?? ""} userImage={tutorProfile.user.image}>
      <Link href="/tutor/training" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-text-secondary hover:text-navy">
        <ArrowLeft className="size-4" aria-hidden="true" /> {t("v2.backToModules")}
      </Link>
      <TrainingPlayer module={content} locale={locale} videoSrc={capsuleVideo(slug, locale)} alreadyComplete={state === "complete"} />
    </DashboardShell>
  );
}
