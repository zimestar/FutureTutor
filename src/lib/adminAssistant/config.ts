/**
 * ADMIN-AI1 — the admin assistant: Claude inside the admin dashboard.
 *
 * Owner decisions (2026-11-29):
 *  - Phase 1: SUPER_ADMIN only, read-only tools (briefing, searches, reports,
 *    drafts). Actions with one-click approval come in phase 2; other admins
 *    get access later, with levels (Off / Consultation / Assisted).
 *  - Two permanent limits, even for the super admin: the assistant never
 *    moves money (refunds, tutor transfers) and never deletes anything
 *    permanently.
 *  - Its own API key (ANTHROPIC_ADMIN_API_KEY, FYRA "FutureTutor Admin"
 *    workspace with its own monthly spend limit), separate from Ika's.
 */
export const ADMIN_ASSISTANT_MODEL = "claude-opus-5-5";
export const ADMIN_ASSISTANT_MAX_OUTPUT_TOKENS = 16000;
export const ADMIN_ASSISTANT_MAX_MESSAGE_CHARS = 4000;
export const ADMIN_ASSISTANT_MAX_HISTORY_MESSAGES = 20;
export const ADMIN_ASSISTANT_MAX_HISTORY_MESSAGE_CHARS = 12000;
/** Model ↔ tool round trips per request; a briefing needs 2–4. */
export const ADMIN_ASSISTANT_MAX_TOOL_ROUNDS = 8;
/** Characters of one tool result sent back to the model. */
export const ADMIN_ASSISTANT_MAX_TOOL_RESULT_CHARS = 30000;
/** Requests per admin per hour — a runaway-loop guard, not a business quota. */
export const ADMIN_ASSISTANT_HOURLY_REQUESTS = 120;

export function getAdminAssistantApiKey(): string | null {
  return process.env.ANTHROPIC_ADMIN_API_KEY?.trim() || null;
}

export function isAdminAssistantConfigured(): boolean {
  return getAdminAssistantApiKey() !== null;
}
