import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { createEmailTranslator, resolveEmailLocale } from "@/lib/email/emailTranslation";
import { db } from "@/lib/db";
import { BOOKABLE_TUTOR_WHERE } from "@/lib/tutorBookability";
import { dbModeToDisplay } from "@/lib/tutorMode";
import { loadOgFonts } from "@/lib/og/fonts";

/**
 * TUTOR-SHARE1 — the social card of a tutor profile (Facebook, WhatsApp, LinkedIn,
 * iMessage, X…): photo or initials, first name, headline, subjects, city and format,
 * the days the tutor teaches, and a "find me on FutureTutor" band. Only an APPROVED,
 * bookable tutor gets a card — anyone else gets the generic brand image.
 */
export const TUTOR_CARD_SIZE = { width: 1200, height: 630 };

const C = {
  bg: "#FAF8F4",
  navy: "#0D1B2A",
  ink2: "#3E4A5C",
  mute: "#64748B",
  blue: "#2563EB",
  blueSoft: "#E8EFFE",
  mint: "#10B981",
  mintSoft: "#D1FAE5",
  line: "#E2E8F0",
};

const HEAD = "Plus Jakarta Sans";
const BODY = "Inter";

async function toDataUrl(url: string | null | undefined): Promise<string | null> {
  if (!url || !/^https?:\/\//.test(url)) return null;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) return null;
    const type = res.headers.get("content-type") ?? "";
    // Satori renders PNG / JPEG / GIF only; anything else falls back to initials.
    if (!/image\/(png|jpe?g|gif)/.test(type)) return null;
    const bytes = Buffer.from(await res.arrayBuffer());
    if (bytes.length > 4_000_000) return null;
    return `data:${type.split(";")[0]};base64,${bytes.toString("base64")}`;
  } catch {
    return null;
  }
}

let logoCache: string | null = null;
async function logoDataUrl(): Promise<string | null> {
  if (logoCache) return logoCache;
  try {
    const bytes = await readFile(join(process.cwd(), "public", "brand", "logo-horizontal-light.png"));
    logoCache = `data:image/png;base64,${bytes.toString("base64")}`;
    return logoCache;
  } catch {
    return null;
  }
}

function clip(text: string, max: number): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ") > max * 0.6 ? cut.lastIndexOf(" ") : max).replace(/[,.;:\s-]+$/, "")}…`;
}

/** Public pages show first names only, so the avatar fallback is the first name's initial. */
function initial(firstName: string): string {
  return firstName.trim().charAt(0).toUpperCase() || "F";
}

export async function renderTutorShareCard(locale: string, slug: string): Promise<ImageResponse | null> {
  const tutor = await db.tutorProfile.findFirst({
    where: { slug, ...BOOKABLE_TUTOR_WHERE },
    select: {
      headline: true,
      city: true,
      province: true,
      learningMode: true,
      ratingAverage: true,
      reviewCount: true,
      user: { select: { name: true, image: true } },
      subjects: { select: { subject: { select: { slug: true } } } },
      availability: { select: { dayOfWeek: true } },
    },
  });
  if (!tutor) return null;

  const lang = resolveEmailLocale(locale);
  const t = createEmailTranslator(lang, "tutorShare.card");
  const tSubjects = createEmailTranslator(lang, "subjects.items");
  const tMode = createEmailTranslator(lang, "tutorCard.mode");

  const firstName = tutor.user.name?.trim().split(/\s+/)[0] ?? "";
  const [photo, logo, fonts] = await Promise.all([toDataUrl(tutor.user.image), logoDataUrl(), loadOgFonts()]);

  const subjectNames = tutor.subjects.map((s) => {
    try {
      return tSubjects(s.subject.slug);
    } catch {
      return s.subject.slug;
    }
  });
  const shown = subjectNames.slice(0, 4);
  const more = subjectNames.length - shown.length;
  const days = new Set(tutor.availability.map((a) => a.dayOfWeek));
  // Monday-first week, matching how Canadian families read a schedule.
  const week = [1, 2, 3, 4, 5, 6, 0];
  const dayLetters = t("dayLetters").split(",");
  const place = [tutor.city, tutor.province].filter(Boolean).join(", ");
  const mode = tMode(dbModeToDisplay(tutor.learningMode ?? "BOTH"));
  const headline = clip(tutor.headline ?? "", 92);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: C.bg, fontFamily: BODY, position: "relative" }}>
        {/* soft brand glow */}
        <div style={{ position: "absolute", right: -160, top: -220, width: 720, height: 720, borderRadius: 720, background: "radial-gradient(circle, rgba(37,99,235,0.16) 0%, rgba(37,99,235,0) 70%)", display: "flex" }} />
        <div style={{ position: "absolute", left: -200, bottom: 40, width: 520, height: 520, borderRadius: 520, background: "radial-gradient(circle, rgba(16,185,129,0.12) 0%, rgba(16,185,129,0) 70%)", display: "flex" }} />

        <div style={{ display: "flex", flex: 1, padding: "56px 72px 0 72px", gap: 56 }}>
          {/* avatar column */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 34 }}>
            <div style={{ display: "flex", position: "relative", width: 232, height: 232 }}>
              <div style={{ display: "flex", width: 232, height: 232, borderRadius: 232, padding: 8, background: "linear-gradient(135deg, #2563EB 0%, #10B981 100%)" }}>
                {photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={photo} width={216} height={216} style={{ width: 216, height: 216, borderRadius: 216, objectFit: "cover", border: "6px solid #FFFFFF" }} alt="" />
                ) : (
                  <div style={{ display: "flex", width: 216, height: 216, borderRadius: 216, border: "6px solid #FFFFFF", background: "linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)", alignItems: "center", justifyContent: "center", color: "#FFFFFF", fontFamily: HEAD, fontWeight: 800, fontSize: 104, letterSpacing: "-0.03em" }}>
                    {initial(firstName)}
                  </div>
                )}
              </div>
              <div style={{ position: "absolute", right: 8, bottom: 10, width: 58, height: 58, borderRadius: 58, background: C.mint, border: "5px solid #FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              </div>
            </div>
          </div>

          {/* text column */}
          <div style={{ display: "flex", flexDirection: "column", flex: 1, minWidth: 0 }}>
            {logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logo} height={40} width={183} style={{ height: 40, width: 183, marginBottom: 26 }} alt="" />
            ) : (
              <div style={{ display: "flex", fontFamily: HEAD, fontWeight: 800, fontSize: 30, color: C.navy, marginBottom: 26 }}>FutureTutor</div>
            )}
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div style={{ display: "flex", fontFamily: HEAD, fontWeight: 800, fontSize: 76, color: C.navy, letterSpacing: "-0.035em", lineHeight: 1 }}>{firstName}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, background: C.mintSoft, color: "#047857", borderRadius: 999, padding: "8px 16px", fontSize: 21, fontWeight: 600, marginTop: 8 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#047857" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l7 3v6c0 5-3.5 9-7 11-3.5-2-7-6-7-11V5l7-3z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></svg>
                {t("verified")}
              </div>
            </div>
            {headline ? (
              <div style={{ display: "flex", fontSize: 30, fontWeight: 600, color: C.ink2, lineHeight: 1.3, marginTop: 18, maxWidth: 780 }}>{headline}</div>
            ) : null}

            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 22 }}>
              {shown.map((name) => (
                <div key={name} style={{ display: "flex", background: C.blueSoft, color: "#1D4ED8", borderRadius: 999, padding: "9px 18px", fontSize: 22, fontWeight: 600 }}>{name}</div>
              ))}
              {more > 0 ? <div style={{ display: "flex", background: "#FFFFFF", border: `2px solid ${C.line}`, color: C.mute, borderRadius: 999, padding: "7px 16px", fontSize: 22, fontWeight: 600 }}>+{more}</div> : null}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 28, marginTop: 26, fontSize: 22, color: C.ink2, fontWeight: 500 }}>
              {place ? (
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={C.blue} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
                  {place}
                </div>
              ) : null}
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={C.blue} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></svg>
                {mode}
              </div>
              {tutor.reviewCount > 0 ? (
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#F59E0B"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" /></svg>
                  {tutor.ratingAverage.toFixed(1)} ({tutor.reviewCount})
                </div>
              ) : null}
            </div>

            {days.size > 0 ? (
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 24 }}>
                <div style={{ display: "flex", fontSize: 20, fontWeight: 600, color: C.mute, textTransform: "uppercase", letterSpacing: "0.08em" }}>{t("available")}</div>
                <div style={{ display: "flex", gap: 8 }}>
                  {week.map((d, i) => {
                    const on = days.has(d);
                    return (
                      <div key={d} style={{ display: "flex", width: 42, height: 42, borderRadius: 12, alignItems: "center", justifyContent: "center", fontSize: 19, fontWeight: 600, background: on ? C.blue : "#FFFFFF", color: on ? "#FFFFFF" : "#94A3B8", border: on ? "none" : `2px solid ${C.line}` }}>
                        {dayLetters[i] ?? ""}
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {/* bottom band */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 104, padding: "0 72px", background: C.navy }}>
          <div style={{ display: "flex", fontFamily: HEAD, fontWeight: 800, fontSize: 36, color: "#FFFFFF", letterSpacing: "-0.02em" }}>
            {t("findMe", { name: firstName })}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, background: C.blue, color: "#FFFFFF", borderRadius: 999, padding: "14px 26px", fontSize: 24, fontWeight: 600 }}>
            {t("cta")}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </div>
        </div>
      </div>
    ),
    { ...TUTOR_CARD_SIZE, fonts: fonts.length ? fonts : undefined },
  );
}
