"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { ConfirmationDialog } from "@/components/ui/Dialog";
import { payReferralBonusAction } from "@/lib/actions/tutorReferrals";

/** REFERRAL1 — the one-click bonus payout (with a confirmation), super administrator only. */
export function PayReferralBonusButton({ referralId, amountLabel, referrerName }: { referralId: string; amountLabel: string; referrerName: string }) {
  const t = useTranslations("admin.referrals");
  const [confirming, setConfirming] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, startTransition] = useTransition();
  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        disabled={pending}
        onClick={() => setConfirming(true)}
        className="inline-flex h-9 items-center rounded-lg bg-mint px-3 text-sm font-bold text-navy hover:bg-[#0ea371] disabled:opacity-50"
      >
        {pending ? t("paying") : t("pay", { amount: amountLabel })}
      </button>
      {message && <p className={message.ok ? "text-xs font-semibold text-[#047857]" : "max-w-xs text-right text-xs font-semibold text-[#c2410c]"}>{message.text}</p>}
      <ConfirmationDialog
        open={confirming}
        onClose={() => setConfirming(false)}
        onConfirm={() =>
          startTransition(async () => {
            setConfirming(false);
            const result = await payReferralBonusAction(referralId);
            setMessage(result.ok ? { ok: true, text: t("paid") } : { ok: false, text: t(`errors.${result.error}`, { reason: result.reason ?? "" }) });
          })
        }
        title={t("confirmTitle", { amount: amountLabel, name: referrerName })}
        description={t("confirmDescription")}
        confirmLabel={t("pay", { amount: amountLabel })}
        cancelLabel={t("cancel")}
      />
    </div>
  );
}
