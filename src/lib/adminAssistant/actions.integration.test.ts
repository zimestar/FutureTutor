import "@/test-support/useVerifiedTestDatabase"; // must precede @/lib/db
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { randomUUID } from "crypto";
import { readFileSync } from "node:fs";
import { db } from "@/lib/db";
import { ADMIN_ACTIONS, canRunAction, findAdminAction } from "./actions";

// ADMIN-AI2 — actions prepared by the admin assistant: validation, refusals,
// rights, execution through the real services, and the two permanent limits.

const RUN = randomUUID().slice(0, 8);
let superAdminId = "";
let adminId = "";
let leadId = "";
const ctx = () => ({ adminUserId: superAdminId, role: "SUPER_ADMIN" as const, locale: "fr" as const });

beforeAll(async () => {
  superAdminId = (await db.user.create({ data: { email: `ai2-super-${RUN}@futuretutor.test`, role: "SUPER_ADMIN", name: "Super IA" } })).id;
  adminId = (await db.user.create({ data: { email: `ai2-admin-${RUN}@futuretutor.test`, role: "ADMIN", name: "Admin IA" } })).id;
  leadId = (
    await db.matchingLead.create({
      data: { source: "DIRECTORY_REQUEST", contactName: "Famille Test", contactEmail: `ai2-family-${RUN}@futuretutor.test`, tutoringMode: "ONLINE", subjectSlug: "math" },
    })
  ).id;
});

afterAll(async () => {
  await db.auditLog.deleteMany({ where: { OR: [{ entityId: { in: [leadId, adminId] } }, { actorUserId: { in: [superAdminId, adminId] } }] } });
  await db.matchingLead.deleteMany({ where: { id: leadId } });
  await db.user.deleteMany({ where: { id: { in: [superAdminId, adminId] } } });
});

describe("ADMIN-AI2 — admin assistant actions", () => {
  it("prepares a matching-lead update, executes it through the service, then refuses a closed lead", async () => {
    const action = findAdminAction("prepare_update_matching_lead")!;
    const input = action.input.parse({ leadId, status: "ASSIGNED", assignedTutorName: "Mme Kaur" });
    const prepared = await action.prepare(input, ctx());
    expect(prepared.ok).toBe(true);
    if (prepared.ok) expect(prepared.preview.lines.map((l) => l.value).join(" ")).toContain("Mme Kaur");
    // Preparing changes nothing.
    expect((await db.matchingLead.findUniqueOrThrow({ where: { id: leadId } })).status).toBe("NEW");

    expect(await action.execute(input, ctx())).toContain("Famille Test");
    expect(await db.matchingLead.findUniqueOrThrow({ where: { id: leadId } })).toMatchObject({ status: "ASSIGNED", assignedTutorName: "Mme Kaur", handledByUserId: superAdminId });

    await action.execute(action.input.parse({ leadId, status: "CLOSED" }), ctx());
    expect(await action.prepare(action.input.parse({ leadId, status: "NEW" }), ctx())).toEqual({ ok: false, error: "LEAD_CLOSED_READ_ONLY" });
  });

  it("only emails people known to the platform", async () => {
    const action = findAdminAction("prepare_send_email")!;
    const unknown = action.input.parse({ to: `stranger-${RUN}@example.com`, subject: "Bonjour", body: "Un message de test.", language: "fr" });
    expect(await action.prepare(unknown, ctx())).toEqual({ ok: false, error: "RECIPIENT_NOT_ON_PLATFORM" });
    const family = action.input.parse({ to: `ai2-family-${RUN}@futuretutor.test`, subject: "Votre tuteur", body: "Bonjour,\n\nNous avons trouvé un tuteur.", language: "fr" });
    const prepared = await action.prepare(family, ctx());
    expect(prepared.ok && prepared.preview.email?.subject).toBe("Votre tuteur");
  });

  it("requires a reason for refusals and suspensions, and never lets an admin change themselves", async () => {
    const step = findAdminAction("prepare_tutor_application_step")!;
    expect(step.input.safeParse({ tutorProfileId: "x", step: "reject" }).success).toBe(false);
    expect(step.input.safeParse({ tutorProfileId: "x", step: "approve" }).success).toBe(true);
    const access = findAdminAction("prepare_admin_access")!;
    expect(await access.prepare(access.input.parse({ adminUserId: superAdminId, change: "suspend" }), ctx())).toEqual({ ok: false, error: "CANNOT_CHANGE_YOURSELF" });
    const prepared = await access.prepare(access.input.parse({ adminUserId: adminId, change: "suspend" }), ctx());
    expect(prepared.ok).toBe(true);
  });

  it("checks rights per action: super-admin-only actions are refused to an ADMIN", async () => {
    const yes = async () => true;
    const email = findAdminAction("prepare_send_email")!;
    expect(await canRunAction(email, {}, { id: adminId, role: "ADMIN" }, yes)).toBe(false);
    expect(await canRunAction(email, {}, { id: superAdminId, role: "SUPER_ADMIN" }, yes)).toBe(true);
    const step = findAdminAction("prepare_tutor_application_step")!;
    expect(step.permission({ tutorProfileId: "x", step: "approve" } as never)).toBe("ADMIN_TUTORS_APPROVE");
    expect(step.permission({ tutorProfileId: "x", step: "suspend", reason: "abc" } as never)).toBe("ADMIN_TUTORS_SUSPEND");
  });

  it("keeps the two permanent limits: no money movement, no permanent deletion", () => {
    const names = ADMIN_ACTIONS.map((a) => a.name).join(" ");
    expect(names).not.toMatch(/refund|transfer|payout|charge|price|delete|remove/i);
    const source = readFileSync("src/lib/adminAssistant/actions.ts", "utf8");
    expect(source).not.toMatch(/\.(delete|deleteMany)\(/);
    expect(source).not.toMatch(/from ["'](stripe|@\/services\/stripe[^"']*|@\/services\/payments[^"']*|@\/services\/tutorTransfers|@\/services\/refunds?[^"']*)["']/);
    const route = readFileSync("src/app/api/admin/assistant/actions/[id]/route.ts", "utf8");
    expect(route).toContain(`where: { id, status: "PENDING" }, data: { status: "EXECUTING"`);
  });
});
