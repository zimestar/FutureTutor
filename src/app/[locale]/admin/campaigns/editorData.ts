import "server-only";
import { db } from "@/lib/db";
import { audienceSchema } from "@/lib/campaigns/audience";
import { utcToAlbertaLocal } from "@/lib/campaigns/time";
import type { EditorAsset, EditorSegment } from "@/components/admin/campaigns/CampaignEditor";

/** CAMPAIGNS1 — what every editor page needs besides the campaign itself. */
export async function loadEditorSupport(): Promise<{ assets: EditorAsset[]; segments: EditorSegment[]; minScheduleLocal: string }> {
  const [assets, segments] = await Promise.all([
    db.emailAsset.findMany({ orderBy: { createdAt: "desc" }, take: 60, select: { id: true, publicUrl: true, fileName: true } }),
    db.emailSegment.findMany({ orderBy: { createdAt: "desc" }, take: 30, select: { id: true, name: true, criteria: true } }),
  ]);
  return {
    assets: assets.map((a) => ({ id: a.id, url: a.publicUrl, fileName: a.fileName })),
    segments: segments.flatMap((s) => {
      const criteria = audienceSchema.safeParse(s.criteria);
      return criteria.success ? [{ id: s.id, name: s.name, criteria: criteria.data }] : [];
    }),
    minScheduleLocal: utcToAlbertaLocal(new Date()),
  };
}
