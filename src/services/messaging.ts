import "server-only";
import { db } from "@/lib/db";
import { schedulePushDispatch } from "@/lib/notify";
import { Prisma } from "@/generated/prisma/client";
import {
  canParticipateInTutoringConversation,
  canReadConversation,
  canSendConversationMessage,
  hasEligibleTutoringRelationship,
  resolveParticipantRole,
  type MessagingAuthorizationClient,
} from "@/services/messagingAuthorization";
import { clientMessageIdSchema, messageBodySchema } from "@/schemas/messaging";

/**
 * MESSAGING-MVP1A — the domain service. Every entry point re-authorizes via
 * messagingAuthorization.ts on every call (never trusts a prior check, a
 * ConversationParticipant row, or anything supplied by the client beyond an
 * id used purely as a lookup key). No Notification row is ever written here
 * — that integration is explicitly MESSAGING-MVP1C's scope, not this one's.
 */

const MESSAGE_PAGE_LIMIT = 50;

// ---------------------------------------------------------------------------
// Conversation get-or-create
// ---------------------------------------------------------------------------

/**
 * Race-safe idempotent get-or-create for one (studentProfileId,
 * tutorProfileId) pair, mirroring the established
 * getOrCreatePaymentForQuote/TutorTransfer.tutorEarningId-unique pattern
 * already used twice elsewhere in this codebase: the DB's own
 * @@unique([studentProfileId, tutorProfileId]) constraint is the actual
 * concurrency guard, not a find-then-create check on its own. Does NOT
 * itself authorize anything — callers (ensureConversationAccess below) are
 * responsible for confirming the actor may legitimately access this pair
 * before calling this.
 */
async function getOrCreateConversationForRelationship(
  client: MessagingAuthorizationClient,
  studentProfileId: string,
  tutorProfileId: string
): Promise<{ id: string }> {
  const existing = await client.conversation.findUnique({
    where: { studentProfileId_tutorProfileId: { studentProfileId, tutorProfileId } },
    select: { id: true },
  });
  if (existing) return existing;

  try {
    return await client.conversation.create({
      data: { studentProfileId, tutorProfileId },
      select: { id: true },
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      // Lost a concurrent create race — the other caller's row is now
      // authoritative; the unique constraint is what actually prevented a
      // duplicate, this is just re-reading its result.
      return client.conversation.findUniqueOrThrow({
        where: { studentProfileId_tutorProfileId: { studentProfileId, tutorProfileId } },
        select: { id: true },
      });
    }
    throw error;
  }
}

/** Idempotent self-heal: ensures the CURRENT actor (already authorized by
 * the caller) has a ConversationParticipant row, creating one with the
 * correct role if absent. Never touches any other user's row. This is a
 * convenience for the unread model / future "who's in this thread" UI, not
 * an authorization mechanism — see messagingAuthorization.ts's own doc
 * comment for why participant rows are never trusted for access control. */
async function ensureOwnParticipantRow(
  client: MessagingAuthorizationClient,
  conversationId: string,
  actorUserId: string,
  studentProfileId: string,
  tutorProfileId: string
): Promise<void> {
  const role = await resolveParticipantRole(client, actorUserId, { conversationId, studentProfileId, tutorProfileId });
  if (!role) return; // defensive — caller should already have confirmed authorization
  await client.conversationParticipant.upsert({
    where: { conversationId_userId: { conversationId, userId: actorUserId } },
    create: { conversationId, userId: actorUserId, role },
    update: {},
  });
}

export type EnsureConversationAccessResult =
  | { ok: true; conversationId: string }
  | { ok: false; reason: "NOT_AUTHORIZED" | "NO_ELIGIBLE_RELATIONSHIP" };

/**
 * The entry point a future UI calls to obtain a conversationId for a given
 * (studentProfileId, tutorProfileId) pair — authorizes the actor FIRST
 * (never materializes a conversation for a pair the actor has no
 * legitimate relation to, even though the row itself carries no directly
 * sensitive data), then lazily gets-or-creates it, then self-heals the
 * actor's own participant row. Every subsequent read/send call operates
 * purely off the returned conversationId, per the design report's
 * "Given conversationId" authorization contract.
 */
export async function ensureConversationAccess(
  actorUserId: string,
  studentProfileId: string,
  tutorProfileId: string
): Promise<EnsureConversationAccessResult> {
  const tutorProfile = await db.tutorProfile.findUnique({ where: { id: tutorProfileId }, select: { userId: true } });
  const isTutor = tutorProfile?.userId === actorUserId;

  const authorized = isTutor || (await canParticipateInTutoringConversation(db, actorUserId, studentProfileId));
  if (!authorized) return { ok: false, reason: "NOT_AUTHORIZED" };

  const eligible = await hasEligibleTutoringRelationship(db, studentProfileId, tutorProfileId);
  if (!eligible) return { ok: false, reason: "NO_ELIGIBLE_RELATIONSHIP" };

  const conversation = await getOrCreateConversationForRelationship(db, studentProfileId, tutorProfileId);
  await ensureOwnParticipantRow(db, conversation.id, actorUserId, studentProfileId, tutorProfileId);
  return { ok: true, conversationId: conversation.id };
}

// ---------------------------------------------------------------------------
// Send
// ---------------------------------------------------------------------------

export type SendMessageResult =
  | { ok: true; message: { id: string; conversationId: string; senderUserId: string; body: string; createdAt: Date } }
  | {
      ok: false;
      reason:
        | "VALIDATION"
        | "CONVERSATION_NOT_FOUND"
        | "NOT_AUTHORIZED"
        | "ACTOR_SUSPENDED"
        | "TUTOR_NOT_APPROVED"
        | "OUTSIDE_COMMUNICATION_WINDOW"
        | "IDEMPOTENCY_CONFLICT";
    };

/**
 * senderUserId is ALWAYS the authenticated caller's own id — never accepted
 * as a parameter from a request body, closing the forged-sender threat by
 * construction (there is no parameter here through which a caller could
 * even attempt to supply a different one).
 *
 * MESSAGING-DUPLICATE-SEND-FIX1 — clientMessageId is a client-generated
 * idempotency token for one logical send attempt (never trusted for
 * authorization; see the Message.clientMessageId schema doc comment). This
 * function is idempotent for (conversationId, actorUserId, clientMessageId):
 * a retried call with the same key and the same body returns the
 * already-persisted Message rather than creating a second row; a retry with
 * the same key but a DIFFERENT body is rejected outright — the key binds to
 * the original logical payload, so altered content is never silently
 * accepted as if it were the same send. Two genuinely separate calls with
 * the same body but DIFFERENT keys both persist — identical text is never,
 * by itself, treated as a duplicate.
 */
export async function sendMessage(
  actorUserId: string,
  conversationId: string,
  rawBody: string,
  clientMessageId: string
): Promise<SendMessageResult> {
  const parsedBody = messageBodySchema.safeParse(rawBody);
  if (!parsedBody.success) return { ok: false, reason: "VALIDATION" };
  const body = parsedBody.data;

  const parsedClientMessageId = clientMessageIdSchema.safeParse(clientMessageId);
  if (!parsedClientMessageId.success) return { ok: false, reason: "VALIDATION" };
  const idempotencyKey = parsedClientMessageId.data;

  const eligibility = await canSendConversationMessage(db, actorUserId, conversationId);
  if (!eligibility.ok) {
    return { ok: false, reason: eligibility.reason ?? "NOT_AUTHORIZED" };
  }

  const conversation = await db.conversation.findUniqueOrThrow({
    where: { id: conversationId },
    select: { studentProfileId: true, tutorProfileId: true },
  });

  const now = new Date();
  let wasNewlyCreated = true;
  let message: { id: string; conversationId: string; senderUserId: string; body: string; createdAt: Date };
  try {
    message = await db.$transaction(async (tx) => {
      const created = await tx.message.create({
        data: { conversationId, senderUserId: actorUserId, body, clientMessageId: idempotencyKey },
      });
      await tx.conversation.update({ where: { id: conversationId }, data: { lastMessageAt: now } });
      // Sending implies having read up to this point — keeps the sender's own
      // unread count correct without a separate client round-trip.
      const role = await resolveParticipantRole(tx, actorUserId, {
        conversationId,
        studentProfileId: conversation.studentProfileId,
        tutorProfileId: conversation.tutorProfileId,
      });
      if (role) {
        await tx.conversationParticipant.upsert({
          where: { conversationId_userId: { conversationId, userId: actorUserId } },
          create: { conversationId, userId: actorUserId, role, lastReadAt: now },
          update: { lastReadAt: now },
        });
      }
      return created;
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      // Same (conversationId, senderUserId, clientMessageId) already exists —
      // a retried/duplicated logical send, not a new message. The DB unique
      // constraint is the actual concurrency guard (mirrors
      // getOrCreateConversationForRelationship's own established pattern
      // above); this just re-reads its authoritative result.
      const existing = await db.message.findUniqueOrThrow({
        where: {
          conversationId_senderUserId_clientMessageId: { conversationId, senderUserId: actorUserId, clientMessageId: idempotencyKey },
        },
      });
      if (existing.body !== body) {
        return { ok: false, reason: "IDEMPOTENCY_CONFLICT" };
      }
      wasNewlyCreated = false;
      message = existing;
    } else {
      throw error;
    }
  }

  // Notification side effects run strictly AFTER the Message transaction
  // has committed, are wrapped so they can never surface a failure to this
  // function's caller, and fire ONLY for a genuinely new Message — an
  // idempotent retry that resolved to an already-existing row must never
  // bump/recreate a collapsed notification a second time. See
  // notifyMessageRecipients' own doc comment for the full design.
  if (wasNewlyCreated) {
    await notifyMessageRecipients(conversationId, actorUserId).catch(() => {});
  }

  return { ok: true, message };
}

// ---------------------------------------------------------------------------
// MESSAGING-MVP1C — new-message Notification Center integration.
//
// Recipients are derived from the SAME authoritative party directory
// getConversationParties already uses for thread display names (never from
// ConversationParticipant rows, never from stale membership) — this is what
// makes "notify every currently-authorized OTHER participant" automatically
// correct: a REVOKED guardian's userId is already absent from that map, and
// a GUARDIAN_MANAGED student's own userId was never in it to begin with.
//
// Burst collapsing: reuses (does not replace) the existing Notification
// model — no schema change was needed. For a given (recipientUserId,
// conversationId), an already-unread message.new Notification is UPDATED
// in place (new title/body, createdAt bumped to now so it correctly
// re-sorts to the top of a chronological list) rather than a second row
// being inserted; only when no unread row exists yet is a new one created.
// This intentionally reuses Notification.createdAt as a plain writable
// column — nothing elsewhere in this codebase treats a Notification row's
// createdAt as an immutable historical fact the way AuditLog.createdAt is
// (AuditLog remains the actual immutable audit trail; Notification has
// always been a mutable-by-mark-read inbox item, and this collapse
// behavior is a small, consistent extension of that, not a new global
// semantic). A benign, accepted race exists if two messages from the same
// sender in the same conversation are sent at truly the same instant
// (extremely unlikely given messages are sent sequentially, awaited one at
// a time) — worst case is two rows instead of one, never a correctness or
// privacy issue.
// ---------------------------------------------------------------------------

const MESSAGE_NOTIFICATION_TYPE = "message.new";

const MESSAGE_NOTIFICATION_COPY: Record<"en" | "fr", { title: (sender: string) => string; body: (student: string, tutor: string) => string }> = {
  en: {
    title: (sender) => `New message from ${sender}`,
    body: (student, tutor) => `${student}'s tutoring with ${tutor}`,
  },
  fr: {
    title: (sender) => `Nouveau message de ${sender}`,
    body: (student, tutor) => `Tutorat de ${student} avec ${tutor}`,
  },
};

/** TutorProfile has no locale field anywhere in the schema — established
 * convention (sessionNotifications.ts): a tutor recipient always gets "en".
 * A student/guardian recipient's own preferredLanguage is authoritative. */
async function resolveMessageRecipientLocale(
  recipientUserId: string,
  role: "TUTOR" | "GUARDIAN" | "STUDENT",
  studentProfileId: string
): Promise<"en" | "fr"> {
  if (role === "TUTOR") return "en";
  if (role === "STUDENT") {
    const student = await db.studentProfile.findUnique({ where: { id: studentProfileId }, select: { preferredLanguage: true } });
    return student?.preferredLanguage === "fr" ? "fr" : "en";
  }
  const guardian = await db.parentProfile.findUnique({ where: { userId: recipientUserId }, select: { preferredLanguage: true } });
  return guardian?.preferredLanguage === "fr" ? "fr" : "en";
}

async function upsertMessageNotification(recipientUserId: string, conversationId: string, title: string, body: string): Promise<void> {
  const existing = await db.notification.findFirst({
    where: {
      userId: recipientUserId,
      type: MESSAGE_NOTIFICATION_TYPE,
      readAt: null,
      metadata: { path: ["conversationId"], equals: conversationId },
    },
    select: { id: true, pushedAt: true },
  });

  if (existing) {
    // PUSH1 — a new message in a thread already notified re-pushes at most
    // every 2 minutes (one phone buzz per burst of messages, not per message).
    const repush = !existing.pushedAt || Date.now() - existing.pushedAt.getTime() > 2 * 60 * 1000;
    await db.notification.update({ where: { id: existing.id }, data: { title, body, createdAt: new Date(), ...(repush ? { pushedAt: null } : {}) } });
    if (repush) schedulePushDispatch();
    return;
  }

  await db.notification.create({
    data: {
      userId: recipientUserId,
      type: MESSAGE_NOTIFICATION_TYPE,
      title,
      body,
      channel: "IN_APP",
      metadata: { conversationId },
    },
  });
  schedulePushDispatch();
}

async function notifyMessageRecipients(conversationId: string, senderUserId: string): Promise<void> {
  const parties = await getConversationParties(senderUserId, conversationId);
  if (!parties) return; // defensive — the sender was already authorized to send

  const senderName = parties.names[senderUserId] ?? "";
  const recipientUserIds = Object.keys(parties.names).filter((id) => id !== senderUserId);

  for (const recipientUserId of recipientUserIds) {
    const role = await resolveParticipantRole(db, recipientUserId, {
      conversationId,
      studentProfileId: parties.studentProfileId,
      tutorProfileId: parties.tutorProfileId,
    });
    if (!role) continue; // defensive — every key in parties.names should always resolve a role

    const locale = await resolveMessageRecipientLocale(recipientUserId, role, parties.studentProfileId);
    const copy = MESSAGE_NOTIFICATION_COPY[locale];
    await upsertMessageNotification(recipientUserId, conversationId, copy.title(senderName), copy.body(parties.studentFirstName, parties.tutorFirstName));
  }
}

/** Marks any unread message.new Notification for this (user, conversation)
 * pair as read — called from markConversationRead so the bell never shows
 * a stale "new message" notification for a thread the user just opened.
 * Idempotent (guarded on readAt: null) and scoped entirely to the caller's
 * own userId. Best-effort: never allowed to fail the primary mark-read
 * operation it's attached to. */
async function markMessageNotificationsRead(userId: string, conversationId: string): Promise<void> {
  await db.notification.updateMany({
    where: {
      userId,
      type: MESSAGE_NOTIFICATION_TYPE,
      readAt: null,
      metadata: { path: ["conversationId"], equals: conversationId },
    },
    data: { readAt: new Date() },
  });
}

// ---------------------------------------------------------------------------
// Read / pagination
// ---------------------------------------------------------------------------

export interface ConversationMessagePage {
  items: Array<{ id: string; senderUserId: string; body: string; createdAt: Date }>;
  nextCursor: string | null;
}

export type ListMessagesResult = { ok: true; page: ConversationMessagePage } | { ok: false; reason: "NOT_AUTHORIZED" };

/**
 * Newest-first, cursor-paginated, always bounded (take: limit + 1 to detect
 * a next page) — mirrors the established cursor-pagination convention used
 * throughout this codebase (notifications, payment history). No caller can
 * ever trigger an unbounded query.
 */
export async function listConversationMessages(
  actorUserId: string,
  conversationId: string,
  cursor?: string | null
): Promise<ListMessagesResult> {
  const authorized = await canReadConversation(db, actorUserId, conversationId);
  if (!authorized) return { ok: false, reason: "NOT_AUTHORIZED" };

  const rows = await db.message.findMany({
    where: { conversationId },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    take: MESSAGE_PAGE_LIMIT + 1,
    ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
    select: { id: true, senderUserId: true, body: true, createdAt: true },
  });

  const hasMore = rows.length > MESSAGE_PAGE_LIMIT;
  const page = hasMore ? rows.slice(0, MESSAGE_PAGE_LIMIT) : rows;

  return {
    ok: true,
    page: { items: page, nextCursor: hasMore ? page[page.length - 1]!.id : null },
  };
}

export type ListNewerMessagesResult =
  | { ok: true; items: Array<{ id: string; senderUserId: string; body: string; createdAt: Date }> }
  | { ok: false; reason: "NOT_AUTHORIZED" };

/**
 * Powers polling: every message strictly newer than `afterCreatedAt`,
 * ascending, bounded at MESSAGE_PAGE_LIMIT. No cursor/nextCursor — a
 * 5-10s poll interval means a burst large enough to hit the bound would be
 * exceptional, and the UI simply polls again immediately after, rather
 * than this function pretending to support unbounded catch-up in one call.
 */
export async function listNewerMessages(
  actorUserId: string,
  conversationId: string,
  afterCreatedAt: Date
): Promise<ListNewerMessagesResult> {
  const authorized = await canReadConversation(db, actorUserId, conversationId);
  if (!authorized) return { ok: false, reason: "NOT_AUTHORIZED" };

  const items = await db.message.findMany({
    where: { conversationId, createdAt: { gt: afterCreatedAt } },
    orderBy: [{ createdAt: "asc" }, { id: "asc" }],
    take: MESSAGE_PAGE_LIMIT,
    select: { id: true, senderUserId: true, body: true, createdAt: true },
  });

  return { ok: true, items };
}

// ---------------------------------------------------------------------------
// Mark read
// ---------------------------------------------------------------------------

export type MarkReadResult = { ok: true } | { ok: false; reason: "NOT_AUTHORIZED" };

/**
 * Updates ONLY the authenticated caller's own ConversationParticipant row
 * — the WHERE clause is keyed on (conversationId, actorUserId), never on a
 * client-supplied participant/user id, exactly mirroring
 * markNotificationReadAction's own "ownership is baked into the WHERE
 * clause" precedent. Idempotent: calling it repeatedly just re-sets
 * lastReadAt to the current time, never errors, never creates a duplicate
 * row (guarded by the same upsert + unique constraint as everywhere else
 * in this file).
 */
// ---------------------------------------------------------------------------
// Conversation list — lazy relationship discovery
// ---------------------------------------------------------------------------

export interface ConversationSessionContext {
  kind: "upcoming" | "recent" | "none";
  bookingId: string | null;
  subjectSlug: string | null;
  startAt: Date | null;
  endAt: Date | null;
  timezone: string | null;
}

/** The most relevant CONFIRMED booking for a (student, tutor) pair, for
 * display context only — never assumes one booking per conversation.
 * Prefers the nearest upcoming/in-progress booking; falls back to the most
 * recently ended one. No relation to the 30-day send window (a purely
 * display-oriented lookup, re-run fresh every call). */
async function resolveSessionContext(
  studentProfileId: string,
  tutorProfileId: string,
  now: Date
): Promise<ConversationSessionContext> {
  const select = {
    id: true,
    subject: { select: { slug: true } },
    startAt: true,
    endAt: true,
    timezone: true,
  } as const;

  const upcoming = await db.booking.findFirst({
    where: { studentProfileId, tutorProfileId, status: "CONFIRMED", endAt: { gte: now } },
    orderBy: { startAt: "asc" },
    select,
  });
  if (upcoming) return { kind: "upcoming", bookingId: upcoming.id, subjectSlug: upcoming.subject.slug, startAt: upcoming.startAt, endAt: upcoming.endAt, timezone: upcoming.timezone };

  const recent = await db.booking.findFirst({
    where: { studentProfileId, tutorProfileId, status: "CONFIRMED", endAt: { lt: now } },
    orderBy: { endAt: "desc" },
    select,
  });
  if (recent) return { kind: "recent", bookingId: recent.id, subjectSlug: recent.subject.slug, startAt: recent.startAt, endAt: recent.endAt, timezone: recent.timezone };

  return { kind: "none", bookingId: null, subjectSlug: null, startAt: null, endAt: null, timezone: null };
}

/** Unread = messages newer than the actor's own lastReadAt, excluding the
 * actor's own messages. A plain count query per conversation — deliberately
 * NOT a MessageReceipt table (see the design report): at this app's actual
 * per-user conversation-list scale (a handful of relationships), one count
 * query per row is cheap and exact; a disproportionately-larger scale would
 * warrant revisiting this, not V1. */
async function resolveUnreadCount(client: MessagingAuthorizationClient, conversationId: string, actorUserId: string): Promise<number> {
  const participant = await client.conversationParticipant.findUnique({
    where: { conversationId_userId: { conversationId, userId: actorUserId } },
    select: { lastReadAt: true },
  });
  return client.message.count({
    where: {
      conversationId,
      senderUserId: { not: actorUserId },
      createdAt: { gt: participant?.lastReadAt ?? new Date(0) },
    },
  });
}

export interface ConversationSummary {
  id: string;
  studentProfileId: string;
  tutorProfileId: string;
  studentFirstName: string;
  tutorFirstName: string;
  /** Every currently-ACTIVE guardian's first name, for the tutor's own list
   * view ("student name + guardian context where appropriate" — design
   * report). Empty for a SELF_MANAGED student. */
  guardianFirstNames: string[];
  lastMessageAt: Date | null;
  lastMessagePreview: string | null;
  unreadCount: number;
  sessionContext: ConversationSessionContext;
}

/** Every (studentProfileId, tutorProfileId) pair this actor could
 * legitimately have a conversation for, derived from their own CONFIRMED
 * bookings — a discovery convenience only. Every pair returned here is
 * still re-authorized via ensureConversationAccess before anything is
 * created or returned to the caller (see listMyConversations below); this
 * function itself grants nothing. A user can appear in more than one branch
 * (e.g. a tutor who is also a parent) — not mutually exclusive. */
async function resolveEligiblePairsForActor(actorUserId: string): Promise<Array<{ studentProfileId: string; tutorProfileId: string }>> {
  const pairs: Array<{ studentProfileId: string; tutorProfileId: string }> = [];

  const tutorProfile = await db.tutorProfile.findUnique({ where: { userId: actorUserId }, select: { id: true } });
  if (tutorProfile) {
    const rows = await db.booking.findMany({
      where: { tutorProfileId: tutorProfile.id, status: "CONFIRMED" },
      distinct: ["studentProfileId"],
      select: { studentProfileId: true },
    });
    for (const row of rows) pairs.push({ studentProfileId: row.studentProfileId, tutorProfileId: tutorProfile.id });
  }

  const studentProfile = await db.studentProfile.findUnique({ where: { userId: actorUserId }, select: { id: true, managementMode: true } });
  if (studentProfile?.managementMode === "SELF_MANAGED") {
    const rows = await db.booking.findMany({
      where: { studentProfileId: studentProfile.id, status: "CONFIRMED" },
      distinct: ["tutorProfileId"],
      select: { tutorProfileId: true },
    });
    for (const row of rows) pairs.push({ studentProfileId: studentProfile.id, tutorProfileId: row.tutorProfileId });
  }

  const parentProfile = await db.parentProfile.findUnique({ where: { userId: actorUserId }, select: { id: true } });
  if (parentProfile) {
    const relationships = await db.parentStudentRelationship.findMany({
      where: { parentProfileId: parentProfile.id, status: "ACTIVE" },
      select: { studentProfileId: true },
    });
    for (const relationship of relationships) {
      const rows = await db.booking.findMany({
        where: { studentProfileId: relationship.studentProfileId, status: "CONFIRMED" },
        distinct: ["tutorProfileId"],
        select: { tutorProfileId: true },
      });
      for (const row of rows) pairs.push({ studentProfileId: relationship.studentProfileId, tutorProfileId: row.tutorProfileId });
    }
  }

  return pairs;
}

/**
 * The /messages list entry point. Lazily ensures a Conversation row exists
 * for every one of the actor's own legitimate relationships (bounded to
 * their own bookings — never a global/bulk backfill), then returns a
 * newest-activity-first summary of each. A relationship with no Conversation
 * row yet and no messages sent still appears (lastMessageAt: null, sorted
 * last), matching the design report's "messaging becomes available"
 * framing rather than requiring a first message to appear in the list.
 */
export async function listMyConversations(actorUserId: string, now: Date = new Date()): Promise<ConversationSummary[]> {
  const pairs = await resolveEligiblePairsForActor(actorUserId);

  const conversationIds: string[] = [];
  for (const pair of pairs) {
    const access = await ensureConversationAccess(actorUserId, pair.studentProfileId, pair.tutorProfileId);
    if (access.ok) conversationIds.push(access.conversationId);
  }
  if (conversationIds.length === 0) return [];

  const conversations = await db.conversation.findMany({
    where: { id: { in: conversationIds } },
    select: {
      id: true,
      studentProfileId: true,
      tutorProfileId: true,
      lastMessageAt: true,
      studentProfile: { select: { firstName: true } },
      tutorProfile: { select: { user: { select: { name: true } } } },
    },
  });

  const summaries = await Promise.all(
    conversations.map(async (conversation) => {
      const [lastMessage, unreadCount, guardianRows, sessionContext] = await Promise.all([
        db.message.findFirst({ where: { conversationId: conversation.id }, orderBy: { createdAt: "desc" }, select: { body: true } }),
        resolveUnreadCount(db, conversation.id, actorUserId),
        db.parentStudentRelationship.findMany({
          where: { studentProfileId: conversation.studentProfileId, status: "ACTIVE" },
          select: { parentProfile: { select: { firstName: true } } },
        }),
        resolveSessionContext(conversation.studentProfileId, conversation.tutorProfileId, now),
      ]);

      return {
        id: conversation.id,
        studentProfileId: conversation.studentProfileId,
        tutorProfileId: conversation.tutorProfileId,
        studentFirstName: conversation.studentProfile.firstName,
        tutorFirstName: conversation.tutorProfile.user.name?.split(" ")[0] ?? "",
        guardianFirstNames: guardianRows.map((r) => r.parentProfile.firstName),
        lastMessageAt: conversation.lastMessageAt,
        lastMessagePreview: lastMessage?.body.slice(0, 140) ?? null,
        unreadCount,
        sessionContext,
      };
    })
  );

  return summaries.sort((a, b) => (b.lastMessageAt?.getTime() ?? 0) - (a.lastMessageAt?.getTime() ?? 0));
}

// ---------------------------------------------------------------------------
// Thread page support — party directory + session context, both re-checked
// via canReadConversation independently (never assumes the caller already
// authorized elsewhere in the same request).
// ---------------------------------------------------------------------------

export interface ConversationPartyDirectory {
  studentProfileId: string;
  tutorProfileId: string;
  studentFirstName: string;
  tutorFirstName: string;
  /** userId -> display first name, for every CURRENT legitimate participant
   * (the tutor, and either the self-managed student or every ACTIVE
   * guardian) — resolved fresh, never from stale ConversationParticipant
   * rows, so a message from a since-revoked guardian still displays their
   * historical name correctly even though they can no longer read/send. */
  names: Record<string, string>;
}

export async function getConversationParties(actorUserId: string, conversationId: string): Promise<ConversationPartyDirectory | null> {
  const authorized = await canReadConversation(db, actorUserId, conversationId);
  if (!authorized) return null;

  const conversation = await db.conversation.findUniqueOrThrow({
    where: { id: conversationId },
    select: {
      studentProfileId: true,
      tutorProfileId: true,
      studentProfile: { select: { firstName: true, userId: true, managementMode: true } },
      tutorProfile: { select: { userId: true, user: { select: { name: true } } } },
    },
  });

  const names: Record<string, string> = {};
  const tutorFirstName = conversation.tutorProfile.user.name?.split(" ")[0] ?? "";
  names[conversation.tutorProfile.userId] = tutorFirstName;

  if (conversation.studentProfile.managementMode === "SELF_MANAGED" && conversation.studentProfile.userId) {
    names[conversation.studentProfile.userId] = conversation.studentProfile.firstName;
  } else {
    const guardians = await db.parentStudentRelationship.findMany({
      where: { studentProfileId: conversation.studentProfileId, status: "ACTIVE" },
      select: { parentProfile: { select: { userId: true, firstName: true } } },
    });
    for (const guardian of guardians) names[guardian.parentProfile.userId] = guardian.parentProfile.firstName;
  }

  return {
    studentProfileId: conversation.studentProfileId,
    tutorProfileId: conversation.tutorProfileId,
    studentFirstName: conversation.studentProfile.firstName,
    tutorFirstName,
    names,
  };
}

export async function getConversationSessionContext(
  actorUserId: string,
  conversationId: string,
  now: Date = new Date()
): Promise<ConversationSessionContext | null> {
  const authorized = await canReadConversation(db, actorUserId, conversationId);
  if (!authorized) return null;
  const conversation = await db.conversation.findUniqueOrThrow({
    where: { id: conversationId },
    select: { studentProfileId: true, tutorProfileId: true },
  });
  return resolveSessionContext(conversation.studentProfileId, conversation.tutorProfileId, now);
}

export async function markConversationRead(actorUserId: string, conversationId: string): Promise<MarkReadResult> {
  const authorized = await canReadConversation(db, actorUserId, conversationId);
  if (!authorized) return { ok: false, reason: "NOT_AUTHORIZED" };

  const conversation = await db.conversation.findUniqueOrThrow({
    where: { id: conversationId },
    select: { studentProfileId: true, tutorProfileId: true },
  });
  const role = await resolveParticipantRole(db, actorUserId, {
    conversationId,
    studentProfileId: conversation.studentProfileId,
    tutorProfileId: conversation.tutorProfileId,
  });
  if (!role) return { ok: false, reason: "NOT_AUTHORIZED" }; // defensive — canReadConversation already confirmed this above

  const now = new Date();
  await db.conversationParticipant.upsert({
    where: { conversationId_userId: { conversationId, userId: actorUserId } },
    create: { conversationId, userId: actorUserId, role, lastReadAt: now },
    update: { lastReadAt: now },
  });

  // Keeps the Notification Center bell from showing a stale "new message"
  // notification for a thread the user just opened — see the doc comment
  // on markMessageNotificationsRead for the full rationale.
  await markMessageNotificationsRead(actorUserId, conversationId).catch(() => {});

  return { ok: true };
}
