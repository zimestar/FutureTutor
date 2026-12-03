import { describe, expect, it } from "vitest";
import { buildTutorCeoWelcomeEmailContent } from "./tutorCeoWelcomeEmailContent";
import { tutorProfileUrl, tutorShareLinks } from "@/lib/tutorShare";

const base = { firstName: "Marley", slug: "marley-harmeson", baseUrl: "https://futuretutor.ca", hasPhoto: false, hasAvailability: true, payoutsReady: true };

describe("TUTOR-WELCOME1 CEO welcome letter", () => {
  it("is personal, signed by the CEO and in the tutor's language", () => {
    const en = buildTutorCeoWelcomeEmailContent({ ...base, locale: "en" });
    expect(en.subject).toBe("Welcome to the FutureTutor family, Marley");
    expect(en.html).toContain("Hamed Orou Zime");
    expect(en.html).toContain("CEO, FutureTutor");
    const fr = buildTutorCeoWelcomeEmailContent({ ...base, locale: "fr" });
    expect(fr.subject).toBe("Bienvenue dans la grande famille FutureTutor, Marley");
    expect(fr.html).toContain('lang="fr"');
  });

  it("shows the tutor's share card and share links to the public profile", () => {
    const { html, text } = buildTutorCeoWelcomeEmailContent({ ...base, locale: "en" });
    expect(html).toContain("https://futuretutor.ca/en/tutors/marley-harmeson/opengraph-image");
    expect(html).toContain("facebook.com/sharer/sharer.php");
    expect(html).toContain("wa.me/?text=");
    expect(html).toContain("linkedin.com/sharing/share-offsite");
    expect(text).toContain("https://futuretutor.ca/en/tutors/marley-harmeson?utm_source=email");
  });

  it("lists only what the tutor still has to do", () => {
    const missingPhoto = buildTutorCeoWelcomeEmailContent({ ...base, locale: "en" }).html;
    expect(missingPhoto).toContain("Add a friendly profile photo");
    expect(missingPhoto).not.toContain("Set up your payouts");
    const complete = buildTutorCeoWelcomeEmailContent({ ...base, locale: "en", hasPhoto: true }).html;
    expect(complete).not.toContain("To welcome your first students");
  });

  it("escapes the tutor's name", () => {
    const { html } = buildTutorCeoWelcomeEmailContent({ ...base, locale: "en", firstName: "<b>x</b>" });
    expect(html).not.toContain("<b>x</b>");
    expect(html).toContain("&lt;b&gt;x&lt;/b&gt;");
  });
});

describe("TUTOR-SHARE1 share links", () => {
  it("tags each channel and keeps the clean URL canonical", () => {
    expect(tutorProfileUrl("fr", "a-b")).toBe("https://futuretutor.ca/fr/tutors/a-b");
    expect(tutorProfileUrl("en", "a-b", "whatsapp")).toContain("utm_source=whatsapp&utm_medium=tutor_share");
    const links = tutorShareLinks("en", "a-b", "Hi", "https://staging.futuretutor.ca");
    expect(decodeURIComponent(links.facebook)).toContain("https://staging.futuretutor.ca/en/tutors/a-b?utm_source=facebook");
    expect(decodeURIComponent(links.whatsapp)).toContain("Hi https://staging.futuretutor.ca/en/tutors/a-b?utm_source=whatsapp");
  });
});
