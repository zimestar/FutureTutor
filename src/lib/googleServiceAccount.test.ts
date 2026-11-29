import { describe, expect, it, vi } from "vitest";
import { createVerify, generateKeyPairSync } from "crypto";

vi.mock("server-only", () => ({}));
const { readServiceAccountKey, signServiceAccountJwt, GOOGLE_READONLY_SCOPES } = await import("./googleServiceAccount");

const { privateKey, publicKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
const pem = privateKey.export({ type: "pkcs8", format: "pem" }).toString();
const json = JSON.stringify({ client_email: "bot@example.iam.gserviceaccount.com", private_key: pem.replace(/\n/g, "\\n") });

describe("MARKETING2 — Google service account", () => {
  it("reads the key from raw JSON or base64, and rejects garbage", () => {
    expect(readServiceAccountKey(json)?.client_email).toBe("bot@example.iam.gserviceaccount.com");
    expect(readServiceAccountKey(Buffer.from(json).toString("base64"))?.private_key).toContain("BEGIN PRIVATE KEY");
    expect(readServiceAccountKey("not json")).toBeNull();
    expect(readServiceAccountKey("")).toBeNull();
  });

  it("signs a verifiable RS256 JWT with read-only scopes only", () => {
    const key = readServiceAccountKey(json)!;
    const jwt = signServiceAccountJwt(key, GOOGLE_READONLY_SCOPES, 1_700_000_000);
    const [header, claims, signature] = jwt.split(".");
    const verifier = createVerify("RSA-SHA256");
    verifier.update(`${header}.${claims}`);
    expect(verifier.verify(publicKey, Buffer.from(signature.replace(/-/g, "+").replace(/_/g, "/"), "base64"))).toBe(true);
    const payload = JSON.parse(Buffer.from(claims, "base64").toString());
    expect(payload).toMatchObject({ iss: "bot@example.iam.gserviceaccount.com", aud: "https://oauth2.googleapis.com/token", iat: 1_700_000_000, exp: 1_700_003_600 });
    expect(payload.scope.split(" ").every((s: string) => s.endsWith(".readonly"))).toBe(true);
  });
});
