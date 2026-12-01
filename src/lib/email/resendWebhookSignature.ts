import "server-only";
import type { WebhookEventPayload } from "resend";
import { getResendClient } from "./resendClient";

/**
 * LIFECYCLE-1C Phase 5/15 — mirrors src/lib/dailyWebhookSignature.ts's
 * established shape exactly (typed error classes, a config-check helper
 * the route checks before even reading the body, fail closed on a missing
 * secret). Uses Resend's own OFFICIAL, already-installed verification
 * mechanism (`resend.webhooks.verify`, built on the Standard Webhooks spec
 * via the `standardwebhooks` package already present as a resend
 * dependency) — no hand-rolled HMAC.
 */

export class ResendWebhookSecretMissingError extends Error {}
export class ResendWebhookSignatureInvalidError extends Error {}

/**
 * Resend delivers webhooks through Svix, which signs with `svix-id` /
 * `svix-timestamp` / `svix-signature`; the Standard Webhooks names
 * (`webhook-*`) carry the same values. Either set is accepted.
 */
export function readWebhookSignatureHeaders(headers: Headers): { id: string | null; timestamp: string | null; signature: string | null } {
  return {
    id: headers.get("webhook-id") ?? headers.get("svix-id"),
    timestamp: headers.get("webhook-timestamp") ?? headers.get("svix-timestamp"),
    signature: headers.get("webhook-signature") ?? headers.get("svix-signature"),
  };
}

export function isResendWebhookSecretConfigured(): boolean {
  return Boolean(process.env.RESEND_WEBHOOK_SECRET);
}

/**
 * `resend.webhooks.verify()`'s `headers` option is NOT the DOM `Headers`
 * class — the SDK defines its own same-named `{ id, timestamp, signature }`
 * shape (see node_modules/resend/dist/src/webhooks/webhooks.d.ts) plucked
 * from the Standard Webhooks `webhook-id`/`webhook-timestamp`/
 * `webhook-signature` headers. The caller passes the real, standard
 * `Headers` instance from the incoming Request; this function extracts the
 * three required values itself.
 */
export function verifyResendWebhookSignature(params: { rawBody: string; headers: Headers }): WebhookEventPayload {
  // Trimmed: a secret pasted with a trailing space or newline would never match.
  const secret = process.env.RESEND_WEBHOOK_SECRET?.trim().replace(/^["']|["']$/g, "");
  if (!secret) {
    throw new ResendWebhookSecretMissingError("RESEND_WEBHOOK_SECRET is not configured");
  }

  const { id, timestamp, signature } = readWebhookSignatureHeaders(params.headers);
  if (!id || !timestamp || !signature) {
    throw new ResendWebhookSignatureInvalidError("Missing required webhook signature headers");
  }

  const resend = getResendClient();
  try {
    return resend.webhooks.verify({ payload: params.rawBody, headers: { id, timestamp, signature }, webhookSecret: secret });
  } catch (error) {
    throw new ResendWebhookSignatureInvalidError(error instanceof Error ? error.message : "Invalid webhook signature");
  }
}
