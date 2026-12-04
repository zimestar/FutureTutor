import "server-only";
import { db } from "@/lib/db";
import type { Prisma } from "@/generated/prisma/client";
import type { MatchingLeadStatus } from "@/generated/prisma/enums";
import { notifyUser } from "@/lib/notify";
import { writeAuditLog } from "@/lib/audit";
import { emitAdminAlert, dispatchAdminAlertsAfterCommit } from "@/services/adminAlerts";
import { createMatchingLeadSchema, updateMatchingLeadSchema, type CreateMatchingLeadInput } from "@/schemas/matchingLeads";

/**
 * MATCHING-LEADS1 — families who could not find a tutor.
 *
 * Two entry points, one outcome: a MatchingLead row plus an admin alert
 * (in-app + email through the AdminAlertNotification outbox, retried by the
 * daily digest cron), so the team can call the family back and assign a
 * tutor by hand.
 *
 *  - recordNoTutorFoundLead runs INSIDE the quick-match transaction that
 *    closes a request to NO_TUTOR_FOUND (quickMatchDispatch.ts), so the lead
 *    commits atomically with the closure. One lead per request (unique).
 *  - createDirectoryMatchingLead serves the public form (signed in or not).
 *
 * Alert recipients: SUPER_ADMINs, ADMINs holding ADMIN_QUICKMATCH_MANAGE and
 * the team mailbox (ADMIN_ALERTS_TEAM_EMAIL).
 */

const ALERT_PERMISSION = "ADMIN_QUICKMATCH_MANAGE" as const;
const MESSAGE_PREVIEW_MAX = 500;

function leadAlertDetail(lead: {
  source: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string | null;
  studentName: string | null;
  subjectSlug: string | null;
  subjectText: string | null;
  levelSlug: string | null;
  tutoringMode: string | null;
  city: string | null;
  province: string | null;
  requestedStartAt: Date | null;
  availability: string | null;
  message: string | null;
}): Prisma.InputJsonObject {
  const detail: Record<string, string> = {
    source: lead.source,
    contactName: lead.contactName,
    contactEmail: lead.contactEmail,
  };
  const optional: Array<[string, string | null]> = [
    ["contactPhone", lead.contactPhone],
    ["studentName", lead.studentName],
    ["subjectSlug", lead.subjectSlug],
    ["subjectText", lead.subjectText],
    ["levelSlug", lead.levelSlug],
    ["tutoringMode", lead.tutoringMode],
    ["city", [lead.city, lead.province].filter(Boolean).join(", ") || null],
    ["requestedStartAt", lead.requestedStartAt?.toISOString() ?? null],
    ["availability", lead.availability?.slice(0, MESSAGE_PREVIEW_MAX) ?? null],
    ["message", lead.message?.slice(0, MESSAGE_PREVIEW_MAX) ?? null],
  ];
  for (const [key, value] of optional) if (value) detail[key] = value;
  return detail;
}

const IN_APP = {
  fr: {
    adminTitle: "Une famille cherche un tuteur",
    adminBody: (name: string) => `${name} n'a pas trouvé de tuteur disponible. Recontactez-la rapidement.`,
    familyTitle: "Notre équipe de jumelage s'en occupe",
    familyBody: "Aucun tuteur n'était disponible pour cette demande. Notre équipe a été alertée et vous recontactera sous 24 h pour vous proposer un tuteur.",
  },
  en: {
    adminTitle: "A family is looking for a tutor",
    adminBody: (name: string) => `${name} could not find an available tutor. Reach out to them quickly.`,
    familyTitle: "Our matching team is on it",
    familyBody: "No tutor was available for this request. Our team has been alerted and will contact you within 24 hours with a tutor.",
  },
} as const;

function copyFor(locale: string | null | undefined) {
  return locale === "en" ? IN_APP.en : IN_APP.fr;
}

/**
 * Called by closeTutoringRequest when a quick-match request ends with no
 * tutor. Never throws for a missing row: the closure must not be blocked by
 * the follow-up bookkeeping.
 */
export async function recordNoTutorFoundLead(tx: Prisma.TransactionClient, tutoringRequestId: string): Promise<void> {
  const request = await tx.tutoringRequest.findUnique({
    where: { id: tutoringRequestId },
    select: {
      id: true,
      tutoringMode: true,
      requestedStartAt: true,
      city: true,
      province: true,
      notes: true,
      createdByUser: { select: { id: true, name: true, email: true, role: true, preferredLocale: true } },
      studentProfile: { select: { firstName: true, lastName: true, userId: true } },
      subject: { select: { slug: true } },
      academicLevel: { select: { slug: true } },
    },
  });
  if (!request) return;

  const existing = await tx.matchingLead.findUnique({ where: { tutoringRequestId }, select: { id: true } });
  if (existing) return;

  const requester = request.createdByUser;
  const isStudentSelf = request.studentProfile.userId === requester.id;
  const studentName = `${request.studentProfile.firstName} ${request.studentProfile.lastName}`.trim();
  const locale = requester.preferredLocale === "en" ? "en" : "fr";

  const lead = await tx.matchingLead.create({
    data: {
      source: "QUICK_MATCH_NO_TUTOR",
      userId: requester.id,
      tutoringRequestId,
      requesterRole: requester.role === "PARENT" ? "PARENT" : "STUDENT",
      contactName: requester.name?.trim() || requester.email,
      contactEmail: requester.email,
      studentName: isStudentSelf ? null : studentName || null,
      subjectSlug: request.subject.slug,
      levelSlug: request.academicLevel?.slug ?? null,
      tutoringMode: request.tutoringMode,
      city: request.city,
      province: request.province,
      requestedStartAt: request.requestedStartAt,
      message: request.notes,
      locale,
    },
  });

  await emitAdminAlert(tx, {
    event: "MATCHING_LEAD_CREATED",
    dedupeKey: `matchingLead:${lead.id}`,
    tutorProfileId: null,
    recipientPermission: ALERT_PERMISSION,
    adminPath: `/admin/matching-leads/${lead.id}`,
    detail: leadAlertDetail(lead),
    inAppTitle: IN_APP.fr.adminTitle,
    inAppBody: IN_APP.fr.adminBody(lead.contactName),
  });

  const copy = copyFor(locale);
  await notifyUser(tx, {
    userId: requester.id,
    type: "matching_lead.received",
    title: copy.familyTitle,
    body: copy.familyBody,
    metadata: { tutoringRequestId },
    dedupeKey: `matching_lead:${lead.id}:received`,
  });

  await writeAuditLog({ action: "matching_lead.created", entityType: "MatchingLead", entityId: lead.id, metadata: { source: lead.source, tutoringRequestId } }, tx);
}

export type CreateDirectoryLeadResult =
  | { ok: true; leadId: string; contactEmail: string; locale: string }
  | { ok: false; reason: "VALIDATION"; field?: string };

/** Public form — a signed-in user or a visitor without an account. */
/** IMMERSION1 — a landing-page campaign and where the visitor came from (UTM), for the marketing report. */
export interface LeadCampaign {
  name: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

export async function createDirectoryMatchingLead(
  input: CreateMatchingLeadInput,
  context: { userId: string | null; locale: string; campaign?: LeadCampaign }
): Promise<CreateDirectoryLeadResult> {
  const parsed = createMatchingLeadSchema.safeParse(input);
  if (!parsed.success) {
    const field = parsed.error.issues[0]?.path[0];
    return { ok: false, reason: "VALIDATION", field: typeof field === "string" ? field : undefined };
  }
  const data = parsed.data;
  const locale = context.locale === "en" ? "en" : "fr";

  const lead = await db.$transaction(async (tx) => {
    const created = await tx.matchingLead.create({
      data: {
        source: "DIRECTORY_REQUEST",
        userId: context.userId,
        requesterRole: data.requesterRole,
        contactName: data.contactName,
        contactEmail: data.contactEmail,
        contactPhone: data.contactPhone ?? null,
        studentName: data.studentName ?? null,
        subjectSlug: data.subjectSlug ?? null,
        subjectText: data.subjectText ?? null,
        levelSlug: data.levelSlug ?? null,
        tutoringMode: data.tutoringMode,
        city: data.city ?? null,
        availability: data.availability ?? null,
        // The team reads the campaign first when calling the family back.
        message: context.campaign
          ? [`[${context.campaign.name}${context.campaign.utmSource ? ` · ${context.campaign.utmSource}` : ""}]`, data.message].filter(Boolean).join("\n")
          : (data.message ?? null),
        locale,
      },
    });
    await emitAdminAlert(tx, {
      event: "MATCHING_LEAD_CREATED",
      dedupeKey: `matchingLead:${created.id}`,
      tutorProfileId: null,
      recipientPermission: ALERT_PERMISSION,
      adminPath: `/admin/matching-leads/${created.id}`,
      detail: leadAlertDetail(created),
      inAppTitle: IN_APP.fr.adminTitle,
      inAppBody: IN_APP.fr.adminBody(created.contactName),
    });
    await writeAuditLog({ actorUserId: context.userId, action: "matching_lead.created", entityType: "MatchingLead", entityId: created.id, metadata: { source: created.source, ...(context.campaign ? { campaign: context.campaign.name, utmSource: context.campaign.utmSource ?? null, utmMedium: context.campaign.utmMedium ?? null, utmCampaign: context.campaign.utmCampaign ?? null } : {}) } }, tx);
    return created;
  });

  await dispatchAdminAlertsAfterCommit();
  return { ok: true, leadId: lead.id, contactEmail: lead.contactEmail, locale };
}

export async function listMatchingLeads(status?: MatchingLeadStatus) {
  return db.matchingLead.findMany({
    where: status ? { status } : {},
    orderBy: { createdAt: "desc" },
    take: 200,
  });
}

export async function getMatchingLead(id: string) {
  return db.matchingLead.findUnique({ where: { id } });
}

export async function countOpenMatchingLeads(): Promise<number> {
  return db.matchingLead.count({ where: { status: { in: ["NEW", "CONTACTED"] } } });
}

export async function updateMatchingLead(
  adminUserId: string,
  id: string,
  input: { status: string; adminNote: string; assignedTutorName: string }
): Promise<{ ok: boolean }> {
  const parsed = updateMatchingLeadSchema.safeParse(input);
  if (!parsed.success) return { ok: false };
  const current = await db.matchingLead.findUnique({ where: { id }, select: { status: true, contactedAt: true, closedAt: true } });
  if (!current) return { ok: false };
  // A closed request is final: read-only, whatever the form submits.
  if (current.status === "CLOSED") return { ok: false };
  const now = new Date();
  const { status, adminNote, assignedTutorName } = parsed.data;

  await db.$transaction(async (tx) => {
    await tx.matchingLead.update({
      where: { id },
      data: {
        status,
        adminNote: adminNote ?? null,
        assignedTutorName: assignedTutorName ?? null,
        handledByUserId: adminUserId,
        contactedAt: status !== "NEW" ? current.contactedAt ?? now : current.contactedAt,
        closedAt: status === "CLOSED" || status === "ASSIGNED" ? current.closedAt ?? now : null,
      },
    });
    if (current.status !== status) {
      await writeAuditLog({ actorUserId: adminUserId, action: "matching_lead.status_changed", entityType: "MatchingLead", entityId: id, metadata: { from: current.status, to: status } }, tx);
    }
  });
  return { ok: true };
}
