import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  BadgeDollarSign,
  BookOpenCheck,
  CalendarClock,
  Check,
  ChevronDown,
  Laptop,
  MapPin,
  MoveRight,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import { SiteBanner } from "@/components/marketing/SiteBanner";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { TrackedCtaButton } from "@/components/marketing/TrackedCtaButton";
import { TrackPageView } from "@/components/marketing/TrackPageView";
import { TutorEarningsSimulator } from "@/components/marketing/TutorEarningsSimulator";
import { PromoVideoSection } from "@/components/marketing/PromoVideoSection";
import { DotCluster, DotGrid, HalfCircles, Ring, Sparkle, Squiggle } from "@/components/marketing/Decor";
import { publicPageMetadata } from "@/lib/publicMetadata";
import { loadTutorPayoutGrid, TIER_ORDER } from "@/lib/tutorEarnings";
import type { Locale } from "@/lib/analytics";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "publicExperience.forTutors" });
  return publicPageMetadata({ locale, path: "/become-a-tutor", title: t("metaTitle"), description: t("metaDescription") });
}

const delay = (ms: number) => ({ "--motion-delay": `${ms}ms` }) as CSSProperties;

/** Same rotating tones as the home page (HomeSections chipTones / stepCards). */
const CHIP_TONES = ["bg-blue text-white", "bg-coral text-navy", "bg-mint text-navy", "bg-sun text-navy", "bg-lilac text-white", "bg-sky text-navy"];
const STEP_CARDS = ["border-blue-100 bg-blue-50", "border-sun-100 bg-sun-50", "border-mint-100 bg-mint-50", "border-coral-100 bg-coral-50", "border-blue-100 bg-blue-50"];
const TIER_BORDERS = ["border-blue", "border-mint", "border-coral", "border-sun"];

const BENEFITS = [
  { icon: Wallet, key: "pay" },
  { icon: CalendarClock, key: "schedule" },
  { icon: Users, key: "families" },
  { icon: Laptop, key: "tools" },
  { icon: BookOpenCheck, key: "training" },
  { icon: Sparkles, key: "growth" },
] as const;

const STEPS = ["profile", "documents", "training", "exam", "start"] as const;

const FAQ_KEYS = ["earn", "paid", "experience", "duration", "mode", "hours"] as const;

/** TUTOR-LANDING2 — the tutor landing page, built like the home page but for future tutors. */
export default async function BecomeATutorPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ ref?: string | string[] }> }) {
  const { locale } = await params;
  // REFERRAL1 — a colleague's invitation: carried to the signup form.
  const { ref } = await searchParams;
  const signupHref = typeof ref === "string" && /^[A-Za-z0-9_-]{16,40}$/.test(ref) ? `/signup?role=tutor&ref=${ref}` : "/signup?role=tutor";
  setRequestLocale(locale);
  const [t, grid] = await Promise.all([getTranslations({ locale, namespace: "tutorLanding" }), loadTutorPayoutGrid()]);
  const money = new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });
  const range = grid ? t("hero.range", { min: money.format(grid.minCents / 100), max: money.format(grid.maxCents / 100) }) : null;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_KEYS.map((key) => ({ "@type": "Question", name: t(`faq.items.${key}.q`), acceptedAnswer: { "@type": "Answer", text: t(`faq.items.${key}.a`) } })),
  };

  return (
    <MarketingShell banner={<SiteBanner placement="TUTOR_LANDING" locale={locale} />}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <TrackPageView event="futuretutor_page_view" properties={{ locale: locale as Locale, page_type: "become_tutor" }} />

      {/* Hero — same family as the home hero, coral accent for tutors. */}
      <section className="relative overflow-hidden bg-navy text-white">
        <span aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 size-[520px] rounded-full bg-blue/25" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-56 right-[-120px] size-[640px] rounded-full bg-[#1d4ed8]/40" />
        <DotGrid className="left-[46%] top-10 hidden w-24 text-white/20 lg:block" />
        <Container className="relative pb-12 pt-10 sm:pt-14 lg:pb-16 lg:pt-20">
          <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            <div className="relative z-20 min-w-0">
              <p className="motion-intro inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1.5 text-[13px] font-semibold text-white">
                <span className="size-2 rounded-full bg-coral" aria-hidden="true" />
                {t("hero.eyebrow")}
              </p>
              <h1 style={delay(80)} className="motion-intro mt-6 text-[clamp(2.5rem,5vw,3.6rem)] font-extrabold leading-[1.04] tracking-[-0.035em]">
                {t("hero.titleStart")}{" "}
                <span className="relative inline-block text-sun-ink">
                  {t("hero.titleEmphasis")}
                  <Squiggle className="-bottom-3 left-0 h-4 w-full text-sun-ink/80" />
                </span>
              </h1>
              <p style={delay(160)} className="motion-intro mt-7 max-w-xl text-lg leading-8 text-white/80 md:text-xl md:leading-9">{t("hero.description")}</p>
              {range && (
                <p style={delay(200)} className="motion-intro mt-5 inline-flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2.5 text-[15px] font-semibold ring-1 ring-white/15">
                  <BadgeDollarSign className="size-5 text-sun-ink" aria-hidden="true" />
                  {range}
                </p>
              )}
              <div style={delay(260)} className="motion-intro mt-8 flex flex-col gap-3 sm:flex-row">
                <TrackedCtaButton href={signupHref} event="signup_started" properties={{ user_intent: "become_tutor" }} size="lg">
                  {t("hero.primary")}
                </TrackedCtaButton>
                <Button href="#simulateur" variant="ghost-inverse" size="lg">
                  {t("hero.secondary")}
                </Button>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
              <div className="relative">
                <Ring className="-left-6 -top-6 hidden size-28 text-mint sm:block" />
                <DotCluster delay={400} className="-right-3 top-[18%] z-20 hidden w-16 text-coral sm:block" />
                <Sparkle delay={900} className="right-[8%] -top-6 w-10 text-sun-ink" />
                <HalfCircles delay={1200} className="-bottom-5 left-[14%] z-20 w-24 text-lilac" />
                <div style={delay(200)} className="motion-intro relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-(--shadow-pop) ring-4 ring-white/10">
                  <Image src="/images/tutor-online-board.webp" alt={t("hero.imageAlt")} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover object-[58%_center]" />
                </div>
                <div style={delay(600)} className="motion-pop absolute -left-3 bottom-8 z-20 hidden w-64 items-center gap-3 rounded-2xl bg-white p-4 text-navy shadow-(--shadow-pop) sm:flex lg:-left-10">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-mint-50 text-emerald-600">
                    <Wallet className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold">{t("hero.cardPayoutTitle")}</span>
                    <span className="mt-0.5 block text-[13px] text-text-muted">{t("hero.cardPayoutMeta")}</span>
                  </span>
                </div>
                <div style={delay(850)} className="motion-pop absolute -right-2 top-8 z-20 hidden items-center gap-2 rounded-full bg-coral px-4 py-2.5 text-sm font-semibold text-navy shadow-(--shadow-pop) sm:flex lg:-right-6">
                  <Sparkles className="size-4" aria-hidden="true" />
                  {t("hero.cardRequest")}
                </div>
              </div>
            </div>
          </div>

          <ul className="mt-14 grid grid-cols-1 gap-4 border-t border-white/15 pt-7 sm:grid-cols-2 lg:grid-cols-4">
            {(["payout", "schedule", "classroom", "training"] as const).map((key) => (
              <li key={key} className="flex items-center gap-3 text-[15px] font-semibold">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sun text-navy">
                  <Check className="size-4" strokeWidth={3} aria-hidden="true" />
                </span>
                {t(`hero.trust.${key}`)}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ADS3 — the tutors' promotional film. */}
      <PromoVideoSection film="tutors" locale={locale} className="bg-white" />

      {/* Earnings simulator — same family as the home pricing block (sky field, white card, navy panel). */}
      {grid && (
        <Section className="scroll-mt-20 bg-sky-50" id="simulateur" ariaLabelledby="tutor-simulator-title">
          <div className="max-w-2xl">
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-blue">{t("simulator.eyebrow")}</p>
            <h2 id="tutor-simulator-title" className="mt-4 text-[2rem] font-bold leading-[1.1] text-navy md:text-[2.75rem]">{t("simulator.title")}</h2>
            <p className="mt-5 text-lg leading-8 text-text-secondary">{t("simulator.description")}</p>
          </div>
          <div className="mt-12">
            <TutorEarningsSimulator hourlyCents={grid.hourlyCents} levels={grid.levels} />
          </div>
        </Section>
      )}

      {/* Why FutureTutor — the home "parents" feature list: solid chips, no cards. */}
      <Section className="bg-white" ariaLabelledby="tutor-benefits-title">
        <div className="max-w-2xl">
          <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-blue">{t("benefits.eyebrow")}</p>
          <h2 id="tutor-benefits-title" className="mt-4 text-[2rem] font-bold leading-[1.1] text-navy md:text-[2.75rem]">{t("benefits.title")}</h2>
        </div>
        <ul className="reveal-stagger mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, key }, index) => (
            <li key={key} className="flex items-start gap-4">
              <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${CHIP_TONES[index % CHIP_TONES.length]}`}>
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-navy">{t(`benefits.items.${key}.title`)}</h3>
                <p className="mt-1.5 leading-7 text-text-secondary">{t(`benefits.items.${key}.text`)}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* Tiers — the home pricing "factor" cards: white, coloured top border. */}
      {grid && (
        <Section className="bg-sun-50" ariaLabelledby="tutor-tiers-title">
          <div className="max-w-2xl">
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-blue">{t("tiers.eyebrow")}</p>
            <h2 id="tutor-tiers-title" className="mt-4 text-[2rem] font-bold leading-[1.1] text-navy md:text-[2.75rem]">{t("tiers.title")}</h2>
            <p className="mt-5 text-lg leading-8 text-text-secondary">{t("tiers.description")}</p>
          </div>
          <ol className="reveal-stagger mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TIER_ORDER.map((tier, index) => {
              const values = Object.values(grid.hourlyCents[tier]).filter((v): v is number => typeof v === "number");
              return (
                <li key={tier} className={`rounded-3xl border-t-[6px] bg-white p-7 shadow-(--shadow-card) ${TIER_BORDERS[index]}`}>
                  <p className="text-sm font-bold text-blue">{t("tiers.step", { number: index + 1 })}</p>
                  <p className="mt-2 text-xl font-bold text-navy">{t(`tiers.names.${tier}`)}</p>
                  {values.length > 0 && (
                    <p className="mt-3 text-2xl font-bold text-navy">
                      {Math.min(...values) === Math.max(...values)
                        ? money.format(Math.min(...values) / 100)
                        : `${money.format(Math.min(...values) / 100)} – ${money.format(Math.max(...values) / 100)}`}
                      <span className="text-base font-semibold text-text-muted"> / h</span>
                    </p>
                  )}
                  <p className="mt-3 leading-7 text-text-secondary">{t(`tiers.how.${tier}`)}</p>
                </li>
              );
            })}
          </ol>
        </Section>
      )}

      {/* Process — the home "how it works" step cards: soft tint, numbered chip. */}
      <Section className="bg-white" ariaLabelledby="tutor-process-title">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-blue">{t("process.eyebrow")}</p>
            <h2 id="tutor-process-title" className="mt-4 text-[2rem] font-bold leading-[1.1] text-navy md:text-[2.75rem]">{t("process.title")}</h2>
            <p className="mt-5 text-lg leading-8 text-text-secondary">{t("process.description")}</p>
          </div>
          <TrackedCtaButton href={signupHref} event="signup_started" properties={{ user_intent: "become_tutor" }} className="shrink-0">
            {t("process.cta")}
          </TrackedCtaButton>
        </div>
        <ol className="reveal-stagger mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((key, index) => (
            <li key={key} className={`flex flex-col rounded-3xl border p-6 ${STEP_CARDS[index % STEP_CARDS.length]}`}>
              <span className={`flex size-9 items-center justify-center rounded-full text-sm font-bold ${CHIP_TONES[index % CHIP_TONES.length]}`}>{index + 1}</span>
              <h3 className="mt-4 text-lg font-bold text-navy">{t(`process.items.${key}.title`)}</h3>
              <p className="mt-2 leading-7 text-text-secondary">{t(`process.items.${key}.text`)}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Who we're looking for */}
      <Section className="bg-gradient-to-b from-white to-blue-50">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-blue">{t("profile.eyebrow")}</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy md:text-4xl">{t("profile.title")}</h2>
            <p className="mt-4 text-lg text-neutral-600">{t("profile.description")}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-neutral-200/70">
              <MapPin className="size-5 shrink-0 text-blue" aria-hidden="true" />
              <p className="flex-1 text-sm text-navy">{t("profile.local")}</p>
              <Button href="/tutoring/edmonton" variant="outline" size="sm">
                {t("profile.localCta")}
              </Button>
            </div>
          </div>
          <ul className="grid gap-3">
            {(["knowledge", "studies", "language", "equipment", "care"] as const).map((key) => (
              <li key={key} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-neutral-200/70">
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-mint-50 text-[#047857]">
                  <Check className="size-4" strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="text-[15px] text-navy">{t(`profile.items.${key}`)}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="bg-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-navy md:text-4xl">{t("faq.title")}</h2>
          <div className="mt-10 divide-y divide-neutral-200 rounded-3xl border border-neutral-200">
            {FAQ_KEYS.map((key) => (
              <details key={key} className="group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-bold text-navy">
                  {t(`faq.items.${key}.q`)}
                  <ChevronDown className="size-5 shrink-0 text-slate transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-3 leading-7 text-text-secondary">{t(`faq.items.${key}.a`)}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      {/* Final call to action */}
      <Section className="bg-navy text-white">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-3xl font-extrabold md:text-5xl">{t("cta.title")}</h2>
          <p className="mt-5 text-lg leading-8 text-white/75">{t("cta.description")}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <TrackedCtaButton href={signupHref} event="signup_started" properties={{ user_intent: "become_tutor" }} size="lg">
              {t("cta.primary")}
            </TrackedCtaButton>
            <Button href="/tutor-resources" variant="ghost-inverse" size="lg">
              {t("cta.secondary")}
              <MoveRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Section>
    </MarketingShell>
  );
}
