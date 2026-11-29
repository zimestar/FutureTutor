"use client";

import { useActionState, useState } from "react";
import { useTranslations } from "next-intl";
import { Input, Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Feedback";
import { createPromotionAction, saveSiteBannerAction, type PromotionAdminState } from "@/lib/actions/promotionsAdmin";

const label = "mb-1.5 block text-sm font-semibold text-navy";
const isoDay = (date: Date | null | undefined) => (date ? new Date(date.getTime() - 7 * 3600_000).toISOString().slice(0, 10) : "");

function Result({ state }: { state: PromotionAdminState }) {
  const t = useTranslations("admin.promotions");
  if (state?.ok) return <Alert tone="success">{t("saved")}</Alert>;
  if (state?.error) return <Alert tone="error">{t.has(`errors.${state.error}`) ? t(`errors.${state.error}`) : t("errors.generic")}</Alert>;
  return null;
}

/** PROMO1 — create a promotional code. */
export function CreatePromotionForm() {
  const t = useTranslations("admin.promotions");
  const [state, action, pending] = useActionState(createPromotionAction, undefined);
  const [type, setType] = useState<"AMOUNT" | "PERCENT">("AMOUNT");
  return (
    <form action={action} className="flex flex-col gap-4" key={state?.ok ? "done" : "form"}>
      <Result state={state} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="p-code" className={label}>{t("fields.code")}</label>
          <Input id="p-code" name="code" required maxLength={30} placeholder="BIENVENUE10" className="uppercase" />
        </div>
        <div>
          <label htmlFor="p-name" className={label}>{t("fields.name")}</label>
          <Input id="p-name" name="name" required maxLength={120} placeholder={t("fields.namePlaceholder")} />
        </div>
        <div>
          <label htmlFor="p-type" className={label}>{t("fields.type")}</label>
          <Select id="p-type" name="discountType" value={type} onChange={(e) => setType(e.target.value as "AMOUNT" | "PERCENT")}>
            <option value="AMOUNT">{t("types.AMOUNT")}</option>
            <option value="PERCENT">{t("types.PERCENT")}</option>
          </Select>
        </div>
        <div>
          <label htmlFor="p-value" className={label}>{type === "AMOUNT" ? t("fields.amountDollars") : t("fields.percent")}</label>
          <Input id="p-value" name="discountValue" type="number" required min={1} max={type === "AMOUNT" ? 200 : 100} step={type === "AMOUNT" ? "0.01" : "1"} placeholder={type === "AMOUNT" ? "10" : "20"} />
        </div>
        {type === "PERCENT" && (
          <div>
            <label htmlFor="p-max" className={label}>{t("fields.maxDiscountDollars")}</label>
            <Input id="p-max" name="maxDiscountDollars" type="number" min={1} step="0.01" placeholder="15" />
          </div>
        )}
        <div>
          <label htmlFor="p-uses" className={label}>{t("fields.maxRedemptions")}</label>
          <Input id="p-uses" name="maxRedemptions" type="number" min={1} step="1" placeholder={t("fields.unlimited")} />
        </div>
        <div>
          <label htmlFor="p-start" className={label}>{t("fields.startsAt")}</label>
          <Input id="p-start" name="startsAt" type="date" />
        </div>
        <div>
          <label htmlFor="p-end" className={label}>{t("fields.endsAt")}</label>
          <Input id="p-end" name="endsAt" type="date" />
        </div>
      </div>
      <label className="flex items-center gap-3 text-sm text-navy">
        <input type="checkbox" name="firstBookingOnly" defaultChecked className="size-4" />
        {t("fields.firstBookingOnly")}
      </label>
      <p className="text-xs text-slate">{t("marginNote")}</p>
      <div>
        <Button type="submit" disabled={pending}>{pending ? t("saving") : t("create")}</Button>
      </div>
    </form>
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
