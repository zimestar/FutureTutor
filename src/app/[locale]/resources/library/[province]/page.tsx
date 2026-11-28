import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, Atom, BookOpen, Dna, ExternalLink, FlaskConical, Globe, Languages, Orbit, Sigma } from "lucide-react";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { SectionIntro } from "@/components/marketing/SectionIntro";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Navigation";
import { Link } from "@/i18n/navigation";
import { countSheets, getLibraryProvince, libraryProvinces, pick, type LibraryCourse, type LibrarySubject } from "@/content/library";
import { publicPageMetadata } from "@/lib/publicMetadata";

type Params = { locale: string; province: string };

export function generateStaticParams() {
  return libraryProvinces.filter((p) => p.available).map((p) => ({ province: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, province: slug } = await params;
  const province = getLibraryProvince(slug);
  if (!province) return {};
  const t = await getTranslations({ locale, namespace: "library" });
  return publicPageMetadata({ locale, path: `/resources/library/${slug}`, title: `${pick(province.name, locale)} — ${t("metaTitle")}`, description: t("metaDescription") });
}

/** LIBRARY-3 — one colour and icon per subject, so a grade's courses read at a glance. */
const subjectStyle: Record<LibrarySubject, { card: string; chip: string; icon: ReactNode }> = {
  math: { card: "border-blue-100 bg-blue-50", chip: "bg-blue text-white", icon: <Sigma className="size-5" aria-hidden="true" /> },
  science: { card: "border-mint-100 bg-mint-50", chip: "bg-mint text-navy", icon: <FlaskConical className="size-5" aria-hidden="true" /> },
  biology: { card: "border-mint-100 bg-mint-50", chip: "bg-mint text-navy", icon: <Dna className="size-5" aria-hidden="true" /> },
  chemistry: { card: "border-blue-100 bg-sky-50", chip: "bg-sky text-navy", icon: <Atom className="size-5" aria-hidden="true" /> },
  physics: { card: "border-blue-100 bg-sky-50", chip: "bg-sky text-navy", icon: <Orbit className="size-5" aria-hidden="true" /> },
  english: { card: "border-coral-100 bg-coral-50", chip: "bg-coral text-navy", icon: <BookOpen className="size-5" aria-hidden="true" /> },
  french: { card: "border-lilac-100 bg-lilac-50", chip: "bg-lilac text-white", icon: <Languages className="size-5" aria-hidden="true" /> },
  social: { card: "border-sun-100 bg-sun-50", chip: "bg-sun text-navy", icon: <Globe className="size-5" aria-hidden="true" /> },
};

function gradeLabel(grade: number, locale: string) {
  if (locale === "fr") return grade === 1 ? "1re année" : `${grade}e année`;
  return `Grade ${grade}`;
}

export default async function LibraryProvincePage({ params }: { params: Promise<Params> }) {
  const { locale, province: slug } = await params;
  const province = getLibraryProvince(slug);
  if (!province) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "library" });

  const grades = new Map<number, LibraryCourse[]>();
  for (const course of province.courses) grades.set(course.grade, [...(grades.get(course.grade) ?? []), course]);
  const gradeList = [...grades.keys()].sort((a, b) => a - b);
  const stages = [
    { label: t("province.elementary"), grades: gradeList.filter((g) => g <= 6) },
    { label: t("province.junior"), grades: gradeList.filter((g) => g >= 7 && g <= 9) },
    { label: t("province.senior"), grades: gradeList.filter((g) => g >= 10) },
  ].filter((s) => s.grades.length > 0);
  const totalSheets = province.courses.reduce((n, c) => n + countSheets(c), 0);

  return (
    <MarketingShell>
      <Section className="border-b border-border bg-white py-3.5 md:py-3.5">
        <Breadcrumbs items={[{ label: t("breadcrumbResources"), href: "/resources" }, { label: t("breadcrumbLibrary"), href: "/resources/library" }, { label: pick(province.name, locale) }]} />
      </Section>
      <section className="relative overflow-hidden bg-blue py-14 text-white md:py-20">
        <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 size-72 rounded-full bg-sun" />
        <div className="relative mx-auto w-full max-w-(--container-page) px-5 md:px-10">
          <p className="motion-intro text-sm font-bold uppercase tracking-[0.18em] text-sun-ink">{t("breadcrumbLibrary")}</p>
          <h1 className="motion-intro mt-3 text-4xl font-extrabold tracking-[-0.025em] [--motion-delay:80ms] md:text-6xl">{pick(province.name, locale)}</h1>
          <p className="motion-intro mt-4 font-semibold text-white/90 [--motion-delay:120ms]">{t("province.summary", { courses: province.courses.length, sheets: totalSheets })}</p>
          {province.officialHomeUrl && (
            <a href={province.officialHomeUrl} target="_blank" rel="noopener noreferrer" className="motion-intro mt-4 inline-flex items-center gap-2 font-semibold text-white/90 underline-offset-4 [--motion-delay:160ms] hover:underline">
              {t("province.official")} <ExternalLink className="size-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </section>

      <nav aria-label={t("province.gradeNav")} className="sticky top-0 z-20 border-b border-border bg-white/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-(--container-page) gap-4 overflow-x-auto px-5 py-3 md:px-10">
          {stages.map((stage) => (
            <div key={stage.label} className="flex shrink-0 items-center gap-1.5">
              <span className="mr-1 text-xs font-bold uppercase tracking-[0.1em] text-navy/50">{stage.label}</span>
              {stage.grades.map((g) => (
                <a key={g} href={`#grade-${g}`} className="flex h-9 min-w-9 items-center justify-center rounded-full border border-border px-2.5 text-sm font-bold text-navy hover:border-blue hover:bg-blue-50">
                  {g}
                </a>
              ))}
            </div>
          ))}
        </div>
      </nav>

      <Section className="bg-white">
        <SectionIntro eyebrow={t("province.eyebrow")} title={t("province.title")} align="left" />
        <div className="mt-10 flex flex-col gap-12">
          {gradeList.map((grade) => (
            <section key={grade} id={`grade-${grade}`} aria-labelledby={`grade-${grade}-title`} className="scroll-mt-20">
              <h2 id={`grade-${grade}-title`} className="text-2xl font-extrabold text-navy md:text-[2rem]">{gradeLabel(grade, locale)}</h2>
              <ul className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {(grades.get(grade) ?? []).map((course) => {
                  const style = subjectStyle[course.subject];
                  const chapterCount = course.strands.reduce((n, s) => n + s.chapters.length, 0);
                  return (
                    <li key={course.slug}>
                      <Link href={`/resources/library/${province.slug}/${course.slug}`} className={`motion-lift flex h-full flex-col rounded-3xl border p-5 hover:shadow-(--shadow-card-hover) ${style.card}`}>
                        <span className="flex items-center gap-3">
                          <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${style.chip}`}>{style.icon}</span>
                          <span className="text-sm font-bold text-navy/70">{t(`subjects.${course.subject}`)}</span>
                        </span>
                        <span className="mt-3 text-lg font-extrabold leading-snug text-navy">{pick(course.title, locale)}</span>
                        <span className="mt-3 flex flex-wrap gap-2">
                          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-navy">{t("province.chapters", { count: chapterCount })}</span>
                          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-emerald-700">{t("province.sheets", { count: countSheets(course) })}</span>
                        </span>
                        <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-bold text-blue">
                          {t("course.open")} <ArrowRight className="size-4" aria-hidden="true" />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </Section>
    </MarketingShell>
  );
}
