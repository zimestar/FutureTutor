"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import { tutorProfileUrl, tutorShareLinks } from "@/lib/tutorShare";

/**
 * TUTOR-SHARE1 — share a tutor profile: the phone's own share sheet when there is one,
 * plus Facebook, WhatsApp, LinkedIn and copy-link. Every link points at the public
 * profile, whose opengraph-image renders the tutor's card in the feed / chat.
 */
export interface ShareTutorProfileLabels {
  share: string;
  copy: string;
  copied: string;
  message: string;
  facebook: string;
  whatsapp: string;
  linkedin: string;
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="currentColor">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="currentColor">
      <path d="M12 2.2A9.7 9.7 0 0 0 3.6 16.8L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7c-1.5 0-2.9-.4-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.1 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.7 4.3 3.8 1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.2z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="currentColor">
      <path d="M6.9 8.8H3.8V20h3.1V8.8zM5.3 3.5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zM20.2 13.6c0-3-1.6-5-4.4-5-1.5 0-2.4.8-2.8 1.5V8.8H10V20h3.1v-5.6c0-1.5.3-2.9 2.1-2.9 1.8 0 1.8 1.7 1.8 3V20h3.1v-6.4z" />
    </svg>
  );
}

const subscribeNever = () => () => {};

const channelClass =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-white px-4 text-sm font-semibold text-navy transition-colors hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

export function ShareTutorProfile({ locale, slug, labels, className }: { locale: string; slug: string; labels: ShareTutorProfileLabels; className?: string }) {
  // Browser-only facts, read without a hydration mismatch (server: production URL, no share sheet).
  const origin = useSyncExternalStore(subscribeNever, () => window.location.origin, () => undefined);
  const canNativeShare = useSyncExternalStore(subscribeNever, () => typeof navigator.share === "function", () => false);
  const [copied, setCopied] = useState(false);

  const links = tutorShareLinks(locale, slug, labels.message, origin);

  async function nativeShare() {
    try {
      await navigator.share({ text: labels.message, url: tutorProfileUrl(locale, slug, "native", origin) });
    } catch {
      // dismissed by the user — nothing to do
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(tutorProfileUrl(locale, slug, "copy", origin));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // clipboard blocked — the user can still use the other buttons
    }
  }

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className ?? ""}`}>
      {canNativeShare && (
        <button type="button" onClick={nativeShare} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-blue px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
          <Share2 className="size-5" aria-hidden="true" />
          {labels.share}
        </button>
      )}
      <a href={links.facebook} target="_blank" rel="noopener noreferrer" className={channelClass} aria-label={labels.facebook}>
        <span className="text-[#1877F2]"><FacebookIcon /></span>
        <span>Facebook</span>
      </a>
      <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className={channelClass} aria-label={labels.whatsapp}>
        <span className="text-[#25D366]"><WhatsAppIcon /></span>
        <span>WhatsApp</span>
      </a>
      <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className={channelClass} aria-label={labels.linkedin}>
        <span className="text-[#0A66C2]"><LinkedInIcon /></span>
        <span>LinkedIn</span>
      </a>
      <button type="button" onClick={copyLink} className={channelClass} aria-live="polite">
        {copied ? <Check className="size-5 text-mint" aria-hidden="true" /> : <Link2 className="size-5" aria-hidden="true" />}
        {copied ? labels.copied : labels.copy}
      </button>
    </div>
  );
}
