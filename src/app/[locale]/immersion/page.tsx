import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, CalendarClock, Check, ClipboardCheck, Languages, MessageCircleHeart, MonitorPlay, ShieldCheck } from "lucide-react";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { InfoFaq, InfoSteps, type InfoItem, type InfoQuestion } from "@/components/marketing/InfoBlocks";
import { ImmersionLeadForm } from "@/components/marketing/ImmersionLeadForm";
import { TrackPageView } from "@/components/marketing/TrackPageView";
import { DotCluster, DotGrid, HalfCircles, Ring, Sparkle } from "@/components/marketing/Decor";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionIntro } from "@/components/marketing/SectionIntro";
import { publicPageMetadata } from "@/lib/publicMetadata";

/**
 * IMMERSION1 — campaign landing page for French immersion families (and the
 * January exam period): a short request form above the fold, then the why,
 * the how and the FAQ. Leads go to the matching team, tagged with the
 * campaign and the visitor's UTM source.
 */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "immersionPage" });
  return publicPageMetadata({
    locale,
    path: "/immersion",
    title: t("metaTitle"),
    description: t("metaDescription"),
    image: { url: `/images/og-immersion-${locale === "en" ? "en" : "fr"}.jpg`, width: 1200, height: 630, alt: t("metaTitle") },
  });
}

/** Weeks left before the late-January exam period, never below 1. */
function weeksToJanuaryExams(now = new Date()): number {
  const year = now.getUTCMonth() >= 1 ? now.getUTCFullYear() + 1 : now.getUTCFullYear();
  const exams = Date.UTC(year, 0, 20);
  return Math.max(1, Math.ceil((exams - now.getTime()) / (7 * 24 * 60 * 60 * 1000)));
}

export default async function ImmersionPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "immersionPage" });
  const weeks = weeksToJanuaryExams();
  const why = t.raw("why.items") as InfoItem[];
  const whyIcons = [Languages, ClipboardCheck, MessageCircleHeart, MonitorPlay];

  return (
    <MarketingShell>
      <TrackPageView event="futuretutor_page_view" properties={{ locale: locale === "en" ? "en" : "fr", page_type: "other_public" }} />

      {/* Hero + form */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-navy via-[#14306f] to-blue py-12 text-white md:py-20">
        <span aria-hidden="true" className="pointer-events-none absolute -left-32 -top-32 size-[420px] rounded-full bg-white/5" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-40 right-1/3 size-[360px] rounded-full bg-lilac/20 blur-2xl" />
        <DotGrid className="left-[46%] top-10 hidden w-20 text-white opacity-25 lg:block" />
        <Container className="relative grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="max-w-xl pt-2">
            <p className="motion-intro inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-sun-ink ring-1 ring-white/15">
              {t("hero.eyebrow")}
            </p>
            <h1 className="motion-intro mt-5 text-balance text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] sm:text-5xl">
              {t("hero.titleStart")} <span className="relative inline-block text-sun">{t("hero.titleHighlight")}<svg aria-hidden="true" viewBox="0 0 200 12" className="absolute -bottom-2 left-0 w-full text-sun/70"><path d="M2 9c50-7 140-8 196-2" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg></span>
            </h1>
            <p className="motion-intro mt-6 text-lg leading-8 text-white/85">{t("hero.description")}</p>
            <ul className="mt-7 space-y-3">
              {(t.raw("hero.points") as string[]).map((point) => (
                <li key={point} className="flex items-start gap-3 text-[15px] font-medium text-white/90">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-mint text-navy"><Check className="size-3.5" strokeWidth={3} aria-hidden="true" /></span>
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-coral/95 px-4 py-3 text-navy shadow-[0_18px_40px_-20px_rgba(255,122,89,0.9)]">
              <CalendarClock className="size-6 shrink-0" aria-hidden="true" />
              <p className="text-sm font-bold leading-5">{t("hero.countdown", { weeks })}</p>
            </div>
          </div>

          <div id="form" className="relative scroll-mt-24">
            <Sparkle className="-right-3 -top-5 z-20 w-9 text-sun" />
            <DotCluster delay={400} className="-bottom-6 -left-6 hidden w-20 text-coral sm:block" />
            <div className="relative z-10 rounded-[28px] bg-white p-6 text-navy shadow-[0_40px_80px_-30px_rgba(13,27,42,0.6)] sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue">{t("form.eyebrow")}</p>
              <h2 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight">{t("form.title")}</h2>
              <p className="mt-1.5 text-sm leading-6 text-text-secondary">{t("form.subtitle")}</p>
              <div className="mt-6">
                <ImmersionLeadForm />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Reassurance strip */}
      <div className="border-b border-border bg-white">
        <Container className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-5 text-sm font-semibold text-navy">
          {(t.raw("strip") as string[]).map((item) => (
            <span key={item} className="inline-flex items-center gap-2"><ShieldCheck className="size-4 text-mint" aria-hidden="true" />{item}</span>
          ))}
        </Container>
      </div>

      {/* Why */}
      <Section className="bg-canvas">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="reveal relative mx-auto w-full max-w-md">
            <span aria-hidden="true" className="absolute -left-6 -top-6 size-36 rounded-full bg-sun" />
            <Ring className="-bottom-8 -right-8 size-28 text-lilac" />
            <HalfCircles delay={800} className="-bottom-4 left-8 z-20 w-20 text-mint" />
            <div className="relative z-10 aspect-[4/5] overflow-hidden rounded-[32px] border-[6px] border-white shadow-[0_40px_80px_-30px_rgba(13,27,42,0.45)]">
              <Image src="/images/parent-homework-help-v2.webp" alt={t("why.imageAlt")} fill sizes="(min-width: 1024px) 36vw, 90vw" className="object-cover" />
            </div>
            <div className="absolute -right-4 top-10 z-20 max-w-[12rem] rotate-3 rounded-2xl bg-white p-3.5 text-sm font-bold leading-5 text-navy shadow-(--shadow-pop)">
              “{t("why.quote")}”
            </div>
          </div>
          <div>
            <SectionIntro eyebrow={t("why.eyebrow")} title={t("why.title")} />
            <p className="mt-4 max-w-xl text-lg leading-8 text-text-secondary">{t("why.description")}</p>
            <ul className="reveal-stagger mt-8 grid gap-4 sm:grid-cols-2">
              {why.map((item, i) => {
                const Icon = whyIcons[i % whyIcons.length];
                return (
                  <li key={item.title} className="rounded-3xl border border-border bg-white p-6">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-blue-50 text-blue"><Icon className="size-5" aria-hidden="true" /></span>
                    <p className="mt-4 font-bold text-navy">{item.title}</p>
                    <p className="mt-1.5 text-sm leading-6 text-text-secondary">{item.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Section>

      <InfoSteps eyebrow={t("steps.eyebrow")} title={t("steps.title")} items={t.raw("steps.items") as InfoItem[]} tone="white" />

      {/* January exams band */}
      <Section className="bg-white pt-0 md:pt-0">
        <div className="reveal relative overflow-hidden rounded-[32px] bg-sun px-8 py-12 text-navy sm:px-12">
          <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-coral/80" />
          <Sparkle className="right-[22%] top-8 hidden w-8 text-white sm:block" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-navy/70">{t("exams.eyebrow")}</p>
              <h2 className="mt-3 text-[2rem] font-bold leading-[1.1] md:text-[2.4rem]">{t("exams.title")}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-navy/80">{t("exams.description")}</p>
            </div>
            <div className="flex flex-col items-start gap-3 lg:items-end">
              <p className="text-6xl font-extrabold leading-none">{weeks}</p>
              <p className="font-bold">{t("exams.weeksLabel", { weeks })}</p>
              <a href="#form" className="mt-2 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 font-bold text-white transition hover:bg-blue">
                {t("exams.cta")}<ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </Section>

      <InfoFaq title={t("faqTitle")} items={t.raw("faq") as InfoQuestion[]} />

      {/* Final CTA */}
      <Section className="bg-canvas">
        <div className="reveal relative overflow-hidden rounded-[32px] bg-blue px-8 py-14 text-center text-white sm:px-14">
          <span aria-hidden="true" className="pointer-events-none absolute -left-16 -top-16 size-56 rounded-full bg-sun" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-20 -right-12 size-64 rounded-full bg-coral/90" />
          <h2 className="relative mx-auto max-w-2xl text-[2rem] font-bold leading-[1.1] md:text-[2.5rem]">{t("cta.title")}</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg leading-8 text-white/85">{t("cta.description")}</p>
          <a href="#form" className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-extrabold text-navy transition hover:-translate-y-0.5">
            {t("cta.button")}<ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </Section>
    </MarketingShell>
  );
}
