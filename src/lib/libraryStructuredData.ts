import { site } from "@/content/site";
import { pick, type LibraryChapter, type LibraryCourse, type LibraryProvince } from "@/content/library";

/**
 * SEO-4 — schema.org data for the curriculum library: a BreadcrumbList on
 * course and chapter pages, a Course on course pages and a LearningResource
 * on chapter pages. Only facts already shown on the page (no ratings, no
 * prices, nothing invented).
 */

const LIBRARY_LABEL = { fr: "Bibliothèque", en: "Library" } as const;

function abs(locale: string, path: string) {
  return `${site.url}/${locale}${path}`;
}

function breadcrumb(locale: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: abs(locale, item.path) })),
  };
}

const provider = { "@type": "Organization", name: site.name, url: site.url } as const;

export function courseStructuredData(locale: string, province: LibraryProvince, course: LibraryCourse) {
  const coursePath = `/resources/library/${province.slug}/${course.slug}`;
  return [
    breadcrumb(locale, [
      { name: locale === "en" ? LIBRARY_LABEL.en : LIBRARY_LABEL.fr, path: "/resources/library" },
      { name: pick(province.name, locale), path: `/resources/library/${province.slug}` },
      { name: pick(course.title, locale), path: coursePath },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Course",
      name: pick(course.title, locale),
      description: course.strands.map((s) => pick(s.title, locale)).join(" · "),
      url: abs(locale, coursePath),
      inLanguage: locale === "en" ? "en-CA" : "fr-CA",
      educationalLevel: pick(course.level, locale),
      provider,
      isAccessibleForFree: true,
      hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: `${course.strands.reduce((n, s) => n + s.chapters.length, 0)} chapters` },
      offers: { "@type": "Offer", category: "Free", price: 0, priceCurrency: "CAD" },
    },
  ];
}

export function chapterStructuredData(locale: string, province: LibraryProvince, course: LibraryCourse, chapter: LibraryChapter) {
  const coursePath = `/resources/library/${province.slug}/${course.slug}`;
  const chapterPath = `${coursePath}/${chapter.slug}`;
  return [
    breadcrumb(locale, [
      { name: locale === "en" ? LIBRARY_LABEL.en : LIBRARY_LABEL.fr, path: "/resources/library" },
      { name: pick(province.name, locale), path: `/resources/library/${province.slug}` },
      { name: pick(course.title, locale), path: coursePath },
      { name: pick(chapter.title, locale), path: chapterPath },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: pick(chapter.title, locale),
      description: pick(chapter.sheet?.summary ?? chapter.goal, locale),
      url: abs(locale, chapterPath),
      inLanguage: locale === "en" ? "en-CA" : "fr-CA",
      educationalLevel: pick(course.level, locale),
      learningResourceType: "Study guide",
      isAccessibleForFree: true,
      isPartOf: { "@type": "Course", name: pick(course.title, locale), url: abs(locale, coursePath) },
      publisher: provider,
    },
  ];
}

/** Safe for a <script type="application/ld+json"> body (no closing-tag injection). */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
