import { z } from "zod";
import { isCanadianProvinceCode } from "@/lib/canadianProvinces";

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1),
});

export type LoginInput = z.infer<typeof loginSchema>;

/** L1-01A — Secure Account Recovery. The single authoritative
 * password-strength contract, shared by signup (registerSchema below) and
 * password reset (resetPasswordSchema) so the two flows can never silently
 * drift into two different standards. */
export const passwordPolicySchema = z.string().min(8).max(72);

/** Parses a strict YYYY-MM-DD date string, rejecting calendar overflow (e.g.
 * "2024-02-30" silently rolling into March) that `new Date(...)` alone would
 * accept. Returns null for anything that isn't a real calendar date.
 * Exported (Phase H.4) so the child-creation DOB validation can reuse this
 * exact logic instead of duplicating it — see src/services/familyManagement.ts. */
export function parseStrictCalendarDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [, yearStr, monthStr, dayStr] = match;
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    return null;
  }
  return date;
}

export const registerSchema = z
  .object({
    firstName: z.string().trim().min(1).max(50),
    lastName: z.string().trim().min(1).max(50),
    email: z.string().trim().toLowerCase().email(),
    password: passwordPolicySchema,
    role: z.enum(["STUDENT", "TUTOR", "PARENT"]),
    // Phase H.3 — required only for STUDENT signups (see superRefine below).
    // No minimum/maximum age is enforced here: that's an unmade product
    // policy decision, not a data-validity concern. Only genuinely
    // impossible values (unparseable, future, non-existent calendar dates)
    // are rejected.
    dateOfBirth: z.preprocess(
      (value) => (value === null || value === "" ? undefined : value),
      z.string().trim().optional()
    ),
    // BETA-AGE1 — required only for STUDENT (see superRefine below), same
    // preprocess-to-optional shape as dateOfBirth so an absent/empty field
    // from PARENT/TUTOR submissions is never even considered "present."
    // Validated against the canonical CANADIAN_PROVINCES_AND_TERRITORIES
    // list, not a second competing enum.
    province: z.preprocess(
      (value) => (value === null || value === "" ? undefined : value),
      z.string().trim().optional()
    ),
    // FG-LEGAL1A — a required acceptance checkbox; the browser only ever
    // sends this field at all when checked, so its mere presence (any
    // non-empty value) is what "checked" means here, not a specific string.
    termsAccepted: z.preprocess(
      (value) => value === null ? undefined : value,
      z.string().trim().min(1)
    ),
  })
  .superRefine((data, ctx) => {
    // TUTOR-AGE1 — tutors give them too (age of majority to be a tutor).
    if (data.role === "PARENT") return;
    if (!data.dateOfBirth) {
      ctx.addIssue({ code: "custom", path: ["dateOfBirth"], message: "required" });
    } else {
      const parsed = parseStrictCalendarDate(data.dateOfBirth);
      if (!parsed) {
        ctx.addIssue({ code: "custom", path: ["dateOfBirth"], message: "invalid" });
      } else if (parsed.getTime() > Date.now()) {
        ctx.addIssue({ code: "custom", path: ["dateOfBirth"], message: "future" });
      }
    }
    // BETA-AGE1 — format/presence validation only (is this one of the 13
    // canonical codes at all). Whether the Student has actually reached
    // the age of majority applicable to this province is a business-policy
    // question, deliberately NOT decided here — see
    // src/lib/studentAgePolicy.ts and registerAction's own explicit
    // eligibility check, which runs after this schema already passed.
    if (!data.province) {
      ctx.addIssue({ code: "custom", path: ["province"], message: "required" });
    } else if (!isCanadianProvinceCode(data.province)) {
      ctx.addIssue({ code: "custom", path: ["province"], message: "invalid" });
    }
  });

export type RegisterInput = z.infer<typeof registerSchema>;

/** L1-01A — request body for "forgot password." Deliberately just an email
 * — never a userId, never anything else the client could use to target a
 * specific account record directly (see the task's security contract §I). */
export const forgotPasswordSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
});

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

/** L1-01A — request body for "reset password." Only the raw reset token and
 * the new plaintext password are ever accepted from the client — never a
 * userId, target password hash, expiry, or token state (security contract
 * §I). `password` reuses passwordPolicySchema so reset can never enforce a
 * different strength standard than signup. */
export const resetPasswordSchema = z.object({
  token: z.string().trim().min(1),
  password: passwordPolicySchema,
});

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

/** BETA-EMAILVERIFY1 — request body for "activate my account." Only the raw
 * verification token is ever accepted from the client — mirrors
 * resetPasswordSchema's own security contract (never a userId, target
 * account, or verification state). */
export const verifyEmailSchema = z.object({
  token: z.string().trim().min(1),
});

export type VerifyEmailInput = z.infer<typeof verifyEmailSchema>;

/** BETA-EMAILVERIFY1 — request body for "resend verification email."
 * Deliberately just an email — mirrors forgotPasswordSchema's own
 * enumeration-safety contract exactly. */
export const resendVerificationEmailSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
});

export type ResendVerificationEmailInput = z.infer<typeof resendVerificationEmailSchema>;
