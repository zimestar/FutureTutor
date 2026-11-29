"use client";

import { useActionState, useEffect, useState, useTransition, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Input, Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Feedback";
import { X } from "lucide-react";
import { ConfirmationDialog } from "@/components/ui/Dialog";
import { createPromotionAction, deletePromotionAction, saveSiteBannerAction, togglePromotionAction, updatePromotionAction, type PromotionAdminState } from "@/lib/actions/promotionsAdmin";

const label = "mb-1.5 block text-sm font-semibold text-navy";
const isoDay = (date: Date | null | undefined) => (date ? new Date(date.getTime() - 7 * 3600_000).toISOString().slice(0, 10) : "");

function Result({ state }: { state: PromotionAdminState }) {
  const t = useTranslations("admin.promotions");
  if (state?.ok) return <Alert tone="success">{t("saved")}</Alert>;
  if (state?.error) return <Alert tone="error">{t.has(`errors.${state.error}`) ? t(`errors.${state.error}`) : t("errors.generic")}</Alert>;
  return null;
}

export interface PromotionValues {
  id: string;
  code: string;
  name: string;
  discountType: "AMOUNT" | "PERCENT";
  discountValue: number;
  maxDiscountCents: number | null;
  firstBookingOnly: boolean;
  maxRedemptions: number | null;
  startsAt: Date;
  endsAt: Date | null;
  redemptions: number;
  isActive: boolean;
}

/** PROMO1 — create a code, or edit one (`promotion` given). */
export function PromotionForm({ promotion, onSaved }: { promotion?: PromotionValues; onSaved?: () => void }) {
  const t = useTranslations("admin.promotions");
  const [state, action, pending] = useActionState(async (prev: PromotionAdminState, form: FormData) => {
    const result = promotion ? await updatePromotionAction(promotion.id, prev, form) : await createPromotionAction(prev, form);
    if (result?.ok) onSaved?.();
    return result;
  }, undefined);
  const [type, setType] = useState<"AMOUNT" | "PERCENT">(promotion?.discountType ?? "AMOUNT");
  const codeLocked = Boolean(promotion && promotion.redemptions > 0);
  const idp = promotion ? `e-${promotion.id}` : "p";
  return (
    <form action={action} className="flex flex-col gap-4" key={!promotion && state?.ok ? "done" : "form"}>
      <Result state={state} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${idp}-code`} className={label}>{t("fields.code")}</label>
          <Input id={`${idp}-code`} name="code" required maxLength={30} placeholder="BIENVENUE10" className="uppercase" defaultValue={promotion?.code} readOnly={codeLocked} />
          {codeLocked && <p className="mt-1 text-xs text-slate">{t("codeLockedHelp")}</p>}
        </div>
        <div>
          <label htmlFor={`${idp}-name`} className={label}>{t("fields.name")}</label>
          <Input id={`${idp}-name`} name="name" required maxLength={120} placeholder={t("fields.namePlaceholder")} defaultValue={promotion?.name} />
        </div>
        <div>
          <label htmlFor={`${idp}-type`} className={label}>{t("fields.type")}</label>
          <Select id={`${idp}-type`} name="discountType" value={type} onChange={(e) => setType(e.target.value as "AMOUNT" | "PERCENT")}>
            <option value="AMOUNT">{t("types.AMOUNT")}</option>
            <option value="PERCENT">{t("types.PERCENT")}</option>
          </Select>
        </div>
        <div>
          <label htmlFor={`${idp}-value`} className={label}>{type === "AMOUNT" ? t("fields.amountDollars") : t("fields.percent")}</label>
          <Input
            id={`${idp}-value`}
            name="discountValue"
            type="number"
            required
            min={1}
            max={type === "AMOUNT" ? 200 : 100}
            step={type === "AMOUNT" ? "0.01" : "1"}
            placeholder={type === "AMOUNT" ? "10" : "20"}
            defaultValue={promotion && promotion.discountType === type ? (type === "AMOUNT" ? promotion.discountValue / 100 : promotion.discountValue) : undefined}
          />
        </div>
        {type === "PERCENT" && (
          <div>
            <label htmlFor={`${idp}-max`} className={label}>{t("fields.maxDiscountDollars")}</label>
            <Input id={`${idp}-max`} name="maxDiscountDollars" type="number" min={1} step="0.01" placeholder="15" defaultValue={promotion?.maxDiscountCents != null ? promotion.maxDiscountCents / 100 : undefined} />
          </div>
        )}
        <div>
          <label htmlFor={`${idp}-uses`} className={label}>{t("fields.maxRedemptions")}</label>
          <Input id={`${idp}-uses`} name="maxRedemptions" type="number" min={1} step="1" placeholder={t("fields.unlimited")} defaultValue={promotion?.maxRedemptions ?? undefined} />
        </div>
        <div>
          <label htmlFor={`${idp}-start`} className={label}>{t("fields.startsAt")}</label>
          <Input id={`${idp}-start`} name="startsAt" type="date" defaultValue={isoDay(promotion?.startsAt)} />
        </div>
        <div>
          <label htmlFor={`${idp}-end`} className={label}>{t("fields.endsAt")}</label>
          <Input id={`${idp}-end`} name="endsAt" type="date" defaultValue={isoDay(promotion?.endsAt)} />
        </div>
      </div>
      <label className="flex items-center gap-3 text-sm text-navy">
        <input type="checkbox" name="firstBookingOnly" defaultChecked={promotion ? promotion.firstBookingOnly : true} className="size-4" />
        {t("fields.firstBookingOnly")}
      </label>
      <p className="text-xs text-slate">{promotion ? t("editNote") : t("marginNote")}</p>
      <div>
        <Button type="submit" disabled={pending}>{pending ? t("saving") : promotion ? t("saveChanges") : t("create")}</Button>
      </div>
    </form>
  );
}

/**
 * A right-hand side panel for editing, on every screen size (the shared
 * Drawer is the mobile navigation drawer and is hidden on large screens).
 * Escape or the backdrop closes it; the page behind does not scroll.
 */
function EditPanel({ open, onClose, title, closeLabel, children }: { open: boolean; onClose: () => void; title: ReactNode; closeLabel: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 text-left font-normal">
      <button type="button" aria-label={closeLabel} className="absolute inset-0 bg-navy/45 backdrop-blur-[1px]" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-label={typeof title === "string" ? title : undefined} className="absolute inset-y-0 right-0 flex w-full max-w-xl flex-col bg-white shadow-pop">
        <div className="flex min-h-16 items-center justify-between gap-3 border-b border-neutral-200 px-5">
          <p className="text-lg font-bold text-navy">{title}</p>
          <button type="button" onClick={onClose} aria-label={closeLabel} className="grid size-10 place-items-center rounded-md text-slate hover:bg-off-white hover:text-navy">
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}

/** PROMO1 — row actions: edit (side panel), activate/deactivate, delete (only if never used). */
export function PromotionRowActions({ promotion }: { promotion: PromotionValues }) {
  const t = useTranslations("admin.promotions");
  const [editing, setEditing] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, startTransition] = useTransition();
  return (
    <div className="flex flex-wrap justify-end gap-3 text-sm font-semibold">
      <button type="button" onClick={() => setEditing(true)} className="text-blue hover:underline">
        {t("edit")}
      </button>
      <button
        type="button"
        disabled={busy}
        onClick={() =>
          startTransition(async () => {
            await togglePromotionAction(promotion.id, !promotion.isActive);
          })
        }
        className="text-blue hover:underline disabled:opacity-50"
      >
        {promotion.isActive ? t("deactivate") : t("activate")}
      </button>
      {promotion.redemptions === 0 ? (
        <button type="button" onClick={() => setConfirming(true)} className="text-[#c2410c] hover:underline">
          {t("delete")}
        </button>
      ) : (
        <span className="cursor-help font-normal text-slate" title={t("usedCannotDeleteHelp")}>
          {t("deleteUnavailable")}
        </span>
      )}
      {error && <p className="w-full text-right text-xs font-normal text-[#c2410c]">{t.has(`errors.${error}`) ? t(`errors.${error}`) : t("errors.generic")}</p>}
      <EditPanel open={editing} onClose={() => setEditing(false)} title={t("editTitle", { code: promotion.code })} closeLabel={t("close")}>
        <PromotionForm promotion={promotion} onSaved={() => setEditing(false)} />
      </EditPanel>
      <ConfirmationDialog
        open={confirming}
        onClose={() => setConfirming(false)}
        onConfirm={() =>
          startTransition(async () => {
            setConfirming(false);
            const result = await deletePromotionAction(promotion.id);
            setError(result?.error ?? null);
          })
        }
        title={t("deleteTitle", { code: promotion.code })}
        description={t("deleteDescription")}
        confirmLabel={t("delete")}
        cancelLabel={t("cancel")}
        destructive
      />
    </div>
  );
}

export interface BannerValues {
  messageFr: string;
  messageEn: string;
  ctaLabelFr: string | null;
  ctaLabelEn: string | null;
  ctaHref: string | null;
  promoCode: string | null;
  isActive: boolean;
  startsAt: Date | null;
  endsAt: Date | null;
}

/** PROMO1 — edit the banner of one placement. */
export function SiteBannerForm({ placement, values, defaults }: { placement: "HOME" | "TUTOR_LANDING"; values: BannerValues | null; defaults: BannerValues }) {
  const t = useTranslations("admin.promotions");
  const [state, action, pending] = useActionState(saveSiteBannerAction.bind(null, placement), undefined);
  const v = values ?? defaults;
  return (
    <form action={action} className="flex flex-col gap-4">
      <Result state={state} />
      <label className="flex items-center gap-3 text-sm font-semibold text-navy">
        <input type="checkbox" name="isActive" defaultChecked={v.isActive} className="size-4" />
        {t("banner.active")}
      </label>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor={`${placement}-fr`} className={label}>{t("banner.messageFr")}</label>
          <Input id={`${placement}-fr`} name="messageFr" required maxLength={200} defaultValue={v.messageFr} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${placement}-en`} className={label}>{t("banner.messageEn")}</label>
          <Input id={`${placement}-en`} name="messageEn" required maxLength={200} defaultValue={v.messageEn} />
        </div>
        <div>
          <label htmlFor={`${placement}-cfr`} className={label}>{t("banner.ctaLabelFr")}</label>
          <Input id={`${placement}-cfr`} name="ctaLabelFr" maxLength={40} defaultValue={v.ctaLabelFr ?? ""} />
        </div>
        <div>
          <label htmlFor={`${placement}-cen`} className={label}>{t("banner.ctaLabelEn")}</label>
          <Input id={`${placement}-cen`} name="ctaLabelEn" maxLength={40} defaultValue={v.ctaLabelEn ?? ""} />
        </div>
        <div>
          <label htmlFor={`${placement}-href`} className={label}>{t("banner.ctaHref")}</label>
          <Input id={`${placement}-href`} name="ctaHref" maxLength={200} defaultValue={v.ctaHref ?? ""} placeholder="/find-tutors" />
        </div>
        <div>
          <label htmlFor={`${placement}-code`} className={label}>{t("banner.promoCode")}</label>
          <Input id={`${placement}-code`} name="promoCode" maxLength={30} defaultValue={v.promoCode ?? ""} className="uppercase" />
        </div>
        <div>
          <label htmlFor={`${placement}-start`} className={label}>{t("fields.startsAt")}</label>
          <Input id={`${placement}-start`} name="startsAt" type="date" defaultValue={isoDay(v.startsAt)} />
        </div>
        <div>
          <label htmlFor={`${placement}-end`} className={label}>{t("fields.endsAt")}</label>
          <Input id={`${placement}-end`} name="endsAt" type="date" defaultValue={isoDay(v.endsAt)} />
        </div>
      </div>
      <div>
        <Button type="submit" disabled={pending}>{pending ? t("saving") : t("banner.save")}</Button>
      </div>
    </form>
  );
}
