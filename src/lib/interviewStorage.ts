import "server-only";
import { randomUUID } from "crypto";

/**
 * TUTOR-AUTO1 — private storage for online-interview recordings, in its own
 * Supabase bucket (tutor-interview-recordings, created by the
 * 20261130130000_tutor_ai_interview migration). Same rules as the document
 * bucket: service-role key server-side only, server-generated keys
 * re-validated before every call, no public URL ever built — playback is
 * proxied by an admin-authorized route.
 */
export const TUTOR_INTERVIEW_RECORDINGS_BUCKET = "tutor-interview-recordings";
export const MAX_INTERVIEW_ANSWER_BYTES = 15 * 1024 * 1024;

export class InterviewStorageError extends Error {}

const AUDIO_TYPES: Record<string, string> = {
  "audio/webm": "webm",
  "audio/ogg": "ogg",
  "audio/mp4": "m4a",
  "audio/mpeg": "mp3",
  "audio/wav": "wav",
};
const KEY_PATTERN = /^tutors\/[^/]+\/interview\/[0-9a-f-]{36}\/[0-9a-f-]{36}\.(webm|ogg|m4a|mp3|wav)$/;

/** Normalises a browser MediaRecorder type ("audio/webm;codecs=opus") to a stored one, or null. */
export function normaliseAudioMimeType(raw: string): string | null {
  const base = raw.split(";")[0].trim().toLowerCase();
  return AUDIO_TYPES[base] ? base : null;
}

export function isManagedInterviewKey(key: string): boolean {
  return KEY_PATTERN.test(key);
}

export function generateInterviewAnswerKey(input: { userId: string; mimeType: string }): string {
  const extension = AUDIO_TYPES[input.mimeType];
  if (!extension) throw new InterviewStorageError("Unsupported audio type");
  return `tutors/${input.userId}/interview/${randomUUID()}/${randomUUID()}.${extension}`;
}

function config() {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) throw new InterviewStorageError("Supabase storage is not configured");
  return { url, serviceRoleKey };
}

function objectUrl(base: string, key: string): string {
  if (!isManagedInterviewKey(key)) throw new InterviewStorageError("Invalid interview recording key");
  return `${base}/storage/v1/object/${TUTOR_INTERVIEW_RECORDINGS_BUCKET}/${key.split("/").map(encodeURIComponent).join("/")}`;
}

export async function putInterviewRecording(key: string, mimeType: string, buffer: Buffer): Promise<void> {
  const { url, serviceRoleKey } = config();
  const response = await fetch(objectUrl(url, key), {
    method: "POST",
    headers: { Authorization: `Bearer ${serviceRoleKey}`, apikey: serviceRoleKey, "Content-Type": mimeType, "x-upsert": "false" },
    body: buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength) as ArrayBuffer,
  });
  if (!response.ok) throw new InterviewStorageError(`Recording upload failed (${response.status})`);
}

export async function getInterviewRecording(key: string): Promise<Buffer> {
  const { url, serviceRoleKey } = config();
  const response = await fetch(objectUrl(url, key), {
    headers: { Authorization: `Bearer ${serviceRoleKey}`, apikey: serviceRoleKey },
    cache: "no-store",
  });
  if (!response.ok) throw new InterviewStorageError(`Recording retrieval failed (${response.status})`);
  return Buffer.from(await response.arrayBuffer());
}

export async function deleteInterviewRecording(key: string): Promise<void> {
  const { url, serviceRoleKey } = config();
  const response = await fetch(objectUrl(url, key), {
    method: "DELETE",
    headers: { Authorization: `Bearer ${serviceRoleKey}`, apikey: serviceRoleKey },
  });
  if (!response.ok && response.status !== 404) throw new InterviewStorageError(`Recording deletion failed (${response.status})`);
}
