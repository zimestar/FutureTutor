import { describe, expect, it } from "vitest";
import { localizeNotification, localizeNotificationSentence, notificationCategory } from "./notificationLocalization";
import { toNotificationDto } from "./notificationPresentation";

// NOTIF-I18N1 — notifications are shown in the reader's language, whatever
// language the producer stored them in.

/** Currency formatting uses a non-breaking space before "$" (correct French typography). */
const plain = (text: string) => text.replace(/[  ]/g, " ");

describe("NOTIF-I18N1 — notification language", () => {
  it("translates exact sentences both ways", () => {
    expect(localizeNotificationSentence("Booking confirmed", "fr")).toBe("Réservation confirmée");
    expect(localizeNotificationSentence("Réservation confirmée", "en")).toBe("Booking confirmed");
    expect(localizeNotificationSentence("Une famille cherche un tuteur", "en")).toBe("A family is looking for a tutor");
    expect(localizeNotificationSentence("Booking confirmed", "en")).toBe("Booking confirmed");
  });

  it("translates sentences carrying names, amounts and reasons", () => {
    expect(plain(localizeNotificationSentence("Your refund of 46.00 CAD has been initiated. Your bank may take several business days to process it.", "fr"))).toBe(
      "Votre remboursement de 46,00 $ a été lancé. Votre banque peut prendre quelques jours ouvrables pour le traiter."
    );
    expect(plain(localizeNotificationSentence("28.00 CAD has been sent to your account.", "fr"))).toBe("28,00 $ a été envoyé sur votre compte.");
    expect(localizeNotificationSentence("Your diploma was not accepted. Reason: Illisible", "fr")).toBe("Votre document : diplôme n'a pas été accepté. Motif : Illisible");
    expect(localizeNotificationSentence("Awa Diallo submitted an application. Their documents are ready for review.", "fr")).toBe(
      "Awa Diallo a soumis une candidature. Ses documents sont prêts à être examinés."
    );
    expect(localizeNotificationSentence("Nouveau message de Mme Kaur", "en")).toBe("New message from Mme Kaur");
    expect(localizeNotificationSentence("Awa Diallo n'a pas trouvé de tuteur disponible. Recontactez-la rapidement.", "en")).toBe("Awa Diallo could not find an available tutor. Reach out to them quickly.");
  });

  it("keeps unknown text as stored (never breaks a new producer)", () => {
    expect(localizeNotificationSentence("Something brand new", "fr")).toBe("Something brand new");
    expect(localizeNotification({ title: "Payout sent", body: "Hello" }, "fr")).toEqual({ title: "Versement envoyé", body: "Hello" });
  });

  it("the DTO is translated for the reader and carries its visual family", () => {
    const dto = toNotificationDto(
      { id: "n1", type: "payment.refund_initiated", title: "Refund initiated", body: "x", readAt: null, createdAt: new Date("2026-11-29T10:00:00Z"), metadata: { bookingId: "b1" } },
      "fr"
    );
    expect(dto).toMatchObject({ title: "Remboursement lancé", category: "refund", href: "/session/b1" });
    expect(notificationCategory("message.new")).toBe("message");
    expect(notificationCategory("tutor_transfer.completed")).toBe("payout");
    expect(notificationCategory("admin_alert.matching_lead_created")).toBe("alert");
    expect(notificationCategory("unknown.thing")).toBe("other");
  });
});
