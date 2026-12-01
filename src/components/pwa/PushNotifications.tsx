"use client";

import { useCallback, useEffect, useState } from "react";
import { BellRing, Share, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "@/components/ui/Button";
import { getPushPublicKeyAction, removePushSubscriptionAction, savePushSubscriptionAction, sendTestPushAction } from "@/lib/actions/webPush";
import { currentPushSubscription, detectPushSupport, isMobileDevice, serializeSubscription, subscribeToPush } from "@/lib/pushClient";

/**
 * PUSH1 — push notifications on this device.
 * - PushNotificationsCard: the full control (notifications page).
 * - PushPrompt: a dismissible invitation at the top of the dashboards.
 */
type PushState = "checking" | "disabled" | "unsupported" | "needsInstall" | "denied" | "off" | "on";

const PROMPT_SNOOZE_KEY = "ft-push-prompt-snoozed-until";
const SYNC_KEY = "ft-push-synced";

function usePush() {
  const locale = useLocale();
  const [state, setState] = useState<PushState>("checking");
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const key = await getPushPublicKeyAction().catch(() => null);
      if (cancelled) return;
      if (!key) return setState("disabled");
      setPublicKey(key);
      const support = detectPushSupport();
      if (support !== "supported") return setState(support);
      if (Notification.permission === "denied") return setState("denied");
      const subscription = Notification.permission === "granted" ? await currentPushSubscription() : null;
      if (cancelled) return;
      if (subscription) {
        // Re-attach the device to whoever is signed in, once per browser session.
        try {
          if (window.sessionStorage.getItem(SYNC_KEY) !== subscription.endpoint) {
            await savePushSubscriptionAction(serializeSubscription(subscription), locale);
            window.sessionStorage.setItem(SYNC_KEY, subscription.endpoint);
          }
        } catch {
          /* storage unavailable: the next visit retries */
        }
      }
      setState(subscription ? "on" : "off");
    })();
    return () => {
      cancelled = true;
    };
  }, [locale]);

  const enable = useCallback(async () => {
    if (!publicKey) return false;
    setBusy(true);
    try {
      const result = await subscribeToPush(publicKey);
      if (result === "denied") {
        setState("denied");
        return false;
      }
      if (!result) return false;
      const saved = await savePushSubscriptionAction(serializeSubscription(result), locale);
      if (!saved.ok) return false;
      setState("on");
      await sendTestPushAction(locale).catch(() => null);
      return true;
    } catch {
      return false;
    } finally {
      setBusy(false);
    }
  }, [locale, publicKey]);

  const disable = useCallback(async () => {
    setBusy(true);
    try {
      const subscription = await currentPushSubscription();
      if (subscription) {
        await removePushSubscriptionAction(subscription.endpoint);
        await subscription.unsubscribe().catch(() => false);
      }
      setState("off");
    } finally {
      setBusy(false);
    }
  }, []);

  const test = useCallback(async () => {
    setBusy(true);
    try {
      return await sendTestPushAction(locale);
    } finally {
      setBusy(false);
    }
  }, [locale]);

  return { state, busy, enable, disable, test };
}

function IosInstallSteps() {
  const t = useTranslations("pwa.push");
  return (
    <ol className="mt-3 space-y-2 text-sm leading-6 text-text-secondary">
      <li className="flex gap-2">
        <Share className="mt-0.5 size-4 shrink-0 text-blue" aria-hidden="true" />
        <span>{t("iosStep1")}</span>
      </li>
      <li className="pl-6">{t("iosStep2")}</li>
      <li className="pl-6">{t("iosStep3")}</li>
    </ol>
  );
}

export function PushNotificationsCard() {
  const t = useTranslations("pwa.push");
  const { state, busy, enable, disable, test } = usePush();
  const [feedback, setFeedback] = useState<string | null>(null);

  if (state === "checking" || state === "disabled") return null;

  return (
    <section aria-labelledby="push-card-title" className="mb-6 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
      <h2 id="push-card-title" className="flex items-center gap-2 text-base font-extrabold text-navy">
        <BellRing className="size-5 text-blue" aria-hidden="true" />
        {t("cardTitle")}
      </h2>
      <p className="mt-1 text-sm leading-6 text-text-secondary">{t(`state.${state}`)}</p>
      {state === "needsInstall" && <IosInstallSteps />}
      <div className="mt-4 flex flex-wrap gap-3">
        {state === "off" && (
          <Button size="sm" disabled={busy} onClick={async () => setFeedback((await enable()) ? t("enabled") : t("failed"))}>
            {t("enable")}
          </Button>
        )}
        {state === "on" && (
          <>
            <Button size="sm" variant="outline" disabled={busy} onClick={async () => setFeedback((await test()).ok ? t("testSent") : t("testFailed"))}>
              {t("test")}
            </Button>
            <Button size="sm" variant="ghost" disabled={busy} onClick={async () => { await disable(); setFeedback(t("disabled")); }}>
              {t("disable")}
            </Button>
          </>
        )}
      </div>
      {feedback && (
        <p role="status" className="mt-3 text-sm font-semibold text-navy">
          {feedback}
        </p>
      )}
    </section>
  );
}

export function PushPrompt() {
  const t = useTranslations("pwa.push");
  const { state, busy, enable } = usePush();
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    let snoozed = false;
    try {
      snoozed = Number(window.localStorage.getItem(PROMPT_SNOOZE_KEY) ?? 0) > Date.now();
    } catch {
      snoozed = false;
    }
    // The install step only matters on phones; desktop browsers get the prompt when push works.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHidden(snoozed || (state === "needsInstall" && !isMobileDevice()));
  }, [state]);

  const snooze = useCallback(() => {
    try {
      window.localStorage.setItem(PROMPT_SNOOZE_KEY, String(Date.now() + 14 * 24 * 3600_000));
    } catch {
      /* storage unavailable: hidden for this page view only */
    }
    setHidden(true);
  }, []);

  if (hidden || (state !== "off" && state !== "needsInstall")) return null;

  return (
    <div role="region" aria-label={t("promptTitle")} className="relative mb-5 rounded-2xl border border-blue/20 bg-blue-50 p-4 pr-12">
      <button type="button" onClick={snooze} className="absolute right-2 top-2 rounded-md p-2 text-text-secondary hover:bg-white/70" aria-label={t("later")}>
        <X className="size-4" aria-hidden="true" />
      </button>
      <p className="flex items-center gap-2 text-sm font-extrabold text-navy">
        <BellRing className="size-4 text-blue" aria-hidden="true" />
        {t("promptTitle")}
      </p>
      <p className="mt-1 text-sm leading-6 text-text-secondary">{state === "needsInstall" ? t("promptInstall") : t("promptDescription")}</p>
      {state === "needsInstall" ? (
        <IosInstallSteps />
      ) : (
        <div className="mt-3 flex flex-wrap gap-2">
          <Button size="sm" disabled={busy} onClick={async () => { if (await enable()) setHidden(true); }}>
            {t("enable")}
          </Button>
          <Button size="sm" variant="ghost" onClick={snooze}>
            {t("later")}
          </Button>
        </div>
      )}
    </div>
  );
}
