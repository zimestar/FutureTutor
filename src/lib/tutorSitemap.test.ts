import { describe, expect, it } from "vitest";
import { tutorSitemapXml } from "./tutorSitemap";
import { site } from "@/content/site";

describe("SEO-4 — tutor profile sitemap", () => {
  it("lists each tutor once per locale with reciprocal hreflang alternates", () => {
    const xml = tutorSitemapXml([{ slug: "jane-d-ab12", updatedAt: new Date("2026-11-01T00:00:00Z") }]);
    expect(xml).toContain(`<loc>${site.url}/fr/tutors/jane-d-ab12</loc>`);
    expect(xml).toContain(`<loc>${site.url}/en/tutors/jane-d-ab12</loc>`);
    expect(xml.match(/<url>/g)).toHaveLength(2);
    expect(xml).toContain('hreflang="fr"');
    expect(xml).toContain('hreflang="en"');
    expect(xml).toContain("<lastmod>2026-11-01T00:00:00.000Z</lastmod>");
  });

  it("is a valid, empty urlset when there are no tutors", () => {
    const xml = tutorSitemapXml([]);
    expect(xml).toContain("<urlset");
    expect(xml).not.toContain("<url>");
  });

  it("escapes XML special characters", () => {
    expect(tutorSitemapXml([{ slug: "a&b", updatedAt: new Date(0) }])).toContain("a&amp;b");
  });
});
