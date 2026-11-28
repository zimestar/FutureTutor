import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { applyMessage, chunkSync, isWhiteboardMessage, MAX_MESSAGE_CHARS, sanitizeStroke, toMathText, type Stroke } from "@/lib/whiteboard";

const stroke = (id: string, n = 4): Stroke => ({ id, tool: "pen", color: "#2563eb", size: 5, points: Array.from({ length: n }, (_, i) => (i % 10) / 10) });

describe("CLASSROOM-WB — shared whiteboard sync", () => {
  it("builds the board from begin, points, shape, remove and clear messages", () => {
    let board: Stroke[] = [];
    board = applyMessage(board, { wb: "begin", stroke: stroke("a-1", 2) });
    board = applyMessage(board, { wb: "points", id: "a-1", points: [0.5, 0.5] });
    expect(board[0].points).toEqual([0, 0.1, 0.5, 0.5]);
    board = applyMessage(board, { wb: "begin", stroke: { ...stroke("a-2", 4), tool: "rect" } });
    board = applyMessage(board, { wb: "shape", id: "a-2", points: [0.1, 0.1, 0.9, 0.9] });
    expect(board[1].points).toEqual([0.1, 0.1, 0.9, 0.9]);
    board = applyMessage(board, { wb: "begin", stroke: stroke("a-1", 2) }); // duplicate begin ignored
    expect(board).toHaveLength(2);
    board = applyMessage(board, { wb: "remove", id: "a-1" });
    expect(board.map((s) => s.id)).toEqual(["a-2"]);
    expect(applyMessage(board, { wb: "clear" })).toEqual([]);
  });

  it("rejects malformed strokes from the wire and clamps coordinates", () => {
    expect(sanitizeStroke({ ...stroke("x"), color: "red;background:url(x)" })).toBeNull();
    expect(sanitizeStroke({ ...stroke("x"), tool: "script" })).toBeNull();
    expect(sanitizeStroke({ ...stroke("x"), size: 500 })).toBeNull();
    expect(sanitizeStroke({ ...stroke("x"), points: [0.2, "1"] })).toBeNull();
    expect(sanitizeStroke({ ...stroke("x"), points: [-3, 7] })?.points).toEqual([0, 1]);
    expect(isWhiteboardMessage({ wb: "begin" })).toBe(true);
    expect(isWhiteboardMessage({ type: "chat" })).toBe(false);
  });

  it("splits a late-join sync into messages under the app-message size limit and merges without duplicates", () => {
    const strokes = Array.from({ length: 60 }, (_, i) => stroke(`t-${i}`, 60));
    const messages = chunkSync(strokes, true);
    expect(messages.length).toBeGreaterThan(1);
    for (const m of messages) expect(JSON.stringify(m).length).toBeLessThan(MAX_MESSAGE_CHARS + 200);
    expect(messages.at(-1)).toMatchObject({ wb: "sync", last: true, on: true });
    let board: Stroke[] = [strokes[0]];
    for (const m of messages) board = applyMessage(board, m);
    expect(board).toHaveLength(60);
  });

  it("keeps notes private and never adds an unlogged tutor–student chat channel", () => {
    const notes = readFileSync("src/components/video/ClassroomNotes.tsx", "utf8");
    expect(notes).toContain("localStorage");
    expect(notes).not.toContain("sendAppMessage");
    const classroom = readFileSync("src/components/video/VideoClassroom.tsx", "utf8");
    expect(classroom).not.toMatch(/chat/i);
  });

  it("syncs typed text and converts math shorthand", () => {
    const text = { id: "t-1", tool: "text" as const, color: "#dc2626", size: 5, points: [0.2, 0.3], text: toMathText("f(x) = 3x^2 - 2x + 1") };
    expect(text.text).toBe("f(x) = 3x² - 2x + 1");
    expect(applyMessage([], { wb: "begin", stroke: text })[0]).toMatchObject({ tool: "text", text: "f(x) = 3x² - 2x + 1" });
    expect(sanitizeStroke({ ...text, text: "" })).toBeNull();
    expect(sanitizeStroke({ ...text, text: "x".repeat(201) })).toBeNull();
    expect(toMathText("sqrt(16) >= x_1 != pi, x^{n+1}, a +- b -> inf")).toBe("√(16) ≥ x₁ ≠ π, xⁿ⁺¹, a ± b → ∞");
    expect(toMathText("pizza")).toBe("pizza");
  });
});
