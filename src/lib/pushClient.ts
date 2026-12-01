"use client";

import { isIosInstallEnvironment, isStandaloneDisplay } from "@/lib/pwaInstall";

/**
 * PUSH1 — browser-side helpers for web push. iOS only exposes push to a site
 * added to the home screen (iOS 16.4+), hence the "needsInstall" state.
 */
export type PushSupport = "supported" | "needsInstall" | "unsupported";

export function detectPushSupport(): PushSupport {
  if (typeof window === "undefined") return "unsupported";
  const standalone = isStandaloneDisplay({
    displayModeStandalone: window.matchMedia("(display-mode: standalone)").matches,
    iosStandalone: (navigator as Navigator & { standalone?: boolean }).standalone,
  });
  const ios = isIosInstallEnvironment({ userAgent: navigator.userAgent, platform: navigator.platform, maxTouchPoints: navigator.maxTouchPoints });
  const apis = "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
  if (ios && !standalone) return "needsInstall";
  return apis ? "supported" : "unsupported";
}

export function isMobileDevice(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: coarse)").matches && window.innerWidth < 1024;
}

function urlBase64ToUint8Array(base64: string): Uint8Array<ArrayBuffer> {
  const padding = "=".repeat((4 - (base64.length % 4)) % 4);
  const raw = window.atob((base64 + padding).replace(/-/g, "+").replace(/_/g, "/"));
  const out = new Uint8Array(new ArrayBuffer(raw.length));
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

export async function registerPushWorker(): Promise<ServiceWorkerRegistration | null> {
  if (!("serviceWorker" in navigator)) return null;
  try {
    return await navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" });
  } catch {
    return null;
  }
}

export async function currentPushSubscription(): Promise<PushSubscription | null> {
  const registration = await registerPushWorker();
  if (!registration) return null;
  return registration.pushManager.getSubscription();
}

/** Must run from a user gesture (iOS requires it for the permission prompt). */
export async function subscribeToPush(publicKey: string): Promise<PushSubscription | "denied" | null> {
  const permission = await Notification.requestPermission();
  if (permission !== "granted") return permission === "denied" ? "denied" : null;
  const registration = await registerPushWorker();
  if (!registration) return null;
  await navigator.serviceWorker.ready;
  const key = urlBase64ToUint8Array(publicKey);
  const existing = await registration.pushManager.getSubscription();
  if (existing) {
    // Keep it only if it was made with the current server key.
    const existingKey = existing.options.applicationServerKey ? new Uint8Array(existing.options.applicationServerKey) : null;
    if (existingKey && existingKey.length === key.length && existingKey.every((byte, i) => byte === key[i])) return existing;
    await existing.unsubscribe().catch(() => false);
  }
  return registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key });
}

export function serializeSubscription(subscription: PushSubscription): unknown {
  return JSON.parse(JSON.stringify(subscription));
}
