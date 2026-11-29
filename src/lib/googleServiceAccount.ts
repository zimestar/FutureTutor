import "server-only";
import { createSign } from "crypto";

/**
 * MARKETING2 — server-to-server Google access with a service account
 * (OAuth 2.0 JWT bearer flow, RS256 signed with Node's crypto: no extra
 * dependency). The key lives only in the GOOGLE_SERVICE_ACCOUNT_JSON
 * environment variable (set by the owner in Railway) and is never logged.
 * Read-only scopes only.
 */

export const GOOGLE_READONLY_SCOPES = ["https://www.googleapis.com/auth/analytics.readonly", "https://www.googleapis.com/auth/webmasters.readonly"];

interface ServiceAccountKey {
  client_email: string;
  private_key: string;
}

let cachedToken: { value: string; expiresAt: number } | null = null;

export function readServiceAccountKey(raw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON): ServiceAccountKey | null {
  if (!raw?.trim()) return null;
  try {
    // Accept the JSON as-is or base64-encoded (easier to paste in some dashboards).
    const text = raw.trim().startsWith("{") ? raw : Buffer.from(raw, "base64").toString("utf8");
    const parsed = JSON.parse(text) as Partial<ServiceAccountKey>;
    if (!parsed.client_email || !parsed.private_key) return null;
    return { client_email: parsed.client_email, private_key: parsed.private_key.replace(/\\n/g, "\n") };
  } catch {
    return null;
  }
}

const base64url = (input: Buffer | string) => Buffer.from(input).toString("base64").replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");

export function signServiceAccountJwt(key: ServiceAccountKey, scopes: string[], nowSeconds = Math.floor(Date.now() / 1000)): string {
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = base64url(JSON.stringify({ iss: key.client_email, scope: scopes.join(" "), aud: "https://oauth2.googleapis.com/token", iat: nowSeconds, exp: nowSeconds + 3600 }));
  const signer = createSign("RSA-SHA256");
  signer.update(`${header}.${claims}`);
  return `${header}.${claims}.${base64url(signer.sign(key.private_key))}`;
}

/** An access token for the read-only scopes, cached until shortly before expiry. */
export async function getGoogleAccessToken(): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) return cachedToken.value;
  const key = readServiceAccountKey();
  if (!key) throw new Error("GOOGLE_SERVICE_ACCOUNT_JSON missing or invalid");
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: signServiceAccountJwt(key, GOOGLE_READONLY_SCOPES) }),
  });
  if (!response.ok) throw new Error(`Google token request failed (${response.status})`);
  const body = (await response.json()) as { access_token: string; expires_in: number };
  cachedToken = { value: body.access_token, expiresAt: Date.now() + body.expires_in * 1000 };
  return body.access_token;
}

export async function googleApiPost<T>(url: string, payload: unknown): Promise<T> {
  const token = await getGoogleAccessToken();
  const response = await fetch(url, { method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    // Google error bodies hold no secrets; keep them short for logs and admin display.
    throw new Error(`Google API ${response.status}: ${detail.slice(0, 200)}`);
  }
  return (await response.json()) as T;
}
