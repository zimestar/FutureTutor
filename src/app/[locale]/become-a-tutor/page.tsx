import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  BadgeCheck,
  BadgeDollarSign,
  Calculator,
  Crown,
  Sprout,
  Star,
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
  { icon: Wallet, key: "pay", tone: "bg-gradient-to-br from-mint to-[#047857]", card: "from-mint-50 to-white ring-mint/25" },
  { icon: CalendarClock, key: "schedule", tone: "bg-gradient-to-br from-blue to-[#4f46e5]", card: "from-blue-50 to-white ring-blue/20" },
  { icon: Users, key: "families", tone: "bg-gradient-to-br from-coral to-[#e85d3a]", card: "from-coral-50 to-white ring-coral/25" },
  { icon: Laptop, key: "tools", tone: "bg-gradient-to-br from-lilac to-[#5b4bc4]", card: "from-lilac-50 to-white ring-lilac/25" },
  { icon: BookOpenCheck, key: "training", tone: "bg-gradient-to-br from-sun to-[#d97706]", card: "from-sun-50 to-white ring-sun/30" },
  { icon: Sparkles, key: "growth", tone: "bg-gradient-to-br from-[#38bdf8] to-[#0284c7]", card: "from-sky-50 to-white ring-sky/30" },
] as const;

const STEPS = [
  { icon: UserRoundCheck, key: "profile", tone: { badge: "bg-gradient-to-br from-blue to-[#4f46e5]", card: "bg-blue-50" } },
  { icon: FileCheck2, key: "documents", tone: { badge: "bg-gradient-to-br from-[#0ea5e9] to-[#0284c7]", card: "bg-sky-50" } },
  { icon: GraduationCap, key: "training", tone: { badge: "bg-gradient-to-br from-lilac to-[#6d5bd0]", card: "bg-lilac-50" } },
  { icon: PenTool, key: "exam", tone: { badge: "bg-gradient-to-br from-coral to-[#e85d3a]", card: "bg-coral-50" } },
  { icon: CircleCheck, key: "start", tone: { badge: "bg-gradient-to-br from-mint to-[#059669]", card: "bg-mint-50" } },
] as const;

const TIER_LOOK = {
  NEW: { icon: Sprout, badge: "from-[#38bdf8] to-[#0284c7]", border: "border-sky-100", text: "text-[#0284c7]", chip: "bg-sky-50 text-[#0284c7]" },
  VERIFIED: { icon: BadgeCheck, badge: "from-mint to-[#047857]", border: "border-mint-100", text: "text-[#047857]", chip: "bg-mint-50 text-[#047857]" },
  SENIOR: { icon: Star, badge: "from-lilac to-[#5b4bc4]", border: "border-lilac-100", text: "text-[#6d5bd0]", chip: "bg-lilac-50 text-[#6d5bd0]" },
  ELITE: { icon: Crown, badge: "from-sun to-[#d97706]", border: "border-sun-100", text: "text-[#b45309]", chip: "bg-sun-50 text-[#b45309]" },
} as const;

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

      {/* Earnings simulator — the page's centrepiece, on a vivid field. */}
      {grid && (
        <section id="simulateur" className="relative scroll-mt-20 overflow-clip bg-gradient-to-br from-blue via-[#1d4ed8] to-[#4338ca] py-20 text-white md:py-24">
          <span aria-hidden="true" className="pointer-events-none absolute -left-24 top-10 size-80 rounded-full bg-mint/25 blur-3xl" />
          <span aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-0 size-96 rounded-full bg-coral/25 blur-3xl" />
          <DotGrid className="right-[8%] top-12 hidden w-24 text-white/25 lg:block" />
          <Sparkle delay={600} className="left-[10%] top-16 hidden w-8 text-sun-ink lg:block" />
          <Container className="relative">
            <div className="mx-auto max-w-2xl text-center">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] ring-1 ring-white/20">
                <Calculator className="size-3.5 text-sun-ink" aria-hidden="true" />
                {t("simulator.eyebrow")}
              </p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">
                {t("simulator.titleStart")} <span className="text-sun-ink">{t("simulator.titleEmphasis")}</span>
              </h2>
              <p className="mt-4 text-lg text-white/80">{t("simulator.description")}</p>
            </div>
            <div className="mx-auto mt-12 max-w-6xl">
              <TutorEarningsSimulator hourlyCents={grid.hourlyCents} levels={grid.levels} />
            </div>
          </Container>
        </section>
      )}

      {/* Why FutureTutor */}
      <Section className="bg-white">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-blue">{t("benefits.eyebrow")}</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy md:text-4xl">{t("benefits.title")}</h2>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, key, tone, card }) => (
            <article key={key} className={`rounded-3xl bg-gradient-to-br p-7 ring-1 transition-all hover:-translate-y-1 hover:shadow-card ${card}`}>
              <span className={`grid size-14 place-items-center rounded-2xl text-white shadow-md ${tone}`}>
                <Icon className="size-7" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-extrabold text-navy">{t(`benefits.items.${key}.title`)}</h3>
              <p className="mt-2 leading-7 text-text-secondary">{t(`benefits.items.${key}.text`)}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* Tiers — a colored progression from New to Elite. */}
      {grid && (
        <section className="relative overflow-clip bg-gradient-to-b from-sun-50/60 via-white to-white py-20 md:py-24">
          <span aria-hidden="true" className="pointer-events-none absolute -right-24 top-0 size-80 rounded-full bg-sun/20 blur-3xl" />
          <Container className="relative">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#b45309]">{t("tiers.eyebrow")}</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy md:text-4xl">{t("tiers.title")}</h2>
              <p className="mt-4 text-lg text-neutral-600">{t("tiers.description")}</p>
            </div>
            <div className="relative mx-auto mt-14 max-w-6xl">
              <div aria-hidden="true" className="absolute left-[12%] right-[12%] top-12 hidden h-1 rounded-full bg-gradient-to-r from-[#0284c7] via-[#6d5bd0] to-[#d97706] md:block" />
              <ol className="relative grid gap-5 md:grid-cols-4">
                {TIER_ORDER.map((tier, index) => {
                  const values = Object.values(grid.hourlyCents[tier]).filter((v): v is number => typeof v === "number");
                  const style = TIER_LOOK[tier];
                  const Icon = style.icon;
                  return (
                    <li key={tier} className="flex flex-col items-center text-center">
                      <span className={`relative z-10 grid size-24 place-items-center rounded-[28px] bg-gradient-to-br text-white shadow-(--shadow-pop) ring-4 ring-white ${style.badge}`}>
                        <Icon className="size-10" aria-hidden="true" />
                      </span>
                      <div className={`-mt-6 w-full rounded-3xl border bg-white px-5 pb-6 pt-10 shadow-sm ${style.border}`}>
                        <p className={`text-xs font-bold uppercase tracking-[0.12em] ${style.text}`}>{t("tiers.step", { number: index + 1 })}</p>
                        <p className="mt-1 text-2xl font-extrabold text-navy">{t(`tiers.names.${tier}`)}</p>
                        {values.length > 0 && (
                          <p className={`mt-2 inline-flex items-baseline gap-1 rounded-full px-3 py-1 text-lg font-extrabold ${style.chip}`}>
                            {Math.min(...values) === Math.max(...values)
                              ? money.format(Math.min(...values) / 100)
                              : `${money.format(Math.min(...values) / 100)} – ${money.format(Math.max(...values) / 100)}`}
                            <span className="text-xs font-semibold opacity-80">/ h</span>
                          </p>
                        )}
                        <p className="mt-3 text-sm leading-6 text-text-secondary">{t(`tiers.how.${tier}`)}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </Container>
        </section>
      )}

      {/* Process — a colored timeline, one color per step. */}
      <section className="relative overflow-clip bg-white py-20 md:py-24">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-blue">{t("process.eyebrow")}</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy md:text-4xl">{t("process.title")}</h2>
            <p className="mt-4 text-lg text-neutral-600">{t("process.description")}</p>
          </div>
          <div className="relative mx-auto mt-14 max-w-6xl">
            <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-8 hidden h-0.5 border-t-2 border-dashed border-neutral-300 md:block" />
            <ol className="relative grid gap-5 md:grid-cols-5">
              {STEPS.map(({ icon: Icon, key, tone }, index) => (
                <li key={key} className="flex flex-col items-center text-center">
                  <span className={`relative z-10 grid size-16 place-items-center rounded-2xl text-white shadow-md ring-4 ring-white ${tone.badge}`}>
                    <Icon className="size-7" aria-hidden="true" />
                    <span className="absolute -right-2 -top-2 grid size-7 place-items-center rounded-full bg-navy text-xs font-extrabold text-white ring-2 ring-white">{index + 1}</span>
                  </span>
                  <div className={`mt-4 w-full flex-1 rounded-3xl p-5 ${tone.card}`}>
                    <h3 className="font-extrabold text-navy">{t(`process.items.${key}.title`)}</h3>
                    <p className="mt-2 text-sm leading-6 text-text-secondary">{t(`process.items.${key}.text`)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-12 text-center">
            <TrackedCtaButton href={signupHref} event="signup_started" properties={{ user_intent: "become_tutor" }} size="lg">
              {t("process.cta")}
            </TrackedCtaButton>
          </div>
        </Container>
      </section>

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
