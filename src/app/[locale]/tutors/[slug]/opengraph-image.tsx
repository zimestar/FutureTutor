import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { renderTutorShareCard, TUTOR_CARD_SIZE } from "@/lib/og/tutorShareCard";

/** TUTOR-SHARE1 — the card shown when a tutor profile link is shared (Facebook, WhatsApp, LinkedIn…). */
export const size = TUTOR_CARD_SIZE;
export const contentType = "image/png";
export const alt = "FutureTutor";

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const card = await renderTutorShareCard(locale, slug);
  if (!card) return new Response("Not found", { status: 404 });
  // The card renders lazily while streaming; render it here so a renderer failure
  // falls back to the brand card instead of a broken (502) share preview.
  try {
    const png = await card.arrayBuffer();
    return new Response(png, { headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=3600, s-maxage=3600" } });
  } catch (error) {
    console.error("[og] tutor card failed, serving brand card", error instanceof Error ? error.message : String(error));
    const brand = await readFile(join(process.cwd(), "public", "brand", locale === "en" ? "og-en.jpg" : "og-fr.jpg"));
    return new Response(new Uint8Array(brand), { headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=600" } });
  }
}
