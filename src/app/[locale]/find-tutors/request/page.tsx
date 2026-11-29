import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Clock3, HeartHandshake, PhoneCall } from "lucide-react";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { MatchingLeadForm, type MatchingLeadFormDefaults } from "@/components/marketing/MatchingLeadForm";
import { publicPageMetadata } from "@/lib/publicMetadata";
import { auth } from "@/lib/auth";
import { subjects } from "@/content/subjects";
import { MATCHING_LEAD_LEVELS } from "@/schemas/matchingLeads";

/** Lowercase, accents removed: "Mathématiques" matches "mathematiques". */
function fold(value: string): string {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "matchingRequest" });
  return publicPageMetadata({ locale, path: "/find-tutors/request", title: t("metaTitle"), description: t("metaDescription"), index: false });
}

/** MATCHING-LEADS1 — "I can't find a tutor": the matching team finds one by hand. */
export default async function MatchingRequestPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ subject?: string; level?: string; mode?: string }>;
}) {
  const { locale } = await params;
  const query = await searchParams;
  setRequestLocale(locale);
  const [t, tSubjects, session] = await Promise.all([
    getTranslations({ locale, namespace: "matchingRequest" }),
    getTranslations({ locale, namespace: "subjects.items" }),
    auth(),
  ]);

  const subjectOptions = subjects.map((subject) => ({ slug: subject.slug, label: tSubjects(subject.slug) }));
  // The directory search passes the visitor's own words; keep it only when it names a subject.
  const typed = query.subject?.trim().toLowerCase();
  const subjectSlug = typed ? subjectOptions.find((option) => option.slug === typed || typed.startsWith(option.slug) || fold(option.label).includes(fold(typed)))?.slug : undefined;
  const user = session?.user;
  const defaults: MatchingLeadFormDefaults = {
    contactName: user?.name ?? undefined,
    contactEmail: user?.email ?? undefined,
    requesterRole: user?.role === "STUDENT" ? "STUDENT" : "PARENT",
    subjectSlug,
    levelSlug: MATCHING_LEAD_LEVELS.includes(query.level as never) ? query.level : undefined,
    tutoringMode: query.mode === "in-person" ? "IN_PERSON" : "ONLINE",
  };

  const steps = [
    { icon: PhoneCall, key: "step1" },
    { icon: HeartHandshake, key: "step2" },
    { icon: Clock3, key: "step3" },
  ] as const;

  return (
    <MarketingShell>
      <section className="relative isolate overflow-clip bg-gradient-to-b from-blue-50 via-white to-off-white px-4 pb-16 pt-14 md:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-24 -top-24 size-80 rounded-full bg-blue/15 blur-3xl md:size-[28rem]" />
          <div className="absolute -right-20 top-10 size-72 rounded-full bg-mint/15 blur-3xl md:size-96" />
          <div className="absolute bottom-10 left-1/3 size-64 rounded-full bg-sun/20 blur-3xl" />
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue/15 bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-blue shadow-sm">
              {t("badge")}
            </span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-navy md:text-5xl md:leading-[1.08]">
              {t.rich("heading", {
                accent: (chunks) => <span className="bg-gradient-to-r from-blue to-mint bg-clip-text text-transparent">{chunks}</span>,
              })}
            </h1>
            <p className="mt-5 text-lg text-neutral-600">{t("intro")}</p>
            <ol className="mt-8 flex flex-col gap-4">
              {steps.map(({ icon: Icon, key }, index) => (
                <li key={key} className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white text-blue shadow-sm ring-1 ring-neutral-200/80">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-bold text-navy">
                      {index + 1}. {t(`${key}.title`)}
                    </p>
                    <p className="text-sm text-neutral-600">{t(`${key}.text`)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-[28px] border border-neutral-200/70 bg-white p-6 shadow-(--shadow-pop) md:p-8">
            <MatchingLeadForm subjects={subjectOptions} defaults={defaults} />
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
