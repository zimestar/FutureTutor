import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, Star, MapPin, Laptop, Languages, GraduationCap } from "lucide-react";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { FavoriteButton } from "@/components/marketing/FavoriteButton";
import { BookingWidget } from "@/components/marketing/BookingWidget";
import { MobileBookBar } from "@/components/app/MobileBookBar";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { getFavoritedTutorIds } from "@/lib/favorites";
import { dbModeToDisplay } from "@/lib/tutorMode";
import { getAvailableSlots } from "@/lib/availability";
import { paymentsUseStripe } from "@/lib/paymentMode";
import { listBookableStudentsForActor } from "@/services/learnerSelection";
import { publicPageMetadata } from "@/lib/publicMetadata";
import { BOOKABLE_TUTOR_WHERE } from "@/lib/tutorBookability";
import { ShareTutorProfile } from "@/components/marketing/ShareTutorProfile";
import { hasPublicRating } from "@/lib/ratings";

type Params = { locale: string; slug: string };

const findApprovedTutor = cache(async (slug: string) => {
  return db.tutorProfile.findFirst({
    where: { slug, ...BOOKABLE_TUTOR_WHERE },
    include: {
      user: { select: { name: true, image: true } },
      subjects: { select: { subject: { select: { id: true, slug: true } } } },
      levels: { select: { academicLevel: { select: { id: true, slug: true } } } },
      languages: { select: { language: true } },
    },
  });
});

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const tutor = await findApprovedTutor(slug);
  if (!tutor) return {};

  const firstName = tutor.user.name?.split(" ")[0] ?? "";
  const title = `${firstName} — ${tutor.headline ?? ""}`;
  const description = (tutor.bio ?? title).replace(/\s+/g, " ").slice(0, 200);
  const base = publicPageMetadata({ locale, path: `/tutors/${slug}`, title, description });
  // TUTOR-SHARE1 — the shared card is this tutor's own image (opengraph-image.tsx /
  // twitter-image.tsx in this folder), never the generic brand picture.
  const tShare = await getTranslations({ locale, namespace: "tutorShare" });
  const shareTitle = tShare("ogTitle", { name: firstName });
  const { images: _ogImages, ...openGraph } = base.openGraph ?? {};
  const { images: _twImages, ...twitter } = (base.twitter ?? {}) as Record<string, unknown>;
  void _ogImages;
  void _twImages;
  return { ...base, openGraph: { ...openGraph, title: shareTitle, description }, twitter: { ...twitter, title: shareTitle, description } };
}

export default async function TutorProfilePage({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params;
  const tutor = await findApprovedTutor(slug);
  if (!tutor) notFound();

  setRequestLocale(locale);
  const tCard = await getTranslations({ locale, namespace: "tutorCard" });
  const tSubjects = await getTranslations({ locale, namespace: "subjects.items" });
  const tLevels = await getTranslations({ locale, namespace: "gradeLevels" });
  const tLanguages = await getTranslations({ locale, namespace: "languages" });
  const tProfile = await getTranslations({ locale, namespace: "tutorProfilePage" });
  const tBooking = await getTranslations({ locale, namespace: "booking" });
  const tShare = await getTranslations({ locale, namespace: "tutorShare" });

  const session = await auth();
  const favoritedIds = await getFavoritedTutorIds(session);
  const firstName = tutor.user.name?.split(" ")[0] ?? "";
  const isOwnProfile = session?.user?.id === tutor.userId;
  const displayMode = dbModeToDisplay(tutor.learningMode ?? "BOTH");

  // Phase H.5 (§30 dashboard/route audit) extended in H.7: role===STUDENT
  // alone was never enough — a STUDENT session with no linked
  // StudentProfile yet (a claimed-but-unapproved restricted login) must not
  // be offered the booking widget. H.7 widens this from "does the actor
  // have their own bookable profile" to "does the actor have ANY
  // financially-bookable learner" — server-authoritative via
  // listBookableStudentsForActor (H.2-backed), covering both a
  // SELF_MANAGED Student's own profile and a Parent's linked children. The
  // underlying Server Actions independently re-verify this on every call
  // (§13/§25) — this is UX only, never the security boundary.
  const bookableStudents =
    session?.user && (session.user.role === "STUDENT" || session.user.role === "PARENT")
      ? await listBookableStudentsForActor(db, session.user.id)
      : [];
  const canBook = bookableStudents.length > 0;
  const { timezone, days } = canBook ? await getAvailableSlots(tutor.id) : { timezone: null, days: [] };
  const serializedDays = days.map((day) => ({
    date: day.date,
    slots: day.slots.map((slot) => ({ startAt: slot.startAt.toISOString(), endAt: slot.endAt.toISOString() })),
  }));

  return (
    <MarketingShell>
      <Section className="bg-off-white pt-4 md:pt-24">
        {(session?.user?.role === "STUDENT" || session?.user?.role === "PARENT") && (
          <Button
            href="/dashboard/find-tutors"
            variant="ghost"
            className="mb-3 min-h-11 px-2 lg:hidden"
            aria-label={tProfile("backToTutorSearch")}
          >
            <ArrowLeft className="size-5" aria-hidden="true" />
            {tProfile("backToTutorSearch")}
          </Button>
        )}
        {/* DESIGN-SYSTEM2 — profile column + fixed-width sticky booking card.
            A fixed aside width (instead of 2fr/1fr) keeps the widget's long
            day row from stealing the profile column's width. */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_27rem]">
          <div className="@container min-w-0">
            <div className="rounded-2xl border border-border bg-surface p-5 shadow-(--shadow-card) sm:p-8">
              <div className="flex flex-row items-center gap-4 sm:items-start sm:gap-5">
                <Avatar name={firstName} src={tutor.user.image ?? undefined} size={96} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h1 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{firstName}</h1>
                    {favoritedIds !== undefined && (
                      <FavoriteButton tutorProfileId={tutor.id} initialFavorited={favoritedIds.has(tutor.id)} />
                    )}
                  </div>
                  {tutor.headline && <p className="mt-2 text-lg font-semibold leading-snug text-text-secondary">{tutor.headline}</p>}
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-text-secondary">
                    {hasPublicRating(tutor) && (
                      <span className="flex items-center gap-1">
                        <Star size={16} className="text-warning" fill="currentColor" strokeWidth={0} />
                        <span className="font-bold text-navy">{tutor.ratingAverage.toFixed(1)}</span>
                        <span>{tCard("reviews", { count: tutor.reviewCount })}</span>
                      </span>
                    )}
                    {(tutor.yearsExperience ?? 0) > 0 && (
                      <span className="font-semibold">{tProfile("yearsExperience", { count: tutor.yearsExperience ?? 0 })}</span>
                    )}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {tutor.subjects.map((s) => (
                      <Badge key={s.subject.slug} variant="neutral">
                        {tSubjects(s.subject.slug)}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {tutor.bio && (
              <section aria-labelledby="tutor-about" className="mt-10">
                <h2 id="tutor-about" className="text-xl font-bold text-navy">
                  {tProfile("aboutTitle", { name: firstName })}
                </h2>
                <p className="mt-3 max-w-3xl whitespace-pre-line text-base leading-7 text-text-secondary">{tutor.bio}</p>
              </section>
            )}

            <section aria-labelledby="tutor-details" className="mt-10">
              <h2 id="tutor-details" className="text-xl font-bold text-navy">
                {tProfile("detailsTitle")}
              </h2>
              <dl className="mt-4 grid grid-cols-1 gap-3 @xl:grid-cols-2">
                <div className="flex min-w-0 items-start gap-3 rounded-xl border border-border bg-surface p-4">
                  <Laptop size={18} className="mt-0.5 shrink-0 text-blue" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-xs font-bold uppercase tracking-wide text-text-muted">{tProfile("detailMode")}</dt>
                    <dd className="mt-1 text-sm font-semibold text-navy">{tCard(`mode.${displayMode}`)}</dd>
                  </div>
                </div>
                {tutor.city && (
                  <div className="flex min-w-0 items-start gap-3 rounded-xl border border-border bg-surface p-4">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-blue" aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="text-xs font-bold uppercase tracking-wide text-text-muted">{tProfile("detailLocation")}</dt>
                      <dd className="mt-1 text-sm font-semibold text-navy">
                        {tutor.city}
                        {tutor.province ? `, ${tutor.province}` : ""}
                      </dd>
                    </div>
                  </div>
                )}
                {tutor.languages.length > 0 && (
                  <div className="flex min-w-0 items-start gap-3 rounded-xl border border-border bg-surface p-4">
                    <Languages size={18} className="mt-0.5 shrink-0 text-blue" aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="text-xs font-bold uppercase tracking-wide text-text-muted">{tProfile("detailLanguages")}</dt>
                      <dd className="mt-1 text-sm font-semibold text-navy">{tutor.languages.map((l) => tLanguages(l.language)).join(", ")}</dd>
                    </div>
                  </div>
                )}
                {tutor.levels.length > 0 && (
                  <div className="flex min-w-0 items-start gap-3 rounded-xl border border-border bg-surface p-4">
                    <GraduationCap size={18} className="mt-0.5 shrink-0 text-blue" aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="text-xs font-bold uppercase tracking-wide text-text-muted">{tProfile("detailLevels")}</dt>
                      <dd className="mt-1 text-sm font-semibold text-navy">{tutor.levels.map((l) => tLevels(l.academicLevel.slug)).join(", ")}</dd>
                    </div>
                  </div>
                )}
              </dl>
            </section>

            {/* TUTOR-SHARE1 — the tutor sees an invitation to share their own profile; visitors can pass it on. */}
            <section aria-labelledby="tutor-share" className="mt-10 rounded-2xl border border-border bg-surface p-5 sm:p-6">
              <h2 id="tutor-share" className="text-lg font-bold text-navy">
                {isOwnProfile ? tShare("ownerTitle") : tShare("visitorTitle", { name: firstName })}
              </h2>
              <p className="mt-1 text-sm leading-6 text-text-secondary">
                {isOwnProfile ? tShare("ownerDescription") : tShare("visitorDescription", { name: firstName })}
              </p>
              <ShareTutorProfile
                className="mt-4"
                locale={locale}
                slug={slug}
                labels={{
                  share: tShare("share"),
                  copy: tShare("copy"),
                  copied: tShare("copied"),
                  message: isOwnProfile ? tShare("ownerMessage") : tShare("visitorMessage", { name: firstName }),
                  facebook: tShare("onFacebook"),
                  whatsapp: tShare("onWhatsapp"),
                  linkedin: tShare("onLinkedin"),
                }}
              />
            </section>
          </div>

          <aside id="book" className="h-fit scroll-mt-20 rounded-2xl border border-border bg-surface p-4 shadow-(--shadow-card) sm:p-6 lg:sticky lg:top-24">
            {/* The bookable path renders its own heading inside BookingWidget so
                it can step aside once the booking is confirmed. */}
            {!(canBook && timezone) && (
              <>
                <h2 className="text-lg font-bold text-navy">{tProfile("bookTitle", { name: firstName })}</h2>
                <p className="mt-1 text-sm leading-6 text-text-secondary">{tProfile("pricingNote")}</p>
              </>
            )}
            {canBook ? (
              timezone ? (
                <BookingWidget
                  tutorProfileId={tutor.id}
                  timezone={timezone}
                  days={serializedDays}
                  subjects={tutor.subjects.map((s) => ({ id: s.subject.id, label: tSubjects(s.subject.slug) }))}
                  levels={tutor.levels.map((l) => ({ id: l.academicLevel.id, label: tLevels(l.academicLevel.slug) }))}
                  useStripe={paymentsUseStripe()}
                  stripePublishableKey={process.env.STRIPE_PUBLISHABLE_KEY ?? null}
                  bookableStudents={bookableStudents.map((s) => ({
                    id: s.id,
                    label: `${s.firstName} ${s.lastName}`,
                    academicLevelId: s.academicLevelId,
                  }))}
                  actorIsParent={session?.user?.role === "PARENT"}
                  tutorLearningMode={tutor.learningMode ?? "BOTH"}
                  tutorName={firstName}
                  heading={tProfile("bookTitle", { name: firstName })}
                  intro={tProfile("pricingNote")}
                />
              ) : (
                <p className="mt-6 text-sm text-slate">{tBooking("noAvailability")}</p>
              )
            ) : session?.user?.role === "PARENT" ? (
              // Phase H.7 — an authenticated Parent with zero currently-
              // bookable children (none yet, or none with active guardian
              // authority) gets a distinct, honest message instead of the
              // generic "sign up" CTA meant for a logged-out visitor.
              <>
                <p className="mt-6 text-sm text-slate">{tProfile("noBookableChildren")}</p>
                <Button href="/dashboard/family" className="mt-3 w-full">
                  {tProfile("manageFamilyCta")}
                </Button>
              </>
            ) : (
              <>
                <Button href="/signup" className="mt-6 w-full">
                  {tProfile("requestToBook")}
                </Button>
                <p className="mt-3 text-center text-xs text-slate">{tProfile("bookingNote")}</p>
              </>
            )}
          </aside>
        </div>
        <MobileBookBar targetId="book" title={tProfile("bookTitle", { name: firstName })} subtitle={tProfile("mobileBookSubtitle")} cta={tProfile("mobileBookCta")} />
      </Section>
    </MarketingShell>
  );
}
