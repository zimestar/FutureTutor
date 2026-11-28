import { libraryProvinces, pick } from "@/content/library";

/**
 * ASSISTANT-1 / LIBRARY-3 — the FutureTutor library rendered as a compact
 * index (course, then chapter title and path) for the assistant's system
 * prompt. The full Grade 1–12 library is too large to send whole on every
 * question, so Ika gets the map and explains from its own knowledge.
 * Deterministic (same input, same bytes) so the prompt prefix stays cached.
 */
const cache = new Map<string, string>();

export function libraryKnowledge(locale: string): string {
  const key = locale === "fr" ? "fr" : "en";
  const hit = cache.get(key);
  if (hit) return hit;
  const parts: string[] = [];
  for (const province of libraryProvinces.filter((pr) => pr.available)) {
    for (const course of province.courses) {
      const base = `/${key}/resources/library/${province.slug}/${course.slug}`;
      parts.push(`# ${pick(course.title, key)} [${base}]`);
      for (const chapter of course.strands.flatMap((s) => s.chapters)) {
        parts.push(`- ${pick(chapter.title, key)} [${base}/${chapter.slug}]`);
      }
    }
  }
  const text = parts.join("\n");
  cache.set(key, text);
  return text;
}
