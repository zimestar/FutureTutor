import { getTranslations } from "next-intl/server";
import { HeartHandshake, MonitorSmartphone, ShieldCheck, Sparkles, Tag } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { TutorSearch } from "@/components/marketing/TutorSearch";
import { TutorCard } from "@/components/marketing/TutorCard";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { subjects } from "@/content/subjects";
import { getFavoritedTutorIds } from "@/lib/favorites";
import { tutorProfileToCardData } from "@/lib/tutorCard";
import { displayModeToDb } from "@/lib/tutorMode";
import { calculateCustomerPrice, PricingRuleNotFoundError, tierPremiumCents } from "@/services/customerPricing";
import type { GradeLevelKey, LearningMode } from "@/types/tutor";
import { BOOKABLE_TUTOR_WHERE } from "@/lib/tutorBookability";

const gradeLevelKeys: GradeLevelKey[] = ["elementary", "middleSchool", "highSchool", "cegepCollege", "university", "adultLearner"];

function representativePreviewStartAt(): Date {
  return new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
}

export interface TutorDirectorySearchParams {
  subject?: string;
  level?: string;
  mode?: string;
}

export async function TutorDirectory({ locale, searchParams, authenticated = false }: {
  locale: string;
  searchParams: TutorDirectorySearchParams;
  authenticated?: boolean;
}) {
  const { subject, level, mode } = searchParams;
  const t = await getTranslations({ locale, namespace: "findTutorsPage" });
  const tSubjects = await getTranslations({ locale, namespace: "subjects.items" });
  const tLevels = await getTranslations({ locale, namespace: "gradeLevels" });
  const tSearch = await getTranslations({ locale, namespace: "search" });
  const levelKey = gradeLevelKeys.includes(level as GradeLevelKey) ? (level as GradeLevelKey) : undefined;
  const modeKey = mode === "online" || mode === "in-person" ? (mode as LearningMode) : undefined;
  const matchedSubjectSlugs = subject
    ? subjects.filter((item) => tSubjects(item.slug).toLowerCase().includes(subject.toLowerCase())).map((item) => item.slug)
    : undefined;

  const session = await auth();
  const [tutorProfiles, favoritedIds] = await Promise.all([
    db.tutorProfile.findMany({
      where: {
        ...BOOKABLE_TUTOR_WHERE,
        ...(matchedSubjectSlugs ? { subjects: { some: { subject: { slug: { in: matchedSubjectSlugs } } } } } : {}),
        ...(levelKey ? { levels: { some: { academicLevel: { slug: levelKey } } } } : {}),
        ...(modeKey ? { OR: [{ learningMode: displayModeToDb(modeKey) }, { learningMode: "BOTH" }] } : {}),
      },
      include: {
        user: { select: { name: true, image: true } },
        subjects: { select: { subject: { select: { slug: true } } } },
      },
      orderBy: { createdAt: "desc" },
    }),
    getFavoritedTutorIds(session),
  ]);

  let previewPriceCents: number | null = null;
  if (matchedSubjectSlugs?.length === 1) {
    const matchedSubject = await db.subject.findUnique({ where: { slug: matchedSubjectSlugs[0] } });
    const matchedLevel = levelKey ? await db.academicLevel.findUnique({ where: { slug: levelKey } }) : null;
    if (matchedSubject) {
      try {
        const preview = await calculateCustomerPrice({
          subjectId: matchedSubject.id,
          academicLevelId: matchedLevel?.id ?? null,
          tutoringMode: modeKey ? displayModeToDb(modeKey) : "ONLINE",
          durationMinutes: 60,
          requestedStartAt: representativePreviewStartAt(),
        });
        previewPriceCents = preview.totalCents;
      } catch (error) {
        if (!(error instanceof PricingRuleNotFoundError)) throw error;
      }
    }
  }

  // TIER-PREMIUM — each card's "from" price includes that tutor's tier supplement.
  const pricingSettings = previewPriceCents != null ? await db.marketplacePricingSettings.findFirst() : null;
  const results = tutorProfiles.map((tutor) =>
    tutorProfileToCardData(
      tutor,
      tSubjects,
      favoritedIds,
      previewPriceCents != null && pricingSettings ? previewPriceCents + tierPremiumCents(pricingSettings, tutor.payoutTier, 60) : previewPriceCents
    )
  );
  const hasFilters = Boolean(subject || level || mode);

  return (
    <>
      {/* FIND-HERO2 — light, warm hero (was a flat navy band). Same block for
          the public page and the signed-in dashboard directory. */}
      <section className="relative isolate overflow-clip bg-gradient-to-b from-blue-50 via-white to-off-white px-4 pb-6 pt-6 md:pb-16 md:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-24 -top-24 size-80 rounded-full bg-blue/15 blur-3xl md:size-[28rem]" />
          <div className="absolute -right-20 top-10 size-72 rounded-full bg-mint/15 blur-3xl md:size-96" />
          <div className="absolute bottom-0 left-1/3 size-64 rounded-full bg-sun/20 blur-3xl" />
          <div className="absolute right-1/4 top-1/3 size-40 rounded-full bg-lilac/15 blur-2xl" />
          <div className="absolute inset-0 bg-[radial-gradient(rgba(13,27,42,0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]" />
        </div>
        <div className="mx-auto max-w-3xl text-center">
          <span className="hidden items-center gap-2 rounded-full border border-blue/15 bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-blue shadow-sm backdrop-blur sm:inline-flex">
            <Sparkles className="size-3.5" aria-hidden="true" />
            {t("heroBadge")}
          </span>
          <h1 className="text-[1.85rem] font-extrabold leading-tight tracking-tight text-navy sm:mt-5 sm:text-4xl md:text-6xl md:leading-[1.05]">
            {t.rich("heroHeading", {
              accent: (chunks) => (
                <span className="bg-gradient-to-r from-blue via-[#3b82f6] to-mint bg-clip-text text-transparent">{chunks}</span>
              ),
            })}
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-[15px] leading-6 text-neutral-600 sm:mt-5 sm:text-lg">{t("subheading")}</p>
        </div>
        <div className="relative mx-auto mt-5 max-w-6xl sm:mt-9">
          <div aria-hidden="true" className="absolute -inset-1.5 -z-10 rounded-[34px] bg-gradient-to-r from-blue/25 via-sky/25 to-mint/25 blur-md" />
          <TutorSearch presentation="hero" resultsPath={authenticated ? "/dashboard/find-tutors" : "/find-tutors"} />
        </div>
        <ul className="app-scroll-row -mx-4 mt-4 flex max-w-4xl items-center gap-2 overflow-x-auto px-4 text-[13px] font-semibold text-navy/80 sm:mx-auto sm:mt-7 sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-3 sm:overflow-visible sm:px-0 sm:text-sm">
          {([
            [ShieldCheck, "trustApproved", "text-mint"],
            [Tag, "trustPrice", "text-blue"],
            [MonitorSmartphone, "trustModes", "text-coral"],
          ] as const).map(([Icon, key, color]) => (
            <li key={key} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 shadow-sm ring-1 ring-neutral-200/70 backdrop-blur">
              <Icon className={`size-4 ${color}`} aria-hidden="true" />
              {t(key)}
            </li>
          ))}
        </ul>
      </section>
      <Section className="bg-off-white pt-4 md:pt-24">
        <div className="mb-3 flex flex-wrap items-center gap-3 md:mb-6">
          {hasFilters && (
            <p className="text-sm text-slate">
              {t("resultCount", { count: results.length })}
              {subject ? ` — "${subject}"` : ""}
              {levelKey ? ` · ${tLevels(levelKey)}` : ""}
              {mode ? ` · ${mode === "online" ? tSearch("online") : tSearch("inPerson")}` : ""}
            </p>
          )}
        </div>
        {results.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {results.map((tutor) => <TutorCard key={tutor.id} tutor={tutor} />)}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-neutral-300 bg-white p-10 text-center text-slate">
            <Badge variant="outline" className="mb-3">{t("newMarketplaceBadge")}</Badge>
            <p>{hasFilters ? t("emptyFiltered") : t("emptyNoTutorsYet")}</p>
          </div>
        )}
        {/* MATCHING-LEADS1 — nobody fits? The matching team finds a tutor by hand. */}
        <div className="relative mt-6 overflow-clip rounded-3xl bg-gradient-to-br from-blue via-[#1d4ed8] to-navy p-5 text-white shadow-(--shadow-pop) md:mt-10 md:p-8">
          <div aria-hidden="true" className="absolute -right-16 -top-16 size-56 rounded-full bg-mint/30 blur-3xl" />
          <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25">
                <HeartHandshake className="size-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xl font-extrabold tracking-tight">{results.length === 0 ? t("helpTitleEmpty") : t("helpTitle")}</p>
                <p className="mt-1 max-w-xl text-white/80">{t("helpText")}</p>
              </div>
            </div>
            <Link
              href={{ pathname: "/find-tutors/request", query: { ...(subject ? { subject } : {}), ...(levelKey ? { level: levelKey } : {}), ...(modeKey ? { mode: modeKey } : {}) } }}
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-xl bg-white px-6 text-[15px] font-bold text-navy shadow-sm transition-colors hover:bg-blue-50"
            >
              {t("helpCta")}
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
