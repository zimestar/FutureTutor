import { site } from "@/content/site";
import { routing } from "@/i18n/routing";

/** SEO-4 — XML for the tutor-profile sitemap (one <url> per locale, with hreflang alternates). */

function escapeXml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

export function tutorSitemapXml(tutors: { slug: string; updatedAt: Date }[]): string {
  const urls = tutors.flatMap((tutor) =>
    routing.locales.map((locale) => {
      const alternates = routing.locales
        .map((other) => `<xhtml:link rel="alternate" hreflang="${other}" href="${escapeXml(`${site.url}/${other}/tutors/${tutor.slug}`)}"/>`)
        .join("");
      return `<url><loc>${escapeXml(`${site.url}/${locale}/tutors/${tutor.slug}`)}</loc><lastmod>${tutor.updatedAt.toISOString()}</lastmod><changefreq>weekly</changefreq><priority>0.6</priority>${alternates}</url>`;
    })
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join("")}</urlset>`;
}
