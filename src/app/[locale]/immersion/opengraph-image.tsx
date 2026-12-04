import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { loadOgFonts } from "@/lib/og/fonts";

/** IMMERSION1 — the card shown when the /immersion link is shared (Facebook groups, WhatsApp…). */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "FutureTutor — French immersion tutoring";

const COPY = {
  fr: {
    eyebrow: "IMMERSION FRANÇAISE · EDMONTON",
    title: "Votre enfant est en immersion française ?",
    highlight: "On s'occupe des devoirs.",
    points: ["Tuteurs bilingues", "Programme de l'Alberta, maternelle à 12e", "En ligne, à votre horaire"],
    chip: "Examens de janvier : on s'y prépare dès maintenant",
  },
  en: {
    eyebrow: "FRENCH IMMERSION · EDMONTON",
    title: "Your child is in French immersion?",
    highlight: "We've got homework covered.",
    points: ["Bilingual tutors", "Alberta curriculum, K to Grade 12", "Online, on your schedule"],
    chip: "January exams: start preparing now",
  },
} as const;

async function dataUrl(path: string, type: string): Promise<string | null> {
  try {
    const bytes = await readFile(join(process.cwd(), "public", path));
    return `data:${type};base64,${bytes.toString("base64")}`;
  } catch {
    return null;
  }
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const c = locale === "en" ? COPY.en : COPY.fr;
  const [fonts, photo, logo] = await Promise.all([
    loadOgFonts(),
    dataUrl("images/og-immersion-photo.jpg", "image/jpeg"),
    dataUrl("brand/logo-horizontal-light.png", "image/png"),
  ]);

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "linear-gradient(135deg, #0D1B2A 0%, #14306f 55%, #2563EB 100%)", fontFamily: "Inter" }}>
        <div style={{ display: "flex", flexDirection: "column", width: 680, padding: "44px 48px 40px 56px", color: "white" }}>
          {logo ? (
            <div style={{ display: "flex", alignSelf: "flex-start", background: "white", borderRadius: 999, padding: "10px 20px" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo} width={150} height={36} alt="" style={{ objectFit: "contain" }} />
            </div>
          ) : null}
          <div style={{ display: "flex", marginTop: 30, fontSize: 18, fontWeight: 600, letterSpacing: 3, color: "#FFD166" }}>{c.eyebrow}</div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 14, fontFamily: "Plus Jakarta Sans", fontWeight: 800, fontSize: 46, lineHeight: 1.1, letterSpacing: -1 }}>
            <span>{c.title}</span>
            <span style={{ color: "#FFD166", marginTop: 6 }}>{c.highlight}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 26 }}>
            {c.points.map((p) => (
              <div key={p} style={{ display: "flex", alignItems: "center", marginTop: 8, fontSize: 23, fontWeight: 500, color: "rgba(255,255,255,0.92)" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 28, height: 28, borderRadius: 999, background: "#10B981", color: "#0D1B2A", fontSize: 17, fontWeight: 600, marginRight: 14 }}>✓</div>
                {p}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", alignSelf: "flex-start", marginTop: "auto", background: "#FF7A59", color: "#0D1B2A", borderRadius: 16, padding: "12px 20px", fontSize: 21, fontWeight: 600 }}>{c.chip}</div>
        </div>
        <div style={{ display: "flex", width: 520, height: 630 }}>
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} width={520} height={630} alt="" style={{ objectFit: "cover" }} />
          ) : null}
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
