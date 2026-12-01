"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { Copy, Trash2 } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { ConfirmationDialog } from "@/components/ui/Dialog";
import { deleteCampaignAction, duplicateCampaignAction } from "@/lib/actions/emailCampaigns";

export function CampaignRowActions({ id, name, canDelete }: { id: string; name: string; canDelete: boolean }) {
  const t = useTranslations("adminCampaigns");
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <div className="flex items-center justify-end gap-1">
      <button
        type="button"
        disabled={pending}
        className="rounded-lg p-2 text-navy hover:bg-neutral-100"
        aria-label={t("list.duplicate", { name })}
        title={t("list.duplicate", { name })}
        onClick={() =>
          startTransition(async () => {
            const result = await duplicateCampaignAction(id, t("list.copySuffix"));
            if (result.ok) router.push(`/admin/campaigns/${result.data.id}`);
          })
        }
      >
        <Copy className="size-4" />
      </button>
      {canDelete && (
        <button
          type="button"
          disabled={pending}
          className="rounded-lg p-2 text-error hover:bg-red-50"
          aria-label={t("list.delete", { name })}
          title={t("list.delete", { name })}
          onClick={() => setConfirmDelete(true)}
        >
          <Trash2 className="size-4" />
        </button>
      )}
      <ConfirmationDialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={() => {
          setConfirmDelete(false);
          startTransition(async () => {
            await deleteCampaignAction(id);
            router.refresh();
          });
        }}
        title={t("list.deleteTitle")}
        description={t("list.deleteDescription", { name })}
        confirmLabel={t("list.deleteConfirm")}
        cancelLabel={t("confirmNow.cancel")}
        destructive
      />
    </div>
  );
}
