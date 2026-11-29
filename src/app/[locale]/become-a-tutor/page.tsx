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
  CircleCheck,
  FileCheck2,
  GraduationCap,
  Laptop,
  MapPin,
  MoveRight,
  PenTool,
  Sparkles,
  UserRoundCheck,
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

const BENEFITS = [
  { icon: Wallet, key: "pay", tone: "bg-mint-50 text-[#047857]" },
  { icon: CalendarClock, key: "schedule", tone: "bg-blue-50 text-blue" },
  { icon: Users, key: "families", tone: "bg-coral-50 text-[#c2410c]" },
  { icon: Laptop, key: "tools", tone: "bg-lilac-50 text-[#6d5bd0]" },
  { icon: BookOpenCheck, key: "training", tone: "bg-sun-50 text-[#b45309]" },
  { icon: Sparkles, key: "growth", tone: "bg-sky-50 text-[#0284c7]" },
] as const;

const STEPS = [
  { icon: UserRoundCheck, key: "profile" },
  { icon: FileCheck2, key: "documents" },
  { icon: GraduationCap, key: "training" },
  { icon: PenTool, key: "exam" },
  { icon: CircleCheck, key: "start" },
] as const;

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

      {/* Earnings simulator */}
      {grid && (
        <Section className="scroll-mt-20 bg-gradient-to-b from-blue-50 via-white to-white" id="simulateur">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-blue">{t("simulator.eyebrow")}</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy md:text-4xl">{t("simulator.title")}</h2>
            <p className="mt-4 text-lg text-neutral-600">{t("simulator.description")}</p>
          </div>
          <div className="mx-auto mt-10 max-w-6xl">
            <TutorEarningsSimulator hourlyCents={grid.hourlyCents} levels={grid.levels} />
          </div>
        </Section>
      )}

      {/* Why FutureTutor */}
      <Section className="bg-white">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-blue">{t("benefits.eyebrow")}</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy md:text-4xl">{t("benefits.title")}</h2>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, key, tone }) => (
            <article key={key} className="rounded-3xl border border-neutral-200 bg-white p-7 transition-shadow hover:shadow-card">
              <span className={`grid size-12 place-items-center rounded-2xl ${tone}`}>
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-extrabold text-navy">{t(`benefits.items.${key}.title`)}</h3>
              <p className="mt-2 leading-7 text-text-secondary">{t(`benefits.items.${key}.text`)}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* Tiers */}
      {grid && (
        <Section className="bg-off-white">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-blue">{t("tiers.eyebrow")}</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy md:text-4xl">{t("tiers.title")}</h2>
            <p className="mt-4 text-lg text-neutral-600">{t("tiers.description")}</p>
          </div>
          <ol className="mx-auto mt-12 grid max-w-6xl gap-4 md:grid-cols-4">
            {TIER_ORDER.map((tier, index) => {
              const values = Object.values(grid.hourlyCents[tier]).filter((v): v is number => typeof v === "number");
              return (
                <li key={tier} className="relative rounded-3xl border border-neutral-200 bg-white p-6">
                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-slate">{t("tiers.step", { number: index + 1 })}</span>
                  <p className="mt-2 text-xl font-extrabold text-navy">{t(`tiers.names.${tier}`)}</p>
                  {values.length > 0 && (
                    <p className="mt-1 text-lg font-bold text-blue">
                      {Math.min(...values) === Math.max(...values)
                        ? money.format(Math.min(...values) / 100)
                        : `${money.format(Math.min(...values) / 100)} – ${money.format(Math.max(...values) / 100)}`}{" "}
                      <span className="text-sm font-semibold text-slate">/ h</span>
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-6 text-text-secondary">{t(`tiers.how.${tier}`)}</p>
                </li>
              );
            })}
          </ol>
        </Section>
      )}

      {/* Process */}
      <Section className="bg-white">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-blue">{t("process.eyebrow")}</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy md:text-4xl">{t("process.title")}</h2>
          <p className="mt-4 text-lg text-neutral-600">{t("process.description")}</p>
        </div>
        <ol className="mx-auto mt-12 grid max-w-6xl gap-4 md:grid-cols-5">
          {STEPS.map(({ icon: Icon, key }, index) => (
            <li key={key} className="relative rounded-3xl bg-off-white p-6">
              <span className="grid size-11 place-items-center rounded-2xl bg-blue text-white">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-blue">{t("process.step", { number: index + 1 })}</p>
              <h3 className="mt-1 font-extrabold text-navy">{t(`process.items.${key}.title`)}</h3>
              <p className="mt-2 text-sm leading-6 text-text-secondary">{t(`process.items.${key}.text`)}</p>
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
