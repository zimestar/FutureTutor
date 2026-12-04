import { describe, expect, it } from "vitest";
import { parseWelcomeChatAnswer, welcomeChatSystemPrompt, WELCOME_CHAT_HANDOFF_MARKER } from "./systemPrompt";
import { buildWelcomeChatContactEmail, welcomeChatInbox } from "./contactEmail";

describe("WELCOME-CHAT1 — system prompt", () => {
  it("is built from the published copy, per locale, with only real paths", () => {
    const fr = welcomeChatSystemPrompt("fr");
    expect(fr).toContain("/fr/find-tutors");
    expect(fr).toContain("## FAQ");
    expect(fr).toContain("Comment fonctionne FutureTutor?");
    expect(welcomeChatSystemPrompt("en")).toContain("/en/become-a-tutor");
    expect(fr).not.toContain("/en/find-tutors");
  });

  it("strips the hand-off marker and flags it", () => {
    expect(parseWelcomeChatAnswer(`L'équipe vous répondra.\n${WELCOME_CHAT_HANDOFF_MARKER}`)).toEqual({ text: "L'équipe vous répondra.", handoff: true });
    expect(parseWelcomeChatAnswer("Bonjour")).toEqual({ text: "Bonjour", handoff: false });
  });
});

describe("WELCOME-CHAT1 — team email", () => {
  it("defaults to bonjour@futuretutor.ca", () => {
    expect(welcomeChatInbox()).toBe("bonjour@futuretutor.ca");
  });

  it("escapes visitor text and includes the conversation", () => {
    const email = buildWelcomeChatContactEmail({
      locale: "fr",
      name: "Awa",
      email: "awa@example.com",
      message: "<b>Bonjour</b>",
      intent: "find_tutor",
      page: "/pricing",
      transcript: [{ role: "user", text: "Prix ?" }, { role: "assistant", text: "Affiché avant de payer." }],
    });
    expect(email.subject).toContain("Awa");
    expect(email.html).not.toContain("<b>Bonjour</b>");
    expect(email.html).toContain("&lt;b&gt;Bonjour&lt;/b&gt;");
    expect(email.text).toContain("Ika : Affiché avant de payer.");
    expect(email.text).toContain("Cherche un tuteur");
  });
});
