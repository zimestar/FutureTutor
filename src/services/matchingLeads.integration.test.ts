import "@/test-support/useVerifiedTestDatabase"; // must precede @/lib/db
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { randomUUID } from "crypto";
import { db } from "@/lib/db";
import { createDirectoryMatchingLead, updateMatchingLead } from "./matchingLeads";
import { buildAdminAlertEmailContent } from "@/lib/email/adminAlertEmailContent";
import { buildMatchingLeadConfirmationEmail } from "@/lib/email/matchingLeadConfirmationEmail";

// MATCHING-LEADS1 — the "I can't find a tutor" form against a real database:
// validation, the lead row, the admin alert outbox and the email content.

const RUN = randomUUID().slice(0, 8);
const leadIds: string[] = [];
let superAdminId = "";

const validInput = () => ({
  requesterRole: "PARENT" as const,
  contactName: "Awa Diallo",
  contactEmail: `Lead-IT-${RUN}-${randomUUID()}@FutureTutor.test`,
  contactPhone: "+1 (780) 555-0123",
  studentName: "Mariam",
  subjectSlug: "math",
  levelSlug: "highSchool" as const,
  tutoringMode: "IN_PERSON" as const,
  city: "Edmonton",
  availability: "Lundi et mercredi après 16 h",
  message: "Examen de Maths 20-1 dans trois semaines.",
  consent: true as const,
});

beforeAll(async () => {
  superAdminId = (await db.user.create({ data: { email: `lead-it-admin-${RUN}@futuretutor.test`, role: "SUPER_ADMIN", preferredLocale: "fr" } })).id;
});

afterAll(async () => {
  await db.adminAlertNotification.deleteMany({ where: { dedupeKey: { in: leadIds.map((id) => `matchingLead:${id}`) } } });
  await db.notification.deleteMany({ where: { OR: leadIds.map((id) => ({ dedupeKey: { startsWith: `admin_alert:matchingLead:${id}:` } })) } });
  await db.auditLog.deleteMany({ where: { entityId: { in: leadIds } } });
  await db.matchingLead.deleteMany({ where: { id: { in: leadIds } } });
  await db.notification.deleteMany({ where: { userId: superAdminId } });
  await db.user.deleteMany({ where: { id: superAdminId } });
});

describe("MATCHING-LEADS1 — directory matching requests", () => {
  it("rejects incomplete requests without storing anything", async () => {
    const before = await db.matchingLead.count();
    const noConsent = await createDirectoryMatchingLead({ ...validInput(), consent: false as unknown as true }, { userId: null, locale: "fr" });
    expect(noConsent).toMatchObject({ ok: false, field: "consent" });
    const noSubject = await createDirectoryMatchingLead({ ...validInput(), subjectSlug: "", subjectText: "" }, { userId: null, locale: "fr" });
    expect(noSubject).toMatchObject({ ok: false, field: "subjectSlug" });
    const inPersonNoCity = await createDirectoryMatchingLead({ ...validInput(), city: "" }, { userId: null, locale: "fr" });
    expect(inPersonNoCity).toMatchObject({ ok: false, field: "city" });
    const badPhone = await createDirectoryMatchingLead({ ...validInput(), contactPhone: "call me maybe" }, { userId: null, locale: "fr" });
    expect(badPhone).toMatchObject({ ok: false, field: "contactPhone" });
    expect(await db.matchingLead.count()).toBe(before);
  });

  it("stores the lead, queues the team alert and lets the team follow it up", async () => {
    const input = validInput();
    const result = await createDirectoryMatchingLead(input, { userId: null, locale: "fr" });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    leadIds.push(result.leadId);

    const lead = await db.matchingLead.findUniqueOrThrow({ where: { id: result.leadId } });
    expect(lead).toMatchObject({
      source: "DIRECTORY_REQUEST",
      status: "NEW",
      contactEmail: input.contactEmail.toLowerCase(),
      subjectSlug: "math",
      tutoringMode: "IN_PERSON",
      city: "Edmonton",
      userId: null,
    });

    const alert = await db.adminAlertNotification.findFirstOrThrow({ where: { dedupeKey: `matchingLead:${lead.id}`, recipientUserId: superAdminId } });
    expect(alert.event).toBe("MATCHING_LEAD_CREATED");
    const detail = alert.contextSnapshot as Record<string, unknown>;
    expect(detail).toMatchObject({ contactName: "Awa Diallo", contactPhone: "+1 (780) 555-0123", adminPath: `/admin/matching-leads/${lead.id}` });

    const email = buildAdminAlertEmailContent({ locale: "fr", event: "MATCHING_LEAD_CREATED", detail, baseUrl: "https://futuretutor.test", tutorProfileId: null });
    expect(email.subject).toContain("Awa Diallo");
    expect(email.text).toContain("Mathématiques");
    expect(email.text).toContain("+1 (780) 555-0123");
    expect(email.text).toContain(`https://futuretutor.test/fr/admin/matching-leads/${lead.id}`);

    expect(await updateMatchingLead(superAdminId, lead.id, { status: "ASSIGNED", adminNote: "Appelée, Mme X disponible", assignedTutorName: "Mme X" })).toEqual({ ok: true });
    const handled = await db.matchingLead.findUniqueOrThrow({ where: { id: lead.id } });
    expect(handled).toMatchObject({ status: "ASSIGNED", assignedTutorName: "Mme X", handledByUserId: superAdminId });
    expect(handled.contactedAt).not.toBeNull();
    expect(handled.closedAt).not.toBeNull();

    // Closing is final: the request becomes read-only, even for a forged submission.
    expect(await updateMatchingLead(superAdminId, lead.id, { status: "CLOSED", adminNote: "Séances commencées", assignedTutorName: "Mme X" })).toEqual({ ok: true });
    expect(await updateMatchingLead(superAdminId, lead.id, { status: "NEW", adminNote: "réouverture", assignedTutorName: "" })).toEqual({ ok: false });
    const closed = await db.matchingLead.findUniqueOrThrow({ where: { id: lead.id } });
    expect(closed).toMatchObject({ status: "CLOSED", adminNote: "Séances commencées", assignedTutorName: "Mme X" });
  });

  it("confirms the request to the family in their language", () => {
    const fr = buildMatchingLeadConfirmationEmail({ locale: "fr", name: "Awa", baseUrl: "https://futuretutor.test" });
    expect(fr.subject).toContain("tuteur");
    expect(fr.text).toContain("24 h");
    expect(fr.text).toContain("Bonjour Awa");
    const en = buildMatchingLeadConfirmationEmail({ locale: "en", name: "<b>Awa</b>", baseUrl: "https://futuretutor.test" });
    expect(en.text).toContain("24 hours");
    expect(en.html).not.toContain("<b>Awa</b>");
  });
});
