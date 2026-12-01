import "server-only";
import { z } from "zod";
import { db } from "@/lib/db";
import type { AdminPermission, AdminRolePreset } from "@/generated/prisma/enums";
import { updateMatchingLead } from "@/services/matchingLeads";
import {
  approveDocument,
  approveTutor,
  reactivateTutor,
  rejectDocument,
  rejectTutor,
  requestDocumentReplacement,
  requireExam,
  requireInterview,
  requireTraining,
  sendToFinalReview,
  startDocumentReview,
  suspendTutor,
} from "@/services/tutorApplicationWorkflow";
import { reactivateParentAccount, reactivateStudentAccount, suspendParentAccount, suspendStudentAccount } from "@/services/accountSuspension";
import { ADMIN_PERMISSIONS, replaceAdminPermissions } from "@/services/adminPermissions";
import { createAdminInvitation } from "@/services/adminInvitation";
import { sendAdminInvitationEmail } from "@/lib/email/adminInvitationEmail";
import { renderEmailShell } from "@/lib/email/emailShell";
import { resolveSendAdminAlertEmail } from "@/lib/email/sendAdminAlertEmail";
import { resolveBookingEmailBaseUrl } from "@/lib/email/resolveBookingEmailBaseUrl";
import { CAMPAIGN_ACTIONS } from "./campaignAi";

/**
 * ADMIN-AI2 — actions the admin assistant may PREPARE. Nothing here runs when
 * the model calls a tool: `prepare` validates the target and builds the
 * confirmation card; `execute` runs only after the administrator clicks
 * "Confirm" (POST /api/admin/assistant/actions/[id]), through the same
 * services as the dashboard buttons, after a fresh permission check.
 *
 * Permanent limits: no money movement (refunds, transfers, charges) and no
 * permanent deletion — suspensions are reversible, nothing is ever removed.
 */

export type Locale = "fr" | "en";
export interface ActionPreview {
  title: string;
  lines: Array<{ label: string; value: string }>;
  email?: { to: string; subject: string; body: string };
  warning?: string;
}
export interface ActionContext {
  adminUserId: string;
  role: "ADMIN" | "SUPER_ADMIN";
  locale: Locale;
}
type Prepared = { ok: true; preview: ActionPreview } | { ok: false; error: string };

export interface AdminAction<S extends z.ZodTypeAny = z.ZodTypeAny> {
  name: string;
  description: string;
  inputSchema: { type: "object"; properties: Record<string, unknown>; required?: string[] };
  input: S;
  /** Permission(s) needed — computed from the input (e.g. approve vs review). */
  permission: (input: z.infer<S>) => AdminPermission | "SUPER_ADMIN";
  prepare: (input: z.infer<S>, ctx: ActionContext) => Promise<Prepared>;
  /** Returns a short human message describing what was done. */
  execute: (input: z.infer<S>, ctx: ActionContext) => Promise<string>;
}

const L = (locale: Locale, fr: string, en: string) => (locale === "fr" ? fr : en);
const action = <S extends z.ZodTypeAny>(definition: AdminAction<S>) => definition;
const id = z.string().min(1).max(40);
const reason = z.string().trim().min(3).max(1000);

// ── Families to match ────────────────────────────────────────────────────
const leadStatuses = ["NEW", "CONTACTED", "ASSIGNED", "CLOSED"] as const;
const statusLabel: Record<(typeof leadStatuses)[number], [string, string]> = {
  NEW: ["Nouvelle", "New"],
  CONTACTED: ["Contactée", "Contacted"],
  ASSIGNED: ["Tuteur assigné", "Tutor assigned"],
  CLOSED: ["Fermée", "Closed"],
};

// ── Tutor application steps ──────────────────────────────────────────────
const tutorSteps = ["start_document_review", "require_interview", "require_training", "require_exam", "send_to_final_review", "approve", "reject", "suspend", "reactivate"] as const;
type TutorStep = (typeof tutorSteps)[number];
const stepLabel: Record<TutorStep, [string, string]> = {
  start_document_review: ["Commencer l'examen du dossier", "Start the file review"],
  require_interview: ["Passer à l'entretien", "Move to the interview"],
  require_training: ["Débloquer la formation", "Unlock the training"],
  require_exam: ["Débloquer l'examen", "Unlock the exam"],
  send_to_final_review: ["Envoyer en révision finale", "Send to final review"],
  approve: ["Approuver le tuteur (profil public, réservable)", "Approve the tutor (public, bookable)"],
  reject: ["Refuser la candidature", "Reject the application"],
  suspend: ["Suspendre le tuteur", "Suspend the tutor"],
  reactivate: ["Réactiver le tuteur", "Reactivate the tutor"],
};
const stepNeedsReason = (step: TutorStep) => step === "reject" || step === "suspend" || step === "reactivate";

async function tutorName(tutorProfileId: string) {
  const tutor = await db.tutorProfile.findUnique({ where: { id: tutorProfileId }, select: { applicationStatus: true, user: { select: { name: true, email: true } } } });
  return tutor ? { name: tutor.user.name ?? tutor.user.email, email: tutor.user.email, status: tutor.applicationStatus } : null;
}

// ── Emails ───────────────────────────────────────────────────────────────
/** A recipient must be known to the platform: an account or a family that asked for help. */
async function recipientName(email: string): Promise<string | null> {
  const user = await db.user.findUnique({ where: { email }, select: { name: true, deactivatedAt: true } });
  if (user && !user.deactivatedAt) return user.name ?? email;
  const lead = await db.matchingLead.findFirst({ where: { contactEmail: email }, select: { contactName: true }, orderBy: { createdAt: "desc" } });
  return lead?.contactName ?? null;
}

export const ADMIN_ACTIONS = [
  action({
    name: "prepare_update_matching_lead",
    description:
      "Prepare a change to a family-to-match request (status NEW/CONTACTED/ASSIGNED/CLOSED, assigned tutor name, internal note). The admin confirms it on a card. CLOSED is final: the request becomes read-only.",
    inputSchema: {
      type: "object",
      properties: {
        leadId: { type: "string" },
        status: { type: "string", enum: [...leadStatuses] },
        assignedTutorName: { type: "string", description: "Name of the tutor assigned (free text)." },
        adminNote: { type: "string", description: "Internal note (replaces the current note; include the old content if it should be kept)." },
      },
      required: ["leadId"],
    },
    input: z
      .object({ leadId: id, status: z.enum(leadStatuses).optional(), assignedTutorName: z.string().trim().max(120).optional(), adminNote: z.string().trim().max(4000).optional() })
      .strict()
      .refine((v) => v.status || v.assignedTutorName !== undefined || v.adminNote !== undefined, "nothing to change"),
    permission: () => "ADMIN_QUICKMATCH_MANAGE",
    prepare: async (input, { locale }) => {
      const lead = await db.matchingLead.findUnique({ where: { id: input.leadId } });
      if (!lead) return { ok: false, error: "LEAD_NOT_FOUND" };
      if (lead.status === "CLOSED") return { ok: false, error: "LEAD_CLOSED_READ_ONLY" };
      const lines = [{ label: L(locale, "Famille", "Family"), value: `${lead.contactName} (${lead.contactEmail})` }];
      if (input.status) lines.push({ label: L(locale, "Statut", "Status"), value: `${statusLabel[lead.status as keyof typeof statusLabel][locale === "fr" ? 0 : 1]} → ${statusLabel[input.status][locale === "fr" ? 0 : 1]}` });
      if (input.assignedTutorName !== undefined) lines.push({ label: L(locale, "Tuteur assigné", "Assigned tutor"), value: input.assignedTutorName || "—" });
      if (input.adminNote !== undefined) lines.push({ label: L(locale, "Note interne", "Internal note"), value: input.adminNote || "—" });
      return {
        ok: true,
        preview: {
          title: L(locale, "Mettre à jour la demande de jumelage", "Update the matching request"),
          lines,
          warning: input.status === "CLOSED" ? L(locale, "Une demande fermée ne peut plus être modifiée.", "A closed request can no longer be changed.") : undefined,
        },
      };
    },
    execute: async (input, { adminUserId, locale }) => {
      const lead = await db.matchingLead.findUniqueOrThrow({ where: { id: input.leadId } });
      const result = await updateMatchingLead(adminUserId, input.leadId, {
        status: input.status ?? lead.status,
        adminNote: input.adminNote ?? lead.adminNote ?? "",
        assignedTutorName: input.assignedTutorName ?? lead.assignedTutorName ?? "",
      });
      if (!result.ok) throw new Error("LEAD_UPDATE_REFUSED");
      return L(locale, `Demande de ${lead.contactName} mise à jour.`, `${lead.contactName}'s request updated.`);
    },
  }),

  action({
    name: "prepare_send_email",
    description:
      "Prepare an email from FutureTutor to ONE person known to the platform (an account email, or the email of a family that asked for help). Plain text; blank lines separate paragraphs; sign as 'L'équipe FutureTutor'. The admin reads the full email on the card before it is sent. Never include passwords, links to reset accounts, or payment details.",
    inputSchema: {
      type: "object",
      properties: {
        to: { type: "string", description: "Recipient email (must exist on the platform)." },
        subject: { type: "string" },
        body: { type: "string", description: "Plain text, paragraphs separated by blank lines." },
        language: { type: "string", enum: ["fr", "en"] },
      },
      required: ["to", "subject", "body", "language"],
    },
    input: z.object({ to: z.string().trim().toLowerCase().email(), subject: z.string().trim().min(3).max(150), body: z.string().trim().min(10).max(5000), language: z.enum(["fr", "en"]) }).strict(),
    permission: () => "SUPER_ADMIN",
    prepare: async (input, { locale }) => {
      const name = await recipientName(input.to);
      if (!name) return { ok: false, error: "RECIPIENT_NOT_ON_PLATFORM" };
      return {
        ok: true,
        preview: {
          title: L(locale, "Envoyer un courriel", "Send an email"),
          lines: [{ label: L(locale, "À", "To"), value: `${name} <${input.to}>` }],
          email: { to: input.to, subject: input.subject, body: input.body },
        },
      };
    },
    execute: async (input, { locale }) => {
      const baseUrl = resolveBookingEmailBaseUrl() ?? "https://futuretutor.ca";
      const paragraphs = input.body.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
      const fr = input.language === "fr";
      const footer = fr ? "Une question ? Écrivez-nous à support@futuretutor.ca." : "Questions? Write to us at support@futuretutor.ca.";
      const html = renderEmailShell({
        locale: input.language,
        title: input.subject,
        heading: input.subject,
        bodyRows: paragraphs,
        rows: [],
        buttonLabel: fr ? "Ouvrir FutureTutor" : "Open FutureTutor",
        buttonUrl: `${baseUrl}/${input.language}`,
        footer,
      });
      await resolveSendAdminAlertEmail()({ to: input.to, subject: input.subject, html, text: `${input.body}\n\n${footer}` });
      return L(locale, `Courriel envoyé à ${input.to}.`, `Email sent to ${input.to}.`);
    },
  }),

  action({
    name: "prepare_tutor_application_step",
    description:
      "Prepare the next step of a tutor application: start_document_review, require_interview, require_training, require_exam, send_to_final_review, approve, reject, suspend, reactivate. reject/suspend/reactivate need a reason (the candidate may see it). The platform still enforces every rule (e.g. approval needs a passed exam) when the admin confirms.",
    inputSchema: {
      type: "object",
      properties: { tutorProfileId: { type: "string" }, step: { type: "string", enum: [...tutorSteps] }, reason: { type: "string" } },
      required: ["tutorProfileId", "step"],
    },
    input: z.object({ tutorProfileId: id, step: z.enum(tutorSteps), reason: reason.optional() }).strict().refine((v) => !stepNeedsReason(v.step) || Boolean(v.reason), "reason required"),
    permission: ({ step }) => (step === "approve" || step === "reject" ? "ADMIN_TUTORS_APPROVE" : step === "suspend" || step === "reactivate" ? "ADMIN_TUTORS_SUSPEND" : "ADMIN_TUTORS_REVIEW"),
    prepare: async (input, { locale }) => {
      const tutor = await tutorName(input.tutorProfileId);
      if (!tutor) return { ok: false, error: "TUTOR_NOT_FOUND" };
      const lines = [
        { label: L(locale, "Candidat", "Candidate"), value: `${tutor.name} (${tutor.email})` },
        { label: L(locale, "Étape actuelle", "Current stage"), value: tutor.status },
        { label: L(locale, "Action", "Action"), value: stepLabel[input.step][locale === "fr" ? 0 : 1] },
      ];
      if (input.reason) lines.push({ label: L(locale, "Motif", "Reason"), value: input.reason });
      return {
        ok: true,
        preview: {
          title: L(locale, "Faire avancer la candidature", "Move the application forward"),
          lines,
          warning: input.step === "approve" ? L(locale, "Le profil deviendra public et réservable par les familles.", "The profile becomes public and bookable by families.") : undefined,
        },
      };
    },
    execute: async (input, { adminUserId, locale }) => {
      const run: Record<TutorStep, () => Promise<unknown>> = {
        start_document_review: () => startDocumentReview(input.tutorProfileId, adminUserId),
        require_interview: () => requireInterview(input.tutorProfileId, adminUserId),
        require_training: () => requireTraining(input.tutorProfileId, adminUserId),
        require_exam: () => requireExam(input.tutorProfileId, adminUserId),
        send_to_final_review: () => sendToFinalReview(input.tutorProfileId, adminUserId),
        approve: () => approveTutor(input.tutorProfileId, adminUserId),
        reject: () => rejectTutor(input.tutorProfileId, adminUserId, input.reason ?? ""),
        suspend: () => suspendTutor(input.tutorProfileId, adminUserId, input.reason ?? ""),
        reactivate: () => reactivateTutor(input.tutorProfileId, adminUserId, input.reason ?? ""),
      };
      await run[input.step]();
      const tutor = await tutorName(input.tutorProfileId);
      return L(locale, `${tutor?.name ?? "Candidat"} : ${stepLabel[input.step][0].toLowerCase()} — fait (étape : ${tutor?.status}).`, `${tutor?.name ?? "Candidate"}: ${stepLabel[input.step][1].toLowerCase()} — done (stage: ${tutor?.status}).`);
    },
  }),

  action({
    name: "prepare_review_tutor_document",
    description: "Prepare a decision on one tutor document (documentId from get_tutor): approve, reject, or request_replacement (reject/request_replacement need a reason the candidate will see).",
    inputSchema: {
      type: "object",
      properties: { documentId: { type: "string" }, decision: { type: "string", enum: ["approve", "reject", "request_replacement"] }, reason: { type: "string" } },
      required: ["documentId", "decision"],
    },
    input: z.object({ documentId: id, decision: z.enum(["approve", "reject", "request_replacement"]), reason: reason.optional() }).strict().refine((v) => v.decision === "approve" || Boolean(v.reason), "reason required"),
    permission: () => "ADMIN_TUTORS_REVIEW",
    prepare: async (input, { locale }) => {
      const document = await db.tutorDocument.findUnique({ where: { id: input.documentId }, select: { type: true, status: true, originalFileName: true, tutorProfile: { select: { user: { select: { name: true, email: true } } } } } });
      if (!document) return { ok: false, error: "DOCUMENT_NOT_FOUND" };
      const decision = { approve: ["Approuver", "Approve"], reject: ["Refuser", "Reject"], request_replacement: ["Demander un remplacement", "Request a replacement"] }[input.decision];
      const lines = [
        { label: L(locale, "Candidat", "Candidate"), value: document.tutorProfile.user.name ?? document.tutorProfile.user.email },
        { label: L(locale, "Document", "Document"), value: `${document.type} — ${document.originalFileName} (${document.status})` },
        { label: L(locale, "Décision", "Decision"), value: decision[locale === "fr" ? 0 : 1] },
      ];
      if (input.reason) lines.push({ label: L(locale, "Motif", "Reason"), value: input.reason });
      return { ok: true, preview: { title: L(locale, "Décision sur un document", "Document decision"), lines } };
    },
    execute: async (input, { adminUserId, locale }) => {
      if (input.decision === "approve") await approveDocument(input.documentId, adminUserId);
      else if (input.decision === "reject") await rejectDocument(input.documentId, adminUserId, input.reason ?? "");
      else await requestDocumentReplacement(input.documentId, adminUserId, input.reason ?? "");
      return L(locale, "Décision enregistrée sur le document.", "Document decision recorded.");
    },
  }),

  action({
    name: "prepare_account_suspension",
    description:
      "Prepare suspending or reactivating a STUDENT (studentProfileId) or PARENT (parentProfileId) account — reversible, never a deletion. A reason is required. For tutors use prepare_tutor_application_step (suspend/reactivate).",
    inputSchema: {
      type: "object",
      properties: { accountType: { type: "string", enum: ["STUDENT", "PARENT"] }, profileId: { type: "string" }, suspend: { type: "boolean", description: "true = suspend, false = reactivate" }, reason: { type: "string" } },
      required: ["accountType", "profileId", "suspend", "reason"],
    },
    input: z.object({ accountType: z.enum(["STUDENT", "PARENT"]), profileId: id, suspend: z.boolean(), reason }).strict(),
    permission: ({ accountType }) => (accountType === "STUDENT" ? "ADMIN_STUDENTS_SUSPEND" : "ADMIN_GUARDIANS_SUSPEND"),
    prepare: async (input, { locale }) => {
      const profile =
        input.accountType === "STUDENT"
          ? await db.studentProfile.findUnique({ where: { id: input.profileId }, select: { firstName: true, lastName: true } }).then((p) => (p ? `${p.firstName} ${p.lastName}` : null))
          : await db.parentProfile.findUnique({ where: { id: input.profileId }, select: { user: { select: { name: true, email: true } } } }).then((p) => (p ? p.user.name ?? p.user.email : null));
      if (!profile) return { ok: false, error: "ACCOUNT_NOT_FOUND" };
      return {
        ok: true,
        preview: {
          title: input.suspend ? L(locale, "Suspendre un compte", "Suspend an account") : L(locale, "Réactiver un compte", "Reactivate an account"),
          lines: [
            { label: L(locale, "Compte", "Account"), value: `${profile} (${input.accountType === "STUDENT" ? L(locale, "élève", "student") : "parent"})` },
            { label: L(locale, "Motif", "Reason"), value: input.reason },
          ],
          warning: input.suspend ? L(locale, "Réversible : le compte pourra être réactivé.", "Reversible: the account can be reactivated.") : undefined,
        },
      };
    },
    execute: async (input, { adminUserId, locale }) => {
      if (input.accountType === "STUDENT") await (input.suspend ? suspendStudentAccount : reactivateStudentAccount)(input.profileId, adminUserId, input.reason);
      else await (input.suspend ? suspendParentAccount : reactivateParentAccount)(input.profileId, adminUserId, input.reason);
      return input.suspend ? L(locale, "Compte suspendu.", "Account suspended.") : L(locale, "Compte réactivé.", "Account reactivated.");
    },
  }),

  action({
    name: "prepare_invite_admin",
    description:
      "Prepare inviting a new administrator (super administrator only). rolePreset: FULL_ACCESS, OPERATIONS, TUTOR_SUCCESS, FINANCE_READ_ONLY, or CUSTOM with an explicit permissions list. The person receives a 72-hour setup link by email.",
    inputSchema: {
      type: "object",
      properties: {
        firstName: { type: "string" },
        lastName: { type: "string" },
        email: { type: "string" },
        rolePreset: { type: "string", enum: ["FULL_ACCESS", "OPERATIONS", "TUTOR_SUCCESS", "FINANCE_READ_ONLY", "CUSTOM"] },
        permissions: { type: "array", items: { type: "string", enum: [...ADMIN_PERMISSIONS] } },
        language: { type: "string", enum: ["fr", "en"] },
      },
      required: ["firstName", "lastName", "email", "rolePreset", "language"],
    },
    input: z
      .object({
        firstName: z.string().trim().min(1).max(60),
        lastName: z.string().trim().min(1).max(60),
        email: z.string().trim().toLowerCase().email(),
        rolePreset: z.enum(["FULL_ACCESS", "OPERATIONS", "TUTOR_SUCCESS", "FINANCE_READ_ONLY", "CUSTOM"]),
        permissions: z.array(z.enum(ADMIN_PERMISSIONS as unknown as [AdminPermission, ...AdminPermission[]])).max(40).optional(),
        language: z.enum(["fr", "en"]),
      })
      .strict(),
    permission: () => "SUPER_ADMIN",
    prepare: async (input, { locale }) => {
      if (await db.user.findUnique({ where: { email: input.email }, select: { id: true } })) return { ok: false, error: "EMAIL_ALREADY_HAS_ACCOUNT" };
      return {
        ok: true,
        preview: {
          title: L(locale, "Inviter un administrateur", "Invite an administrator"),
          lines: [
            { label: L(locale, "Personne", "Person"), value: `${input.firstName} ${input.lastName} <${input.email}>` },
            { label: L(locale, "Profil d'accès", "Access profile"), value: input.rolePreset + (input.rolePreset === "CUSTOM" ? ` — ${(input.permissions ?? []).join(", ") || "—"}` : "") },
            { label: L(locale, "Langue", "Language"), value: input.language === "fr" ? "Français" : "English" },
          ],
          warning: L(locale, "Un lien de création de compte valable 72 h sera envoyé par courriel.", "A 72-hour account setup link will be emailed."),
        },
      };
    },
    execute: async (input, { adminUserId, locale }) => {
      const { invitation, rawToken } = await createAdminInvitation(db, {
        firstName: input.firstName,
        lastName: input.lastName,
        email: input.email,
        invitedById: adminUserId,
        rolePreset: input.rolePreset as AdminRolePreset,
        permissions: input.permissions ?? [],
      });
      const origin = resolveBookingEmailBaseUrl() ?? "https://futuretutor.ca";
      await sendAdminInvitationEmail({ email: invitation.email, firstName: input.firstName, preset: input.rolePreset, setupUrl: `${origin}/${input.language}/admin/setup/${rawToken}`, locale: input.language });
      return L(locale, `Invitation envoyée à ${invitation.email}.`, `Invitation sent to ${invitation.email}.`);
    },
  }),

  action({
    name: "prepare_admin_access",
    description:
      "Prepare a change to an existing ADMIN (super administrator only): suspend (reversible deactivation), reactivate, or replace their permissions with an explicit list. Never applies to a super administrator or to yourself.",
    inputSchema: {
      type: "object",
      properties: {
        adminUserId: { type: "string" },
        change: { type: "string", enum: ["suspend", "reactivate", "set_permissions"] },
        permissions: { type: "array", items: { type: "string", enum: [...ADMIN_PERMISSIONS] } },
      },
      required: ["adminUserId", "change"],
    },
    input: z
      .object({ adminUserId: id, change: z.enum(["suspend", "reactivate", "set_permissions"]), permissions: z.array(z.enum(ADMIN_PERMISSIONS as unknown as [AdminPermission, ...AdminPermission[]])).max(40).optional() })
      .strict()
      .refine((v) => v.change !== "set_permissions" || Array.isArray(v.permissions), "permissions required"),
    permission: () => "SUPER_ADMIN",
    prepare: async (input, { adminUserId, locale }) => {
      if (input.adminUserId === adminUserId) return { ok: false, error: "CANNOT_CHANGE_YOURSELF" };
      const target = await db.user.findUnique({ where: { id: input.adminUserId }, select: { name: true, email: true, role: true, deactivatedAt: true, adminPermissions: { select: { permission: true } } } });
      if (!target || target.role !== "ADMIN") return { ok: false, error: "TARGET_IS_NOT_AN_ADMIN" };
      const change = { suspend: ["Suspendre l'administrateur (réversible)", "Suspend the administrator (reversible)"], reactivate: ["Réactiver l'administrateur", "Reactivate the administrator"], set_permissions: ["Remplacer ses accès", "Replace their access"] }[input.change];
      const lines = [
        { label: L(locale, "Administrateur", "Administrator"), value: `${target.name ?? ""} <${target.email}>${target.deactivatedAt ? L(locale, " — suspendu", " — suspended") : ""}` },
        { label: L(locale, "Changement", "Change"), value: change[locale === "fr" ? 0 : 1] },
      ];
      if (input.change === "set_permissions") {
        lines.push({ label: L(locale, "Accès actuels", "Current access"), value: target.adminPermissions.map((p) => p.permission).join(", ") || "—" });
        lines.push({ label: L(locale, "Nouveaux accès", "New access"), value: (input.permissions ?? []).join(", ") || "—" });
      }
      return { ok: true, preview: { title: L(locale, "Gérer un administrateur", "Manage an administrator"), lines } };
    },
    execute: async (input, { adminUserId, locale }) => {
      if (input.adminUserId === adminUserId) throw new Error("CANNOT_CHANGE_YOURSELF");
      if (input.change === "set_permissions") {
        await replaceAdminPermissions(input.adminUserId, input.permissions ?? [], adminUserId);
        return L(locale, "Accès mis à jour.", "Access updated.");
      }
      await db.$transaction(async (tx) => {
        const target = await tx.user.findUnique({ where: { id: input.adminUserId }, select: { role: true } });
        if (!target || target.role !== "ADMIN") throw new Error("TARGET_IS_NOT_AN_ADMIN");
        await tx.user.update({ where: { id: input.adminUserId }, data: { deactivatedAt: input.change === "suspend" ? new Date() : null } });
        await tx.auditLog.create({ data: { actorUserId: adminUserId, action: input.change === "suspend" ? "admin.suspended" : "admin.reactivated", entityType: "User", entityId: input.adminUserId, metadata: { via: "admin_assistant" } } });
      });
      return input.change === "suspend" ? L(locale, "Administrateur suspendu.", "Administrator suspended.") : L(locale, "Administrateur réactivé.", "Administrator reactivated.");
    },
  }),
  // CAMPAIGNS2 — email campaigns (drafts and schedules are confirmed by the admin).
  ...CAMPAIGN_ACTIONS,
];

export function findAdminAction(name: string): AdminAction | undefined {
  return ADMIN_ACTIONS.find((candidate) => candidate.name === name) as AdminAction | undefined;
}

/** Fresh permission check for one action input (SUPER_ADMIN holds everything). */
export async function canRunAction(
  definition: AdminAction,
  input: unknown,
  admin: { id: string; role: "ADMIN" | "SUPER_ADMIN" },
  hasPermission: (user: { id: string; role: string }, permission: AdminPermission) => Promise<boolean>
): Promise<boolean> {
  const needed = definition.permission(input as never);
  if (needed === "SUPER_ADMIN") return admin.role === "SUPER_ADMIN";
  return hasPermission(admin, needed);
}
