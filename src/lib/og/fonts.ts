import "server-only";

/**
 * TUTOR-SHARE1 — fonts for next/og cards. Satori needs TTF/OTF (not woff2), so the
 * brand faces (Plus Jakarta Sans, Inter) are fetched once per server process from
 * Google Fonts with a legacy user agent (which makes Google serve TrueType) and kept
 * in memory. Any failure returns no fonts: the card still renders with the default face.
 */
type OgFont = { name: string; data: ArrayBuffer; weight: 400 | 500 | 600 | 700 | 800; style: "normal" };

const LEGACY_UA = "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; en-us) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1";

async function loadGoogleFont(family: string, weight: OgFont["weight"]): Promise<OgFont | null> {
  try {
    const css = await fetch(`https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:wght@${weight}`, {
      headers: { "User-Agent": LEGACY_UA },
      signal: AbortSignal.timeout(4000),
    }).then((r) => (r.ok ? r.text() : ""));
    const url = css.match(/src:\s*url\((.+?)\)\s*format\('(?:truetype|opentype)'\)/)?.[1];
    if (!url) return null;
    const data = await fetch(url, { signal: AbortSignal.timeout(4000) }).then((r) => (r.ok ? r.arrayBuffer() : null));
    return data ? { name: family, data, weight, style: "normal" } : null;
  } catch {
    return null;
  }
}

let cached: Promise<OgFont[]> | null = null;

export function loadOgFonts(): Promise<OgFont[]> {
  if (!cached) {
    cached = Promise.all([
      loadGoogleFont("Plus Jakarta Sans", 800),
      loadGoogleFont("Plus Jakarta Sans", 700),
      loadGoogleFont("Inter", 500),
      loadGoogleFont("Inter", 600),
    ]).then((fonts) => {
      const ok = fonts.filter((f): f is OgFont => f !== null);
      if (ok.length < 4) cached = null; // retry on a later request
      return ok;
    });
  }
  return cached;
}
