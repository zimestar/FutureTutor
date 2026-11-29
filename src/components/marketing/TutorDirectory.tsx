import { getTranslations } from "next-intl/server";
import { MonitorSmartphone, ShieldCheck, Sparkles, Tag } from "lucide-react";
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
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-blue-50 via-white to-off-white px-4 pb-12 pt-14 md:pb-16 md:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-24 -top-24 size-80 rounded-full bg-blue/15 blur-3xl md:size-[28rem]" />
          <div className="absolute -right-20 top-10 size-72 rounded-full bg-mint/15 blur-3xl md:size-96" />
          <div className="absolute bottom-0 left-1/3 size-64 rounded-full bg-sun/20 blur-3xl" />
          <div className="absolute right-1/4 top-1/3 size-40 rounded-full bg-lilac/15 blur-2xl" />
          <div className="absolute inset-0 bg-[radial-gradient(rgba(13,27,42,0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]" />
        </div>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue/15 bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-blue shadow-sm backdrop-blur">
            <Sparkles className="size-3.5" aria-hidden="true" />
            {t("heroBadge")}
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-navy md:text-6xl md:leading-[1.05]">
            {t.rich("heroHeading", {
              accent: (chunks) => (
                <span className="bg-gradient-to-r from-blue via-[#3b82f6] to-mint bg-clip-text text-transparent">{chunks}</span>
              ),
            })}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-neutral-600">{t("subheading")}</p>
        </div>
        <div className="relative mx-auto mt-9 max-w-6xl">
          <div aria-hidden="true" className="absolute -inset-1.5 -z-10 rounded-[34px] bg-gradient-to-r from-blue/25 via-sky/25 to-mint/25 blur-md" />
          <TutorSearch presentation="hero" resultsPath={authenticated ? "/dashboard/find-tutors" : "/find-tutors"} />
        </div>
        <ul className="mx-auto mt-7 flex max-w-4xl flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-semibold text-navy/80">
          {([
            [ShieldCheck, "trustApproved", "text-mint"],
            [Tag, "trustPrice", "text-blue"],
            [MonitorSmartphone, "trustModes", "text-coral"],
          ] as const).map(([Icon, key, color]) => (
            <li key={key} className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 shadow-sm ring-1 ring-neutral-200/70 backdrop-blur">
              <Icon className={`size-4 ${color}`} aria-hidden="true" />
              {t(key)}
            </li>
          ))}
        </ul>
      </section>
      <Section className="bg-off-white">
        <div className="mb-6 flex flex-wrap items-center gap-3">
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
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((tutor) => <TutorCard key={tutor.id} tutor={tutor} />)}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-neutral-300 bg-white p-10 text-center text-slate">
            <Badge variant="outline" className="mb-3">{t("newMarketplaceBadge")}</Badge>
            <p>{hasFilters ? t("emptyFiltered") : t("emptyNoTutorsYet")}</p>
          </div>
        )}
      </Section>
    </>
  );
}
