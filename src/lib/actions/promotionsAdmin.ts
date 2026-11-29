"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { requireAdminPermission } from "@/services/adminPermissions";
import { BANNER_PLACEMENTS, createPromotion, deletePromotion, saveSiteBanner, setPromotionActive, updatePromotion, type BannerPlacement, type CreatePromotionInput } from "@/services/promotions";

/** PROMO1 — promotions and site banners, from /admin/promotions (ADMIN_PRICING_MANAGE). */
export type PromotionAdminState = { ok?: boolean; error?: string } | undefined;

async function requireManager() {
  try {
    return await requireAdminPermission(await auth(), "ADMIN_PRICING_MANAGE");
  } catch {
    return null;
  }
}

const text = (form: FormData, key: string) => (typeof form.get(key) === "string" ? String(form.get(key)).trim() : "");
const optionalInt = (form: FormData, key: string) => {
  const value = text(form, key);
  if (!value) return null;
  const n = Number(value.replace(",", "."));
  return Number.isFinite(n) ? n : NaN;
};
/** A date input (YYYY-MM-DD) read as midnight, Alberta time. */
const optionalDate = (form: FormData, key: string) => {
  const value = text(form, key);
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(`${value}T07:00:00.000Z`) : null;
};

/** Reads the promotion form (amounts typed in dollars, stored in cents). */
function readPromotionForm(form: FormData): CreatePromotionInput | null {
  const discountType = text(form, "discountType") === "PERCENT" ? "PERCENT" : "AMOUNT";
  const value = optionalInt(form, "discountValue");
  const maxDiscount = optionalInt(form, "maxDiscountDollars");
  const maxRedemptions = optionalInt(form, "maxRedemptions");
  if (value == null || Number.isNaN(value) || Number.isNaN(maxDiscount) || Number.isNaN(maxRedemptions)) return null;
  return {
    code: text(form, "code"),
    name: text(form, "name"),
    discountType,
    // Amounts are typed in dollars in the form, stored in cents.
    discountValue: discountType === "AMOUNT" ? Math.round(value * 100) : Math.round(value),
    maxDiscountCents: maxDiscount != null ? Math.round(maxDiscount * 100) : null,
    firstBookingOnly: form.get("firstBookingOnly") === "on",
    maxRedemptions: maxRedemptions != null ? Math.max(1, Math.round(maxRedemptions)) : null,
    startsAt: optionalDate(form, "startsAt"),
    endsAt: optionalDate(form, "endsAt"),
  };
}

export async function createPromotionAction(_state: PromotionAdminState, form: FormData): Promise<PromotionAdminState> {
  const admin = await requireManager();
  if (!admin) return { error: "forbidden" };
  const input = readPromotionForm(form);
  if (!input) return { error: "invalidAmount" };
  const result = await createPromotion(admin.id, input);
  if (!result.ok) return { error: result.error };
  revalidatePath("/[locale]/admin/promotions", "page");
  return { ok: true };
}

export async function updatePromotionAction(promotionId: string, _state: PromotionAdminState, form: FormData): Promise<PromotionAdminState> {
  const admin = await requireManager();
  if (!admin) return { error: "forbidden" };
  const input = readPromotionForm(form);
  if (!input) return { error: "invalidAmount" };
  const result = await updatePromotion(admin.id, promotionId, input);
  if (!result.ok) return { error: result.error };
  revalidatePath("/[locale]/admin/promotions", "page");
  return { ok: true };
}

export async function deletePromotionAction(promotionId: string): Promise<PromotionAdminState> {
  const admin = await requireManager();
  if (!admin) return { error: "forbidden" };
  const result = await deletePromotion(admin.id, promotionId);
  if (!result.ok) return { error: result.error };
  revalidatePath("/[locale]/admin/promotions", "page");
  return { ok: true };
}

export async function togglePromotionAction(promotionId: string, isActive: boolean) {
  const admin = await requireManager();
  if (!admin) return;
  await setPromotionActive(admin.id, promotionId, isActive);
  revalidatePath("/[locale]/admin/promotions", "page");
}

export async function saveSiteBannerAction(placement: string, _state: PromotionAdminState, form: FormData): Promise<PromotionAdminState> {
  const admin = await requireManager();
  if (!admin) return { error: "forbidden" };
  if (!BANNER_PLACEMENTS.includes(placement as BannerPlacement)) return { error: "invalid" };
  const result = await saveSiteBanner(admin.id, placement as BannerPlacement, {
    messageFr: text(form, "messageFr"),
    messageEn: text(form, "messageEn"),
    ctaLabelFr: text(form, "ctaLabelFr") || null,
    ctaLabelEn: text(form, "ctaLabelEn") || null,
    ctaHref: text(form, "ctaHref") || null,
    promoCode: text(form, "promoCode") || null,
    isActive: form.get("isActive") === "on",
    startsAt: optionalDate(form, "startsAt"),
    endsAt: optionalDate(form, "endsAt"),
  });
  if (!result.ok) return { error: result.error };
  // The banner shows on public pages: refresh them.
  revalidatePath("/[locale]", "layout");
  return { ok: true };
}
