/**
 * SIGNUP-SOURCE1 — first-touch acquisition source, kept per account.
 *
 * When a visitor lands from a tracked link (utm_* parameters, e.g. a
 * WhatsApp invitation), the proxy stores the campaign labels in a
 * first-party cookie. If that visitor later creates an account, the labels
 * are copied onto the User row so the admin can see where each signup came
 * from. The cookie holds only the campaign labels written in our own links,
 * never an identifier, and is never sent to a third party.
 *
 * First touch wins: an existing cookie is never overwritten, so a later
 * visit from another link does not steal the credit.
 */
export const SIGNUP_SOURCE_COOKIE = "ft_src";
export const SIGNUP_SOURCE_MAX_AGE_SECONDS = 90 * 24 * 60 * 60;

const MAX_LABEL_LENGTH = 64;
const MAX_PATH_LENGTH = 120;

export interface SignupSource {
  source: string;
  medium: string | null;
  campaign: string | null;
  content: string | null;
  landingPath: string | null;
}

/** Lowercases and keeps only [a-z0-9 _ . -]; anything else becomes "_". */
function cleanLabel(value: string | null | undefined): string | null {
  if (typeof value !== "string") return null;
  const cleaned = value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9_.-]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, MAX_LABEL_LENGTH);
  return cleaned || null;
}

function cleanPath(value: string | null | undefined): string | null {
  if (typeof value !== "string" || !value.startsWith("/")) return null;
  const cleaned = value.replace(/[^A-Za-z0-9/_.-]+/g, "").slice(0, MAX_PATH_LENGTH);
  return cleaned || null;
}

/** Reads utm_* labels from a landing URL. Null when there is no utm_source. */
export function signupSourceFromLanding(searchParams: URLSearchParams, pathname: string): SignupSource | null {
  const source = cleanLabel(searchParams.get("utm_source"));
  if (!source) return null;
  return {
    source,
    medium: cleanLabel(searchParams.get("utm_medium")),
    campaign: cleanLabel(searchParams.get("utm_campaign")),
    content: cleanLabel(searchParams.get("utm_content")),
    landingPath: cleanPath(pathname),
  };
}

export function serializeSignupSource(value: SignupSource): string {
  return JSON.stringify({ s: value.source, m: value.medium, c: value.campaign, t: value.content, p: value.landingPath });
}

/** Parses the cookie; any malformed or tampered value yields null (signup is never blocked). */
export function parseSignupSource(raw: string | null | undefined): SignupSource | null {
  if (!raw) return null;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!data || typeof data !== "object") return null;
  const record = data as Record<string, unknown>;
  const str = (key: string) => (typeof record[key] === "string" ? (record[key] as string) : null);
  const source = cleanLabel(str("s"));
  if (!source) return null;
  return {
    source,
    medium: cleanLabel(str("m")),
    campaign: cleanLabel(str("c")),
    content: cleanLabel(str("t")),
    landingPath: cleanPath(str("p")),
  };
}

/** Short human label for admin screens, e.g. "whatsapp · recrutement_tuteurs · cameroun_edm". */
export function formatSignupSource(value: { source: string | null; campaign: string | null; content: string | null }): string | null {
  if (!value.source) return null;
  return [value.source, value.campaign, value.content].filter(Boolean).join(" · ");
}
