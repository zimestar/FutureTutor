/**
 * CLASSROOM-WB — shared whiteboard model. Pure functions only (no DOM), so
 * the sync protocol and geometry are unit-testable.
 *
 * Coordinates are normalized to the board (0..1 on both axes, fixed 16:9
 * board) so every participant sees the same drawing whatever their screen.
 * Strokes travel between participants as Daily app messages; nothing is
 * stored on FutureTutor's servers or recorded.
 */

export const WHITEBOARD_ASPECT = 16 / 9;
export const WHITEBOARD_COLORS = ["#0f172a", "#2563eb", "#dc2626", "#16a34a", "#f59e0b", "#8b5cf6"] as const;
export const WHITEBOARD_SIZES = [2, 5, 10] as const;
export type WhiteboardTool = "pen" | "highlighter" | "line" | "rect" | "ellipse" | "eraser" | "text";

export interface Stroke {
  id: string;
  tool: WhiteboardTool;
  color: string;
  size: number;
  /** Flat list [x0, y0, x1, y1, …], normalized 0..1, 3 decimals. */
  points: number[];
  /** Text tool only: the typed text (math shorthand already converted). */
  text?: string;
}

export const MAX_TEXT_CHARS = 200;

/** Messages sent through Daily's app-message channel. `wb` marks ours. */
export type WhiteboardMessage =
  | { wb: "begin"; stroke: Stroke }
  | { wb: "points"; id: string; points: number[] }
  | { wb: "shape"; id: string; points: number[] }
  | { wb: "remove"; id: string }
  | { wb: "clear" }
  | { wb: "show"; on: boolean }
  | { wb: "sync-request" }
  | { wb: "sync"; strokes: Stroke[]; on: boolean; last: boolean };

/** Daily app messages are limited in size; stay well under it. */
export const MAX_MESSAGE_CHARS = 3500;

export function round3(n: number): number {
  return Math.round(Math.min(1, Math.max(0, n)) * 1000) / 1000;
}

export function isWhiteboardMessage(data: unknown): data is WhiteboardMessage {
  if (!data || typeof data !== "object" || !("wb" in data)) return false;
  const kind = (data as { wb: unknown }).wb;
  return typeof kind === "string" && ["begin", "points", "shape", "remove", "clear", "show", "sync-request", "sync"].includes(kind);
}

const TOOLS: readonly WhiteboardTool[] = ["pen", "highlighter", "line", "rect", "ellipse", "eraser", "text"];

/** Validate a stroke received from another participant (never trust the wire). */
export function sanitizeStroke(raw: unknown): Stroke | null {
  if (!raw || typeof raw !== "object") return null;
  const s = raw as Partial<Stroke>;
  if (typeof s.id !== "string" || s.id.length > 40) return null;
  if (!TOOLS.includes(s.tool as WhiteboardTool)) return null;
  if (typeof s.color !== "string" || !/^#[0-9a-f]{6}$/i.test(s.color)) return null;
  if (typeof s.size !== "number" || s.size < 1 || s.size > 40) return null;
  if (!Array.isArray(s.points) || s.points.length > 20000 || s.points.some((p) => typeof p !== "number" || !Number.isFinite(p))) return null;
  if (s.tool === "text") {
    if (typeof s.text !== "string" || !s.text.trim() || s.text.length > MAX_TEXT_CHARS) return null;
    return { id: s.id, tool: "text", color: s.color, size: s.size, points: s.points.slice(0, 2).map(round3), text: s.text };
  }
  return { id: s.id, tool: s.tool as WhiteboardTool, color: s.color, size: s.size, points: s.points.map(round3) };
}

/** Apply a received message to the stroke list (returns a new list). */
export function applyMessage(strokes: Stroke[], message: WhiteboardMessage): Stroke[] {
  switch (message.wb) {
    case "begin": {
      const stroke = sanitizeStroke(message.stroke);
      if (!stroke || strokes.some((s) => s.id === stroke.id)) return strokes;
      return [...strokes, stroke];
    }
    case "points":
    case "shape": {
      if (!Array.isArray(message.points)) return strokes;
      const points = message.points.filter((p) => typeof p === "number" && Number.isFinite(p)).map(round3);
      return strokes.map((s) => (s.id === message.id ? { ...s, points: message.wb === "shape" ? points : [...s.points, ...points] } : s));
    }
    case "remove":
      return strokes.filter((s) => s.id !== message.id);
    case "clear":
      return [];
    case "sync": {
      const incoming = (Array.isArray(message.strokes) ? message.strokes : []).map(sanitizeStroke).filter((s): s is Stroke => s !== null);
      const known = new Set(strokes.map((s) => s.id));
      return [...strokes, ...incoming.filter((s) => !known.has(s.id))];
    }
    default:
      return strokes;
  }
}

/** Split the board into sync messages that each fit the app-message limit. */
export function chunkSync(strokes: Stroke[], on: boolean): WhiteboardMessage[] {
  const messages: WhiteboardMessage[] = [];
  let batch: Stroke[] = [];
  let size = 0;
  for (const stroke of strokes) {
    const len = JSON.stringify(stroke).length;
    if (len > MAX_MESSAGE_CHARS) continue; // a single giant stroke is skipped rather than breaking sync
    if (size + len > MAX_MESSAGE_CHARS && batch.length) {
      messages.push({ wb: "sync", strokes: batch, on, last: false });
      batch = [];
      size = 0;
    }
    batch.push(stroke);
    size += len;
  }
  messages.push({ wb: "sync", strokes: batch, on, last: true });
  return messages;
}

/** Shapes keep only their two corner points. */
export function isShape(tool: WhiteboardTool): boolean {
  return tool === "line" || tool === "rect" || tool === "ellipse";
}

/** Font size (px on a 1000px-wide board) for the text tool's three sizes. */
export function textFontPx(size: number): number {
  return 14 + size * 3;
}

/** Math symbols offered in one click under the text tool. */
export const MATH_SYMBOLS = ["²", "³", "ⁿ", "√", "π", "≤", "≥", "≠", "±", "×", "÷", "∞", "θ", "°", "∫", "Σ", "→", "½"] as const;

const SUPERSCRIPT: Record<string, string> = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "+": "⁺", "-": "⁻", "n": "ⁿ", "x": "ˣ", "(": "⁽", ")": "⁾" };
const SUBSCRIPT: Record<string, string> = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };

/**
 * Turn typed math shorthand into readable symbols:
 * x^2 → x², x^-1 → x⁻¹, x_1 → x₁, sqrt( → √(, >= → ≥, <= → ≤, != → ≠,
 * +- → ±, pi → π, theta → θ, infinity/inf → ∞, -> → →.
 */
export function toMathText(input: string): string {
  return input
    .replace(/\^\{([0-9+\-nx()]+)\}/g, (_, g: string) => [...g].map((c) => SUPERSCRIPT[c] ?? c).join(""))
    .replace(/\^([0-9+\-nx()]+)/g, (_, g: string) => [...g].map((c) => SUPERSCRIPT[c] ?? c).join(""))
    .replace(/_([0-9]+)/g, (_, g: string) => [...g].map((c) => SUBSCRIPT[c] ?? c).join(""))
    .replace(/sqrt\s*\(/gi, "√(")
    .replace(/>=/g, "≥")
    .replace(/<=/g, "≤")
    .replace(/!=/g, "≠")
    .replace(/\+-/g, "±")
    .replace(/->/g, "→")
    .replace(/\bpi\b/gi, "π")
    .replace(/\btheta\b/gi, "θ")
    .replace(/\b(infinity|inf)\b/gi, "∞");
}
