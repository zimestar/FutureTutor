import { renderTutorShareCard, TUTOR_CARD_SIZE } from "@/lib/og/tutorShareCard";

/** TUTOR-SHARE1 — the card shown when a tutor profile link is shared (Facebook, WhatsApp, LinkedIn…). */
export const size = TUTOR_CARD_SIZE;
export const contentType = "image/png";
export const alt = "FutureTutor";

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const card = await renderTutorShareCard(locale, slug);
  return card ?? new Response("Not found", { status: 404 });
}
