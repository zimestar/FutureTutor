"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import type { DailyCall } from "@daily-co/daily-js";
import { applyMessage, chunkSync, isWhiteboardMessage, type Stroke, type WhiteboardMessage } from "@/lib/whiteboard";
import { resolveParticipantRoleFromUserData } from "@/lib/videoClassroomPresentation";

/**
 * CLASSROOM-WB — keeps the shared whiteboard in sync through Daily app
 * messages. The tutor is the reference copy: a participant who joins late
 * (or reconnects) asks for the board and the tutor answers; if the tutor is
 * the one rejoining, the student answers. Observers watch only.
 */
export function useWhiteboard(callRef: RefObject<DailyCall | null>, role: "TUTOR" | "STUDENT" | "OBSERVER", connected: boolean) {
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [open, setOpenState] = useState(false);
  const [unseen, setUnseen] = useState(false);
  const strokesRef = useRef<Stroke[]>([]);
  const openRef = useRef(false);
  const mine = useRef<string[]>([]);
  const [mineCount, setMineCount] = useState(0);
  const counter = useRef(0);
  const prefix = useRef("");

  const commit = useCallback((next: Stroke[]) => {
    strokesRef.current = next;
    setStrokes(next);
  }, []);

  const send = useCallback((message: WhiteboardMessage, to: string = "*") => {
    const call = callRef.current;
    if (!call || call.isDestroyed() || role === "OBSERVER") return;
    try {
      call.sendAppMessage(message, to);
    } catch {
      // A dropped drawing message is not fatal; the next sync repairs it.
    }
  }, [callRef, role]);

  useEffect(() => {
    const call = callRef.current;
    if (!call || !connected) return;
    const onMessage = (event: unknown) => {
      const { data, fromId } = (event ?? {}) as { data?: unknown; fromId?: string };
      if (!isWhiteboardMessage(data)) return;
      if (data.wb === "sync-request") {
        if (role === "OBSERVER" || !fromId) return;
        const requester = resolveParticipantRoleFromUserData(call.participants()[fromId]?.userData);
        if (role === "TUTOR" || requester === "TUTOR") {
          for (const message of chunkSync(strokesRef.current, openRef.current)) send(message, fromId);
        }
        return;
      }
      if (data.wb === "show") {
        openRef.current = Boolean(data.on);
        setOpenState(Boolean(data.on));
        if (data.on) setUnseen(false);
        return;
      }
      if (data.wb === "sync" && data.last && data.on && !openRef.current) {
        openRef.current = true;
        setOpenState(true);
      }
      commit(applyMessage(strokesRef.current, data));
      if (!openRef.current && (data.wb === "begin" || data.wb === "sync")) setUnseen(true);
    };
    call.on("app-message", onMessage);
    // Ask whoever is already here for the current board.
    try { call.sendAppMessage({ wb: "sync-request" } satisfies WhiteboardMessage, "*"); } catch { /* not joined yet */ }
    return () => { call.off("app-message", onMessage); };
  }, [callRef, connected, role, send, commit]);

  const setOpen = useCallback((on: boolean) => {
    openRef.current = on;
    setOpenState(on);
    if (on) setUnseen(false);
    send({ wb: "show", on });
  }, [send]);

  const begin = useCallback((stroke: Omit<Stroke, "id">) => {
    if (!prefix.current) prefix.current = crypto.randomUUID().slice(0, 8);
    counter.current += 1;
    const full: Stroke = { ...stroke, id: `${prefix.current}-${counter.current}` };
    mine.current.push(full.id);
    setMineCount(mine.current.length);
    commit([...strokesRef.current, full]);
    send({ wb: "begin", stroke: full });
    return full.id;
  }, [commit, send]);

  const addPoints = useCallback((id: string, points: number[], broadcast: boolean) => {
    commit(strokesRef.current.map((s) => (s.id === id ? { ...s, points: [...s.points, ...points] } : s)));
    if (broadcast) send({ wb: "points", id, points });
  }, [commit, send]);

  const flushPoints = useCallback((id: string, points: number[]) => {
    if (points.length) send({ wb: "points", id, points });
  }, [send]);

  const setShape = useCallback((id: string, points: number[], broadcast: boolean) => {
    commit(strokesRef.current.map((s) => (s.id === id ? { ...s, points } : s)));
    if (broadcast) send({ wb: "shape", id, points });
  }, [commit, send]);

  const undo = useCallback(() => {
    const id = mine.current.pop();
    setMineCount(mine.current.length);
    if (!id) return;
    commit(strokesRef.current.filter((s) => s.id !== id));
    send({ wb: "remove", id });
  }, [commit, send]);

  const clear = useCallback(() => {
    mine.current = [];
    setMineCount(0);
    commit([]);
    send({ wb: "clear" });
  }, [commit, send]);

  return { strokes, open, unseen, setOpen, begin, addPoints, flushPoints, setShape, undo, clear, canUndo: mineCount > 0 };
}
