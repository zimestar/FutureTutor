import { db } from "@/lib/db";
import { BOOKABLE_TUTOR_WHERE } from "@/lib/tutorBookability";
import { tutorSitemapXml } from "@/lib/tutorSitemap";

/**
 * SEO-4 — public tutor profiles (/tutors/[slug]) in their own sitemap,
 * listed in robots.txt next to /sitemap.xml. Only approved, active tutors —
 * the exact filter the profile page itself uses (BOOKABLE_TUTOR_WHERE), so a
 * listed URL never 404s. Built per request (the tutor list changes often);
 * a database failure returns an empty, valid sitemap rather than an error.
 */
export const dynamic = "force-dynamic";

export async function GET() {
  let tutors: { slug: string; updatedAt: Date }[] = [];
  try {
    tutors = await db.tutorProfile.findMany({ where: BOOKABLE_TUTOR_WHERE, select: { slug: true, updatedAt: true }, orderBy: { updatedAt: "desc" }, take: 5000 });
  } catch (error) {
    console.error("[sitemap-tutors] query failed", error instanceof Error ? error.message : String(error));
  }
  return new Response(tutorSitemapXml(tutors), { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
