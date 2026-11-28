"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Circle, Download, Eraser, Highlighter, Minus, Pencil, Square, Trash2, Type, Undo2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { isShape, MATH_SYMBOLS, MAX_TEXT_CHARS, round3, textFontPx, toMathText, WHITEBOARD_ASPECT, WHITEBOARD_COLORS, WHITEBOARD_SIZES, type Stroke, type WhiteboardTool } from "@/lib/whiteboard";
import type { useWhiteboard } from "@/components/video/useWhiteboard";

type Board = ReturnType<typeof useWhiteboard>;

const TOOL_ICONS: Record<WhiteboardTool, typeof Pencil> = { pen: Pencil, highlighter: Highlighter, text: Type, line: Minus, rect: Square, ellipse: Circle, eraser: Eraser };
const TOOL_ORDER: WhiteboardTool[] = ["pen", "highlighter", "text", "line", "rect", "ellipse", "eraser"];

function drawStroke(ctx: CanvasRenderingContext2D, stroke: Stroke, w: number, h: number) {
  const p = stroke.points;
  if (p.length < 2) return;
  const scale = w / 1000; // sizes are expressed for a 1000px-wide board
  if (stroke.tool === "text") {
    if (!stroke.text) return;
    ctx.save();
    ctx.fillStyle = stroke.color;
    ctx.textBaseline = "top";
    ctx.font = `600 ${Math.max(8, textFontPx(stroke.size) * scale)}px "Cambria Math", "STIX Two Math", "Segoe UI", system-ui, sans-serif`;
    ctx.fillText(stroke.text, p[0] * w, p[1] * h);
    ctx.restore();
    return;
  }
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = stroke.tool === "eraser" ? "#ffffff" : stroke.color;
  ctx.globalAlpha = stroke.tool === "highlighter" ? 0.35 : 1;
  ctx.lineWidth = Math.max(1, stroke.size * scale * (stroke.tool === "highlighter" ? 3 : stroke.tool === "eraser" ? 4 : 1));
  ctx.beginPath();
  if (isShape(stroke.tool)) {
    const [x0, y0] = [p[0] * w, p[1] * h];
    const [x1, y1] = p.length >= 4 ? [p[2] * w, p[3] * h] : [x0, y0];
    if (stroke.tool === "line") { ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); }
    if (stroke.tool === "rect") ctx.rect(Math.min(x0, x1), Math.min(y0, y1), Math.abs(x1 - x0), Math.abs(y1 - y0));
    if (stroke.tool === "ellipse") ctx.ellipse((x0 + x1) / 2, (y0 + y1) / 2, Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2, 0, 0, Math.PI * 2);
  } else {
    ctx.moveTo(p[0] * w, p[1] * h);
    if (p.length === 2) ctx.lineTo(p[0] * w + 0.1, p[1] * h + 0.1);
    for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i] * w, p[i + 1] * h);
  }
  ctx.stroke();
  ctx.restore();
}

/** CLASSROOM-WB — the shared board: a fixed 16:9 white canvas, letterboxed in its stage. */
export function ClassroomWhiteboard({ board, canDraw, canClear }: { board: Board; canDraw: boolean; canClear: boolean }) {
  const t = useTranslations("videoClassroom.whiteboard");
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [tool, setTool] = useState<WhiteboardTool>("pen");
  const [color, setColor] = useState<string>(WHITEBOARD_COLORS[0]);
  const [width, setWidth] = useState<number>(WHITEBOARD_SIZES[1]);
  const active = useRef<{ id: string; buffer: number[]; last: number; start: [number, number] } | null>(null);
  const [draft, setDraft] = useState<{ x: number; y: number; value: string } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function commitDraft() {
    if (draft && draft.value.trim()) {
      board.begin({ tool: "text", color, size: width, points: [draft.x, draft.y], text: toMathText(draft.value.trim()).slice(0, MAX_TEXT_CHARS) });
    }
    setDraft(null);
  }

  function insertSymbol(symbol: string) {
    if (!draft) return;
    const input = inputRef.current;
    const at = input?.selectionStart ?? draft.value.length;
    const value = (draft.value.slice(0, at) + symbol + draft.value.slice(at)).slice(0, MAX_TEXT_CHARS);
    setDraft({ ...draft, value });
    requestAnimationFrame(() => { input?.focus(); input?.setSelectionRange(at + symbol.length, at + symbol.length); });
  }

  // Fit the 16:9 board inside the stage.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fit = () => {
      const { width: sw, height: sh } = stage.getBoundingClientRect();
      const w = Math.min(sw, sh * WHITEBOARD_ASPECT);
      setSize({ w: Math.floor(w), h: Math.floor(w / WHITEBOARD_ASPECT) });
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  // Redraw everything whenever the strokes or the size change.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !size.w) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size.w * dpr;
    canvas.height = size.h * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size.w, size.h);
    for (const stroke of board.strokes) drawStroke(ctx, stroke, size.w, size.h);
  }, [board.strokes, size]);

  function point(event: ReactPointerEvent<HTMLCanvasElement>): [number, number] {
    const rect = event.currentTarget.getBoundingClientRect();
    return [round3((event.clientX - rect.left) / rect.width), round3((event.clientY - rect.top) / rect.height)];
  }

  function onDown(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (!canDraw) return;
    const [x, y] = point(event);
    if (tool === "text") {
      if (draft?.value.trim()) commitDraft();
      setDraft({ x, y, value: "" });
      requestAnimationFrame(() => inputRef.current?.focus());
      return;
    }
    event.currentTarget.setPointerCapture(event.pointerId);
    const id = board.begin({ tool, color, size: width, points: isShape(tool) ? [x, y, x, y] : [x, y] });
    active.current = { id, buffer: [], last: event.timeStamp, start: [x, y] };
  }

  function onMove(event: ReactPointerEvent<HTMLCanvasElement>) {
    const current = active.current;
    if (!current) return;
    const [x, y] = point(event);
    const now = event.timeStamp;
    const broadcast = now - current.last > 40;
    if (isShape(tool)) {
      board.setShape(current.id, [...current.start, x, y], broadcast);
    } else {
      current.buffer.push(x, y);
      board.addPoints(current.id, [x, y], false);
      if (broadcast) { board.flushPoints(current.id, current.buffer); current.buffer = []; }
    }
    if (broadcast) current.last = now;
  }

  function onUp(event: ReactPointerEvent<HTMLCanvasElement>) {
    const current = active.current;
    if (!current) return;
    active.current = null;
    if (isShape(tool)) {
      const [x, y] = point(event);
      board.setShape(current.id, [...current.start, x, y], true);
    } else {
      board.flushPoints(current.id, current.buffer);
    }
  }

  function download() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = "futuretutor-tableau.png";
    link.click();
  }

  return (
    <div className="flex h-full min-h-0 flex-col gap-2" data-testid="classroom-whiteboard">
      {canDraw && (
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-white/10 p-1.5" role="toolbar" aria-label={t("toolbar")}>
          {TOOL_ORDER.map((name) => {
            const Icon = TOOL_ICONS[name];
            return (
              <button key={name} type="button" onClick={() => setTool(name)} aria-pressed={tool === name} title={t(`tools.${name}`)} aria-label={t(`tools.${name}`)}
                className={cn("flex size-9 items-center justify-center rounded-lg", tool === name ? "bg-white text-navy" : "text-white hover:bg-white/15")}>
                <Icon className="size-4" aria-hidden="true" />
              </button>
            );
          })}
          <span className="mx-1 h-6 w-px bg-white/20" aria-hidden="true" />
          {WHITEBOARD_COLORS.map((c) => (
            <button key={c} type="button" onClick={() => { setColor(c); if (tool === "eraser") setTool("pen"); }} aria-pressed={color === c} aria-label={t("color", { color: c })} title={t("color", { color: c })}
              className={cn("size-7 rounded-full border-2", color === c ? "border-white ring-2 ring-white/60" : "border-white/30")} style={{ backgroundColor: c }} />
          ))}
          <span className="mx-1 h-6 w-px bg-white/20" aria-hidden="true" />
          {WHITEBOARD_SIZES.map((s) => (
            <button key={s} type="button" onClick={() => setWidth(s)} aria-pressed={width === s} aria-label={t("size", { size: s })} title={t("size", { size: s })}
              className={cn("flex size-9 items-center justify-center rounded-lg", width === s ? "bg-white" : "hover:bg-white/15")}>
              <span className={cn("rounded-full", width === s ? "bg-navy" : "bg-white")} style={{ width: s + 3, height: s + 3 }} />
            </button>
          ))}
          <span className="ml-auto flex gap-1.5">
            <button type="button" onClick={board.undo} disabled={!board.canUndo} title={t("undo")} aria-label={t("undo")} className="flex size-9 items-center justify-center rounded-lg text-white hover:bg-white/15 disabled:opacity-40">
              <Undo2 className="size-4" aria-hidden="true" />
            </button>
            {canClear && (
              <button type="button" onClick={board.clear} title={t("clear")} aria-label={t("clear")} className="flex size-9 items-center justify-center rounded-lg text-white hover:bg-white/15">
                <Trash2 className="size-4" aria-hidden="true" />
              </button>
            )}
            <button type="button" onClick={download} title={t("download")} aria-label={t("download")} className="flex size-9 items-center justify-center rounded-lg text-white hover:bg-white/15">
              <Download className="size-4" aria-hidden="true" />
            </button>
          </span>
        </div>
      )}
      {canDraw && tool === "text" && (
        <div className="flex flex-wrap items-center gap-1 rounded-xl bg-white/10 p-1.5" role="toolbar" aria-label={t("mathToolbar")}>
          <span className="px-1.5 text-xs font-bold text-white/70">{draft ? t("mathHint") : t("textHint")}</span>
          {MATH_SYMBOLS.map((symbol) => (
            <button key={symbol} type="button" disabled={!draft} onMouseDown={(e) => e.preventDefault()} onClick={() => insertSymbol(symbol)}
              className="flex h-8 min-w-8 items-center justify-center rounded-lg bg-white/10 px-1.5 text-base font-semibold text-white hover:bg-white/20 disabled:opacity-40">
              {symbol}
            </button>
          ))}
        </div>
      )}
      <div ref={stageRef} className="flex min-h-[14rem] flex-1 items-center justify-center overflow-hidden rounded-xl bg-neutral-800">
        <div className="relative" style={{ width: size.w, height: size.h }}>
        {draft && (
          <input
            ref={inputRef}
            value={draft.value}
            maxLength={MAX_TEXT_CHARS}
            onChange={(e) => setDraft({ ...draft, value: e.target.value })}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); commitDraft(); } if (e.key === "Escape") setDraft(null); }}
            onBlur={commitDraft}
            placeholder={t("textPlaceholder")}
            aria-label={t("textPlaceholder")}
            className="absolute z-10 min-w-40 rounded border-2 border-dashed border-blue bg-white/90 px-1 py-0.5 font-semibold outline-none"
            style={{ left: draft.x * size.w, top: draft.y * size.h, color, fontSize: Math.max(12, textFontPx(width) * (size.w / 1000)), maxWidth: size.w - draft.x * size.w }}
          />
        )}
        <canvas
          ref={canvasRef}
          style={{ width: size.w, height: size.h }}
          className={cn("touch-none rounded-lg bg-white shadow-pop", canDraw ? "cursor-crosshair" : "cursor-default")}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          aria-label={canDraw ? t("canvas") : t("canvasReadOnly")}
          role="img"
        />
        </div>
      </div>
    </div>
  );
}
