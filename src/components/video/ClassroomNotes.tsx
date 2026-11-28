"use client";

import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";
import { useTranslations } from "next-intl";

/**
 * CLASSROOM-NOTES — private notes for the person taking them. Saved only in
 * this browser (localStorage, per session) and downloadable as a text file;
 * never sent to the other participant or to FutureTutor's servers.
 */
export function ClassroomNotes({ bookingId, onClose }: { bookingId: string; onClose: () => void }) {
  const t = useTranslations("videoClassroom.notes");
  const key = `ft-classroom-notes-${bookingId}`;
  const [text, setText] = useState(() => {
    try { return typeof window === "undefined" ? "" : window.localStorage.getItem(key) ?? ""; } catch { return ""; }
  });
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try { window.localStorage.setItem(key, text); } catch { /* storage unavailable: notes stay in memory */ }
      setSaved(true);
    }, 400);
    return () => window.clearTimeout(timer);
  }, [key, text]);

  function download() {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "futuretutor-notes.txt";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <aside className="flex h-full flex-col rounded-2xl bg-white p-4 text-navy shadow-pop" aria-label={t("title")} data-testid="classroom-notes">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-extrabold">{t("title")}</h2>
        <button type="button" onClick={onClose} aria-label={t("close")} className="flex size-9 items-center justify-center rounded-lg text-text-secondary hover:bg-neutral-100">
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>
      <p className="mt-1 text-xs leading-5 text-text-secondary">{t("privacy")}</p>
      <textarea
        value={text}
        onChange={(event) => { setText(event.target.value); setSaved(false); }}
        placeholder={t("placeholder")}
        className="mt-3 min-h-[12rem] w-full flex-1 resize-none rounded-xl border border-border bg-surface-subtle p-3 text-sm leading-6 outline-none focus:border-blue"
        aria-label={t("title")}
      />
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-text-muted" role="status">{saved ? t("saved") : t("saving")}</span>
        <button type="button" onClick={download} disabled={!text.trim()} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-blue px-3 text-sm font-bold text-white hover:bg-blue-hover disabled:opacity-40">
          <Download className="size-4" aria-hidden="true" /> {t("download")}
        </button>
      </div>
    </aside>
  );
}
