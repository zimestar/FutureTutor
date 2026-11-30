import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, CheckCircle2, Clock3, Lock, PlayCircle } from "lucide-react";
import { auth } from "@/lib/auth";
import { redirect, Link } from "@/i18n/navigation";
import { db } from "@/lib/db";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { tutorNavItems } from "@/lib/tutorNav";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { pick } from "@/content/training";
import { loadTrainingProgress } from "@/lib/trainingProgress";
import { TrainingIcon, ACCENTS } from "@/components/training/TrainingIcon";
import { cn } from "@/lib/utils";

/** TUTOR-TRAINING2 — the seven interactive modules, unlocked one after the other. */
export default async function TutorTrainingPage({ params }: { params: Promise<{ locale: string }> }) {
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
  const [t, tNav] = await Promise.all([getTranslations({ locale, namespace: "tutorTraining" }), getTranslations({ locale, namespace: "dashboard.nav" })]);
  const status = tutorProfile.applicationStatus;
  const notYet = status === "DRAFT";
  const reviewMode = !["DRAFT", "TRAINING_REQUIRED"].includes(status);
  const { states, completed, total } = await loadTrainingProgress(tutorProfile.id, reviewMode);
  const percent = reviewMode ? 100 : Math.round((completed / total) * 100);
  const totalMinutes = states.reduce((sum, s) => sum + s.module.minutes, 0);
  const current = states.find((s) => s.state === "current");

  return (
    <DashboardShell navItems={tutorNavItems(tNav, status)} userName={user.name ?? ""} userImage={tutorProfile.user.image}>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("v2.description", { count: total, hours: new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", { maximumFractionDigits: 1 }).format(totalMinutes / 60) })}
        status={<Badge variant={percent === 100 ? "mint" : "blue"}>{t("v2.percent", { percent })}</Badge>}
      />

      {notYet && <p className="mt-6 rounded-2xl border border-sun/40 bg-sun-50 p-4 text-sm font-semibold text-navy">{t("v2.notYet")}</p>}

      {!notYet && current && (
        <section className={cn("relative mt-6 overflow-hidden rounded-[28px] bg-gradient-to-br p-6 text-white shadow-(--shadow-pop) sm:p-8", ACCENTS[current.module.accent].grad)}>
          <span aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 size-52 rounded-full bg-white/10 blur-2xl" />
          <p className="relative text-xs font-extrabold uppercase tracking-[0.16em] text-white/80">{t("v2.continueLabel")}</p>
          <h2 className="relative mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">{current.module.number}. {pick(current.module.title, locale)}</h2>
          <p className="relative mt-2 max-w-xl text-[15px] leading-7 text-white/85">{pick(current.module.summary, locale)}</p>
          <div className="relative mt-5 flex flex-wrap items-center gap-4">
            <Link href={`/tutor/training/${current.module.slug}`} className="app-press inline-flex h-12 items-center gap-2 rounded-xl bg-white px-5 text-[15px] font-bold text-navy shadow-sm">
              <PlayCircle className="size-5" aria-hidden="true" /> {completed === 0 ? t("v2.start") : t("v2.continue")}
            </Link>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/85"><Clock3 className="size-4" aria-hidden="true" /> {t("v2.minutes", { minutes: current.module.minutes })}</span>
          </div>
        </section>
      )}

      {!notYet && !current && (
        <section className="mt-6 rounded-[28px] border border-mint/30 bg-gradient-to-br from-mint-50 to-white p-6 sm:p-8">
          <CheckCircle2 className="size-9 text-mint" aria-hidden="true" />
          <h2 className="mt-3 text-2xl font-extrabold text-navy">{t("v2.allDoneTitle")}</h2>
          <p className="mt-2 text-[15px] text-text-secondary">{t("v2.allDoneText")}</p>
          {status === "EXAM_REQUIRED" && <Button href="/tutor/exam" size="lg" className="mt-5">{t("v2.goExam")} <ArrowRight className="size-4" aria-hidden="true" /></Button>}
        </section>
      )}

      <ol className="mt-8 grid gap-3 sm:grid-cols-2">
        {states.map(({ module, state }) => {
          const accent = ACCENTS[module.accent];
          const locked = state === "locked" || notYet;
          const body = (
            <span className={cn("flex h-full items-start gap-4 rounded-3xl border bg-white p-4 transition-shadow sm:p-5", locked ? "border-neutral-200 opacity-60" : "border-neutral-200 hover:shadow-(--shadow-card)", state === "current" && !notYet && `ring-2 ${accent.ring}`)}>
              <span className={cn("flex size-12 shrink-0 items-center justify-center rounded-2xl", state === "complete" ? "bg-mint text-white" : locked ? "bg-neutral-100 text-neutral-400" : `${accent.soft} ${accent.text}`)}>
                {state === "complete" ? <CheckCircle2 className="size-6" aria-hidden="true" /> : locked ? <Lock className="size-5" aria-hidden="true" /> : <TrainingIcon name={module.capsule.scenes[0].icon} className="size-6" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-bold text-text-muted">{t("v2.moduleNumber", { number: module.number })} · {t("v2.minutes", { minutes: module.minutes })}</span>
                <span className="mt-0.5 block font-extrabold leading-snug text-navy">{pick(module.title, locale)}</span>
                <span className="mt-1 line-clamp-2 block text-sm leading-6 text-text-secondary">{pick(module.summary, locale)}</span>
              </span>
            </span>
          );
          return <li key={module.slug}>{locked ? body : <Link href={`/tutor/training/${module.slug}`} className="app-press block h-full">{body}</Link>}</li>;
        })}
      </ol>
    </DashboardShell>
  );
}
