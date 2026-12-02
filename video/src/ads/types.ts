import type React from "react";
import type { SceneCtx } from "./kit";

export interface Cue {
  /** Scene-local frame; may be negative (starts before the scene, e.g. a riser). */
  at: number;
  sfx: "whoosh" | "swoosh" | "pop" | "click" | "notify" | "success" | "riser" | "impact" | "tick" | "shimmer";
  volume?: number;
}

export interface SceneDef {
  Visual: React.FC;
  cues?: (ctx: SceneCtx) => Cue[];
  /** Full-bleed scenes hide the brand watermark. */
  watermark?: boolean;
  /** No automatic whoosh at the scene start. */
  quietStart?: boolean;
}
