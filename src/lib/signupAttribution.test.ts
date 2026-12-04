import { describe, expect, it } from "vitest";
import { formatSignupSource, parseSignupSource, serializeSignupSource, signupSourceFromLanding } from "./signupAttribution";

describe("signupSourceFromLanding", () => {
  it("reads and normalizes utm labels", () => {
    const params = new URLSearchParams("utm_source=WhatsApp&utm_medium=social&utm_campaign=recrutement_tuteurs&utm_content=Église St-Albert");
    expect(signupSourceFromLanding(params, "/fr/become-a-tutor")).toEqual({
      source: "whatsapp",
      medium: "social",
      campaign: "recrutement_tuteurs",
      content: "eglise_st-albert",
      landingPath: "/fr/become-a-tutor",
    });
  });

  it("ignores links without utm_source", () => {
    expect(signupSourceFromLanding(new URLSearchParams("utm_campaign=x"), "/fr")).toBeNull();
    expect(signupSourceFromLanding(new URLSearchParams("utm_source=%20%20"), "/fr")).toBeNull();
  });

  it("caps label length", () => {
    const value = signupSourceFromLanding(new URLSearchParams(`utm_source=${"a".repeat(200)}`), "/fr");
    expect(value?.source).toHaveLength(64);
  });
});

describe("cookie round trip", () => {
  it("serializes and parses back", () => {
    const value = signupSourceFromLanding(new URLSearchParams("utm_source=whatsapp&utm_campaign=parents_whatsapp"), "/en/immersion")!;
    expect(parseSignupSource(serializeSignupSource(value))).toEqual(value);
  });

  it("rejects malformed or tampered cookies", () => {
    expect(parseSignupSource(undefined)).toBeNull();
    expect(parseSignupSource("not json")).toBeNull();
    expect(parseSignupSource('{"m":"social"}')).toBeNull();
    expect(parseSignupSource('{"s":"<script>","p":"javascript:alert(1)"}')).toEqual({ source: "script", medium: null, campaign: null, content: null, landingPath: null });
  });
});

describe("formatSignupSource", () => {
  it("joins the known labels", () => {
    expect(formatSignupSource({ source: "whatsapp", campaign: "recrutement_tuteurs", content: null })).toBe("whatsapp · recrutement_tuteurs");
    expect(formatSignupSource({ source: null, campaign: "x", content: null })).toBeNull();
  });
});
