import "server-only";
import { randomUUID } from "node:crypto";

/**
 * CAMPAIGNS1 — campaign images live in a PUBLIC Supabase bucket: an email
 * client fetches them without any session. Only admins upload (checked by
 * the caller); the content is sniffed, never trusted from the browser.
 * The bucket is created on first upload if it does not exist yet.
 */
export const CAMPAIGN_ASSET_BUCKET = "email-campaign-assets";
export const MAX_CAMPAIGN_IMAGE_BYTES = 5 * 1024 * 1024;

export class CampaignAssetError extends Error {
  constructor(public readonly code: "empty" | "tooLarge" | "unsupported" | "storage") {
    super(code);
  }
}

const signatures = [
  { mime: "image/jpeg", extension: "jpg", matches: (b: Uint8Array) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  { mime: "image/png", extension: "png", matches: (b: Uint8Array) => [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((v, i) => b[i] === v) },
  { mime: "image/gif", extension: "gif", matches: (b: Uint8Array) => String.fromCharCode(...b.slice(0, 4)) === "GIF8" },
  { mime: "image/webp", extension: "webp", matches: (b: Uint8Array) => String.fromCharCode(...b.slice(0, 4)) === "RIFF" && String.fromCharCode(...b.slice(8, 12)) === "WEBP" },
] as const;

function config() {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new CampaignAssetError("storage");
  return { url, key };
}

async function ensureBucket(url: string, key: string) {
  const response = await fetch(`${url}/storage/v1/bucket`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, apikey: key, "Content-Type": "application/json" },
    body: JSON.stringify({
      id: CAMPAIGN_ASSET_BUCKET,
      name: CAMPAIGN_ASSET_BUCKET,
      public: true,
      file_size_limit: MAX_CAMPAIGN_IMAGE_BYTES,
      allowed_mime_types: signatures.map((s) => s.mime),
    }),
  });
  // 200 created; 400/409 when it already exists.
  if (!response.ok && response.status !== 400 && response.status !== 409) throw new CampaignAssetError("storage");
}

export async function uploadCampaignImage(bytes: Uint8Array) {
  if (!bytes.byteLength) throw new CampaignAssetError("empty");
  if (bytes.byteLength > MAX_CAMPAIGN_IMAGE_BYTES) throw new CampaignAssetError("tooLarge");
  const signature = signatures.find((candidate) => candidate.matches(bytes));
  if (!signature) throw new CampaignAssetError("unsupported");
  const { url, key } = config();
  const objectKey = `campaigns/${new Date().toISOString().slice(0, 7)}/${randomUUID()}.${signature.extension}`;
  const body = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
  const upload = () =>
    fetch(`${url}/storage/v1/object/${CAMPAIGN_ASSET_BUCKET}/${objectKey}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, apikey: key, "Content-Type": signature.mime, "x-upsert": "false", "Cache-Control": "max-age=31536000" },
      body,
    });
  let response = await upload();
  if (!response.ok) {
    await ensureBucket(url, key);
    response = await upload();
  }
  if (!response.ok) throw new CampaignAssetError("storage");
  return { storageKey: objectKey, publicUrl: `${url}/storage/v1/object/public/${CAMPAIGN_ASSET_BUCKET}/${objectKey}`, mimeType: signature.mime };
}
