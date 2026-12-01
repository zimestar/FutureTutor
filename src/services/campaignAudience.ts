import "server-only";
import type { Prisma } from "@/generated/prisma/client";
import type { TutorApplicationStatus } from "@/generated/prisma/enums";
import { db } from "@/lib/db";
import { AUDIENCE_ROLES, TUTOR_STAGE_STATUSES, type AudienceCriteria } from "@/lib/campaigns/audience";
import { albertaLocalToUtc } from "@/lib/campaigns/time";

export type CampaignKindValue = "SERVICE" | "MARKETING";

export interface AudienceMember {
  userId: string;
  email: string;
  locale: "fr" | "en";
  firstName: string | null;
}

/** Alberta calendar day → UTC instant of its midnight. */
function edmontonDayStart(day: string): Date {
  return albertaLocalToUtc(`${day}T00:00`) ?? new Date(`${day}T07:00:00Z`);
}

function audienceWhere(criteria: AudienceCriteria, kind: CampaignKindValue): Prisma.UserWhereInput {
  const roles = criteria.roles.length ? criteria.roles : [...AUDIENCE_ROLES];
  const and: Prisma.UserWhereInput[] = [
    // Rejected or suspended candidates never receive campaigns.
    { OR: [{ role: { not: "TUTOR" } }, { tutorProfile: { applicationStatus: { notIn: ["REJECTED", "SUSPENDED"] } } }] },
  ];
  if (criteria.tutorStages.length) {
    const statuses = criteria.tutorStages.flatMap((stage) => TUTOR_STAGE_STATUSES[stage]) as TutorApplicationStatus[];
    and.push({ OR: [{ role: { not: "TUTOR" } }, { tutorProfile: { applicationStatus: { in: statuses } } }] });
  }
  if (criteria.locales.length) {
    const or: Prisma.UserWhereInput[] = [{ preferredLocale: { in: criteria.locales } }];
    if (criteria.locales.includes("en")) or.push({ preferredLocale: null });
    and.push({ OR: or });
  }
  if (criteria.provinces.length) {
    and.push({
      OR: [
        { tutorProfile: { province: { in: criteria.provinces } } },
        { studentProfile: { province: { in: criteria.provinces } } },
        { parentProfile: { province: { in: criteria.provinces } } },
      ],
    });
  }
  if (criteria.signedUpAfter) and.push({ createdAt: { gte: edmontonDayStart(criteria.signedUpAfter) } });
  if (criteria.signedUpBefore) {
    const next = new Date(Date.parse(`${criteria.signedUpBefore}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);
    and.push({ createdAt: { lt: edmontonDayStart(next) } });
  }
  if (criteria.verifiedOnly) and.push({ emailVerified: { not: null } });
  // CASL — newsletters and promotions only to people who opted in (an opt-out clears the opt-in).
  if (kind === "MARKETING") and.push({ marketingEmailOptInAt: { not: null }, marketingEmailOptOutAt: null });
  return { deactivatedAt: null, role: { in: roles }, AND: and };
}

const RESERVED = /\.(test|example|invalid|localhost)$/i;

/**
 * Outside production the recipients are limited to CAMPAIGN_RECIPIENT_ALLOWLIST
 * (comma-separated mailboxes; plus-addresses of a listed mailbox are accepted),
 * so a staging campaign can never reach a real person.
 */
export function isDeliverableAddress(email: string): boolean {
  const lower = email.toLowerCase();
  const domain = lower.split("@")[1] ?? "";
  if (!domain || RESERVED.test(domain)) return false;
  const raw = process.env.CAMPAIGN_RECIPIENT_ALLOWLIST?.trim();
  if (!raw) return true;
  const base = lower.replace(/\+[^@]*@/, "@");
  return raw
    .split(",")
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean)
    .some((entry) => entry === lower || entry === base);
}

function firstWord(value: string | null | undefined): string | null {
  const word = value?.trim().split(/\s+/)[0];
  if (!word) return null;
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

const memberSelect = {
  id: true,
  email: true,
  name: true,
  preferredLocale: true,
  studentProfile: { select: { firstName: true, preferredLanguage: true } },
  parentProfile: { select: { firstName: true, preferredLanguage: true } },
} satisfies Prisma.UserSelect;

async function matchingUsers(criteria: AudienceCriteria, kind: CampaignKindValue) {
  return db.user.findMany({ where: audienceWhere(criteria, kind), select: memberSelect, orderBy: { createdAt: "asc" } });
}

function toMembers(users: Awaited<ReturnType<typeof matchingUsers>>): AudienceMember[] {
  return users
    .filter((user) => isDeliverableAddress(user.email))
    .map((user) => {
      const profileLanguage = user.studentProfile?.preferredLanguage ?? user.parentProfile?.preferredLanguage;
      const locale = (user.preferredLocale ?? profileLanguage) === "fr" ? "fr" : "en";
      return {
        userId: user.id,
        email: user.email,
        locale,
        firstName: firstWord(user.studentProfile?.firstName ?? user.parentProfile?.firstName ?? user.name),
      };
    });
}

export async function resolveAudience(criteria: AudienceCriteria, kind: CampaignKindValue): Promise<AudienceMember[]> {
  return toMembers(await matchingUsers(criteria, kind));
}

export interface AudienceCount {
  total: number;
  fr: number;
  en: number;
  /** Matching accounts that will not receive it (test addresses, staging allowlist). */
  excluded: number;
}

export async function countAudience(criteria: AudienceCriteria, kind: CampaignKindValue): Promise<AudienceCount> {
  const users = await matchingUsers(criteria, kind);
  const members = toMembers(users);
  return {
    total: members.length,
    fr: members.filter((m) => m.locale === "fr").length,
    en: members.filter((m) => m.locale === "en").length,
    excluded: users.length - members.length,
  };
}
