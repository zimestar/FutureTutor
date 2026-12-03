import { site } from "@/content/site";

/**
 * TUTOR-SHARE1 — the public, shareable address of a tutor profile, and the
 * per-channel share links built from it. Channel links carry UTM tags so a
 * family that arrives from a tutor's own post is attributed to that channel.
 */
export type ShareChannel = "facebook" | "whatsapp" | "linkedin" | "copy" | "native" | "email";

export function tutorProfileUrl(locale: string, slug: string, channel?: ShareChannel, origin: string = site.url): string {
  const base = `${origin}/${locale === "fr" ? "fr" : "en"}/tutors/${encodeURIComponent(slug)}`;
  if (!channel) return base;
  const params = new URLSearchParams({ utm_source: channel, utm_medium: "tutor_share", utm_campaign: "tutor_profile" });
  return `${base}?${params.toString()}`;
}

export function tutorShareLinks(locale: string, slug: string, message: string, origin: string = site.url) {
  const fb = tutorProfileUrl(locale, slug, "facebook", origin);
  const wa = tutorProfileUrl(locale, slug, "whatsapp", origin);
  const li = tutorProfileUrl(locale, slug, "linkedin", origin);
  return {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(fb)}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${message} ${wa}`)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(li)}`,
  };
}
