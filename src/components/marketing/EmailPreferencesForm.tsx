"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { updateEmailPreferenceAction, type EmailPreferenceState } from "@/lib/actions/emailPreferences";

export function EmailPreferencesForm({ token, initiallySubscribed }: { token: string; initiallySubscribed: boolean }) {
  const t = useTranslations("emailPreferences");
  const [state, action, pending] = useActionState<EmailPreferenceState, FormData>(updateEmailPreferenceAction, undefined);
  const subscribed = state?.ok ? Boolean(state.subscribed) : initiallySubscribed;

  return (
    <form action={action} className="mt-6 space-y-4">
      <input type="hidden" name="token" value={token} />
      <input type="hidden" name="subscribed" value={subscribed ? "false" : "true"} />
      <div className="rounded-xl border border-border bg-surface-subtle p-4">
        <p className="font-semibold text-text-primary">{t("newsletterTitle")}</p>
        <p className="mt-1 text-sm leading-6 text-text-secondary">{t("newsletterDescription")}</p>
        <p className="mt-3 text-sm font-bold text-navy">{subscribed ? t("statusSubscribed") : t("statusUnsubscribed")}</p>
      </div>
      {state?.ok && (
        <p role="status" className="flex items-center gap-2 text-sm font-semibold text-[#047857]">
          <CheckCircle2 className="size-4" aria-hidden="true" />
          {state.subscribed ? t("savedSubscribed") : t("savedUnsubscribed")}
        </p>
      )}
      {state?.error && <p role="alert" className="text-sm font-semibold text-error">{t("invalidLink")}</p>}
      <Button type="submit" variant={subscribed ? "outline" : "primary"} disabled={pending}>
        {subscribed ? t("unsubscribe") : t("subscribe")}
      </Button>
      <p className="text-xs leading-5 text-text-muted">{t("serviceNote")}</p>
    </form>
  );
}
