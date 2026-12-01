"use server";

import { revalidatePath } from "next/cache";
import { after } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { getAppBaseUrl } from "@/lib/appUrl";
import { writeAuditLog } from "@/lib/audit";
import { audienceSchema, CAMPAIGN_CATEGORIES, type AudienceCriteria } from "@/lib/campaigns/audience";
import { campaignContentSchema, type CampaignContent } from "@/lib/campaigns/content";
import { albertaLocalToUtc } from "@/lib/campaigns/time";
import { CampaignAssetError, uploadCampaignImage } from "@/lib/campaigns/assetStorage";
import { countAudience, type AudienceCount, type CampaignKindValue } from "@/services/campaignAudience";
import {
  CampaignError,
  createCampaign,
  deleteCampaign,
  duplicateCampaign,
  processDueCampaigns,
  scheduleCampaign,
  sendCampaignTest,
  unscheduleCampaign,
  updateCampaign,
  type CampaignInput,
} from "@/services/emailCampaigns";

/**
 * CAMPAIGNS1 — email campaigns are reserved to the super administrator
 * (they can reach every account). Every action re-checks the role.
 */
export type CampaignActionResult<T = undefined> = { ok: true; data: T } | { ok: false; error: string };

async function requireSuperAdmin() {
  const session = await auth();
  const user = session?.user;
  if (!user?.id || user.role !== "SUPER_ADMIN") return null;
  return { id: user.id, email: user.email ?? "", name: user.name ?? null };
}

function fail(error: unknown): { ok: false; error: string } {
  if (error instanceof CampaignError || error instanceof CampaignAssetError) return { ok: false, error: error.code };
  console.error("[campaigns] action failed", error instanceof Error ? error.message : String(error));
  return { ok: false, error: "unexpected" };
}

function readInput(raw: CampaignInput): CampaignInput | null {
  const audience = audienceSchema.safeParse(raw.audience);
  const content = campaignContentSchema.safeParse(raw.content);
  if (!audience.success || !content.success) return null;
  if (!(CAMPAIGN_CATEGORIES as readonly string[]).includes(raw.category)) return null;
  if (raw.kind !== "SERVICE" && raw.kind !== "MARKETING") return null;
  return { name: String(raw.name ?? ""), category: raw.category, kind: raw.kind, audience: audience.data, content: content.data };
}

function revalidate() {
  revalidatePath("/[locale]/admin/campaigns", "layout");
}

export async function countAudienceAction(audience: AudienceCriteria, kind: CampaignKindValue): Promise<CampaignActionResult<AudienceCount>> {
  if (!(await requireSuperAdmin())) return { ok: false, error: "forbidden" };
  const parsed = audienceSchema.safeParse(audience);
  if (!parsed.success) return { ok: false, error: "invalidInput" };
  try {
    return { ok: true, data: await countAudience(parsed.data, kind === "MARKETING" ? "MARKETING" : "SERVICE") };
  } catch (error) {
    return fail(error);
  }
}

export async function saveCampaignAction(id: string | null, raw: CampaignInput): Promise<CampaignActionResult<{ id: string }>> {
  const admin = await requireSuperAdmin();
  if (!admin) return { ok: false, error: "forbidden" };
  const input = readInput(raw);
  if (!input) return { ok: false, error: "invalidInput" };
  try {
    if (id) {
      await updateCampaign(id, input, admin.id);
      revalidate();
      return { ok: true, data: { id } };
    }
    const created = await createCampaign(input, admin.id);
    revalidate();
    return { ok: true, data: { id: created.id } };
  } catch (error) {
    return fail(error);
  }
}

export async function sendCampaignTestAction(kind: CampaignKindValue, content: CampaignContent): Promise<CampaignActionResult<{ locales: string[]; to: string }>> {
  const admin = await requireSuperAdmin();
  if (!admin?.email) return { ok: false, error: "forbidden" };
  const parsed = campaignContentSchema.safeParse(content);
  if (!parsed.success) return { ok: false, error: "invalidInput" };
  try {
    const locales = await sendCampaignTest({
      kind: kind === "MARKETING" ? "MARKETING" : "SERVICE",
      content: parsed.data,
      to: admin.email,
      userId: admin.id,
      firstName: admin.name?.split(/\s+/)[0] ?? null,
      baseUrl: await getAppBaseUrl(),
      adminId: admin.id,
    });
    return { ok: true, data: { locales, to: admin.email } };
  } catch (error) {
    return fail(error);
  }
}

/** Saves the editor state, then schedules it — `when` is an Alberta datetime-local value or "now". */
export async function scheduleCampaignAction(id: string | null, raw: CampaignInput, when: string): Promise<CampaignActionResult<{ id: string; audience: number }>> {
  const admin = await requireSuperAdmin();
  if (!admin) return { ok: false, error: "forbidden" };
  const input = readInput(raw);
  if (!input) return { ok: false, error: "invalidInput" };
  const at = when === "now" ? new Date() : albertaLocalToUtc(when);
  if (!at) return { ok: false, error: "invalidDate" };
  try {
    const campaignId = id ?? (await createCampaign(input, admin.id)).id;
    if (id) await updateCampaign(id, input, admin.id);
    const count = await scheduleCampaign(campaignId, at, await getAppBaseUrl(), admin.id);
    if (when === "now") {
      after(async () => {
        await processDueCampaigns().catch((error) => console.error("[campaigns] immediate send failed", error instanceof Error ? error.message : String(error)));
      });
    }
    revalidate();
    return { ok: true, data: { id: campaignId, audience: count.total } };
  } catch (error) {
    return fail(error);
  }
}

export async function unscheduleCampaignAction(id: string): Promise<CampaignActionResult> {
  const admin = await requireSuperAdmin();
  if (!admin) return { ok: false, error: "forbidden" };
  try {
    await unscheduleCampaign(id, admin.id);
    revalidate();
    return { ok: true, data: undefined };
  } catch (error) {
    return fail(error);
  }
}

export async function deleteCampaignAction(id: string): Promise<CampaignActionResult> {
  const admin = await requireSuperAdmin();
  if (!admin) return { ok: false, error: "forbidden" };
  try {
    await deleteCampaign(id, admin.id);
    revalidate();
    return { ok: true, data: undefined };
  } catch (error) {
    return fail(error);
  }
}

export async function duplicateCampaignAction(id: string, copySuffix: string): Promise<CampaignActionResult<{ id: string }>> {
  const admin = await requireSuperAdmin();
  if (!admin) return { ok: false, error: "forbidden" };
  try {
    const copy = await duplicateCampaign(id, admin.id, copySuffix.slice(0, 20));
    revalidate();
    return { ok: true, data: { id: copy.id } };
  } catch (error) {
    return fail(error);
  }
}

export async function uploadCampaignImageAction(formData: FormData): Promise<CampaignActionResult<{ id: string; url: string; fileName: string }>> {
  const admin = await requireSuperAdmin();
  if (!admin) return { ok: false, error: "forbidden" };
  const file = formData.get("file");
  if (!(file instanceof File)) return { ok: false, error: "empty" };
  try {
    const stored = await uploadCampaignImage(new Uint8Array(await file.arrayBuffer()));
    const asset = await db.emailAsset.create({
      data: {
        storageKey: stored.storageKey,
        publicUrl: stored.publicUrl,
        fileName: file.name.slice(0, 200) || "image",
        mimeType: stored.mimeType,
        sizeBytes: file.size,
        uploadedById: admin.id,
      },
    });
    await writeAuditLog({ actorUserId: admin.id, action: "campaign.assetUploaded", entityType: "EmailAsset", entityId: asset.id });
    return { ok: true, data: { id: asset.id, url: asset.publicUrl, fileName: asset.fileName } };
  } catch (error) {
    return fail(error);
  }
}

export async function saveSegmentAction(name: string, audience: AudienceCriteria): Promise<CampaignActionResult<{ id: string; name: string }>> {
  const admin = await requireSuperAdmin();
  if (!admin) return { ok: false, error: "forbidden" };
  const parsed = audienceSchema.safeParse(audience);
  const cleanName = name.trim().slice(0, 80);
  if (!parsed.success || !cleanName) return { ok: false, error: "invalidInput" };
  const segment = await db.emailSegment.create({ data: { name: cleanName, criteria: parsed.data, createdById: admin.id } });
  return { ok: true, data: { id: segment.id, name: segment.name } };
}

export async function deleteSegmentAction(id: string): Promise<CampaignActionResult> {
  if (!(await requireSuperAdmin())) return { ok: false, error: "forbidden" };
  await db.emailSegment.deleteMany({ where: { id } });
  return { ok: true, data: undefined };
}
