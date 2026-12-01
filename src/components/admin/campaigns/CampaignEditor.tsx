"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import {
  ArrowDown,
  ArrowUp,
  Bookmark,
  CalendarClock,
  Check,
  Heading1,
  Image as ImageIcon,
  Minus,
  Monitor,
  MousePointerClick,
  Send,
  Smartphone,
  Trash2,
  Type,
  Upload,
  Users,
} from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/Button";
import { Surface } from "@/components/ui/Surface";
import { Input, Select } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Form";
import { ConfirmationDialog, Dialog } from "@/components/ui/Dialog";
import { cn } from "@/lib/utils";
import {
  AUDIENCE_ROLES,
  CAMPAIGN_CATEGORIES,
  PROVINCES,
  TUTOR_STAGES,
  type AudienceCriteria,
} from "@/lib/campaigns/audience";
import {
  campaignFooter,
  emptyVersion,
  isVersionReady,
  renderCampaignHtml,
  type CampaignBlock,
  type CampaignBlockType,
  type CampaignContent,
  type CampaignLocale,
  type CampaignVersion,
} from "@/lib/campaigns/content";
import {
  countAudienceAction,
  deleteSegmentAction,
  saveCampaignAction,
  saveSegmentAction,
  scheduleCampaignAction,
  sendCampaignTestAction,
  unscheduleCampaignAction,
  uploadCampaignImageAction,
} from "@/lib/actions/emailCampaigns";
import type { AudienceCount } from "@/services/campaignAudience";

type Kind = "SERVICE" | "MARKETING";
export interface EditorAsset {
  id: string;
  url: string;
  fileName: string;
}
export interface EditorSegment {
  id: string;
  name: string;
  criteria: AudienceCriteria;
}
export interface EditorCampaign {
  id: string | null;
  name: string;
  category: string;
  kind: Kind;
  status: "DRAFT" | "SCHEDULED";
  audience: AudienceCriteria;
  content: CampaignContent;
  scheduledLocal: string | null;
}

const newId = () => Math.random().toString(36).slice(2, 10);

function newBlock(type: CampaignBlockType): CampaignBlock {
  switch (type) {
    case "heading":
      return { id: newId(), type, text: "" };
    case "text":
      return { id: newId(), type, text: "" };
    case "image":
      return { id: newId(), type, url: "", alt: "", href: "" };
    case "button":
      return { id: newId(), type, label: "", url: "https://futuretutor.ca" };
    case "divider":
      return { id: newId(), type };
  }
}

const BLOCK_ICONS: Record<CampaignBlockType, typeof Type> = {
  heading: Heading1,
  text: Type,
  image: ImageIcon,
  button: MousePointerClick,
  divider: Minus,
};

function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors",
        active ? "border-blue bg-blue text-white" : "border-neutral-200 bg-white text-navy hover:border-neutral-300"
      )}
    >
      {children}
    </button>
  );
}

export function CampaignEditor({
  initial,
  assets: initialAssets,
  segments: initialSegments,
  previewName,
  minScheduleLocal,
}: {
  initial: EditorCampaign;
  assets: EditorAsset[];
  segments: EditorSegment[];
  previewName: string | null;
  minScheduleLocal: string;
}) {
  const t = useTranslations("adminCampaigns");
  const router = useRouter();
  const [id, setId] = useState(initial.id);
  const [name, setName] = useState(initial.name);
  const [category, setCategory] = useState(initial.category);
  const [kind, setKind] = useState<Kind>(initial.kind);
  const [audience, setAudience] = useState<AudienceCriteria>(initial.audience);
  const [content, setContent] = useState<CampaignContent>({ fr: initial.content.fr ?? emptyVersion(), en: initial.content.en ?? emptyVersion() });
  const [lang, setLang] = useState<CampaignLocale>("fr");
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [count, setCount] = useState<AudienceCount | null>(null);
  const [assets, setAssets] = useState(initialAssets);
  const [segments, setSegments] = useState(initialSegments);
  const [segmentName, setSegmentName] = useState("");
  const [scheduleAt, setScheduleAt] = useState(initial.scheduledLocal ?? "");
  const [status, setStatus] = useState(initial.status);
  const [notice, setNotice] = useState<{ tone: "ok" | "error"; text: string } | null>(null);
  const [confirmNow, setConfirmNow] = useState(false);
  const [libraryFor, setLibraryFor] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const [uploading, setUploading] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const uploadTarget = useRef<string | null>(null);

  const version = content[lang] ?? emptyVersion();
  const frReady = isVersionReady(content.fr);
  const enReady = isVersionReady(content.en);

  // Live audience size (debounced).
  useEffect(() => {
    const timer = setTimeout(async () => {
      const result = await countAudienceAction(audience, kind);
      setCount(result.ok ? result.data : null);
    }, 400);
    return () => clearTimeout(timer);
  }, [audience, kind]);

  const previewHtml = useMemo(
    () =>
      renderCampaignHtml({
        locale: lang,
        version,
        firstName: previewName,
        footer: campaignFooter(kind, lang, "https://futuretutor.ca"),
      }),
    [lang, version, previewName, kind]
  );

  const input = () => ({ name, category, kind, audience, content });
  const errorText = (code: string) => (t.has(`errors.${code}`) ? t(`errors.${code}`) : t("errors.unexpected"));

  function setVersion(next: Partial<CampaignVersion>) {
    setContent((current) => ({ ...current, [lang]: { ...(current[lang] ?? emptyVersion()), ...next } }));
  }
  function setBlocks(update: (blocks: CampaignBlock[]) => CampaignBlock[]) {
    setVersion({ blocks: update(version.blocks) });
  }
  function patchBlock(blockId: string, patch: Partial<CampaignBlock>) {
    setBlocks((blocks) => blocks.map((b) => (b.id === blockId ? ({ ...b, ...patch } as CampaignBlock) : b)));
  }
  function moveBlock(index: number, delta: number) {
    setBlocks((blocks) => {
      const next = [...blocks];
      const target = index + delta;
      if (target < 0 || target >= next.length) return blocks;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }
  function copyFromOther() {
    const other = lang === "fr" ? content.en : content.fr;
    if (!other) return;
    setVersion({ subject: other.subject, preheader: other.preheader, blocks: other.blocks.map((b) => ({ ...b, id: newId() })) });
  }

  function save() {
    setNotice(null);
    startTransition(async () => {
      const result = await saveCampaignAction(id, input());
      if (!result.ok) return setNotice({ tone: "error", text: errorText(result.error) });
      setNotice({ tone: "ok", text: t("notices.saved") });
      if (!id) {
        setId(result.data.id);
        router.replace(`/admin/campaigns/${result.data.id}`);
      }
    });
  }
  function sendTest() {
    setNotice(null);
    startTransition(async () => {
      const result = await sendCampaignTestAction(kind, content);
      if (!result.ok) return setNotice({ tone: "error", text: errorText(result.error) });
      setNotice({ tone: "ok", text: t("notices.testSent", { to: result.data.to, languages: result.data.locales.join(" + ").toUpperCase() }) });
    });
  }
  function schedule(when: string) {
    setNotice(null);
    startTransition(async () => {
      const result = await scheduleCampaignAction(id, input(), when);
      if (!result.ok) return setNotice({ tone: "error", text: errorText(result.error) });
      if (when === "now") {
        router.push(`/admin/campaigns/${result.data.id}`);
        router.refresh();
        return;
      }
      setStatus("SCHEDULED");
      setNotice({ tone: "ok", text: t("notices.scheduled", { count: result.data.audience }) });
      if (!id) {
        setId(result.data.id);
        router.replace(`/admin/campaigns/${result.data.id}`);
      }
    });
  }
  function unschedule() {
    if (!id) return;
    startTransition(async () => {
      const result = await unscheduleCampaignAction(id);
      if (!result.ok) return setNotice({ tone: "error", text: errorText(result.error) });
      setStatus("DRAFT");
      setNotice({ tone: "ok", text: t("notices.unscheduled") });
    });
  }
  function saveSegment() {
    if (!segmentName.trim()) return;
    startTransition(async () => {
      const result = await saveSegmentAction(segmentName, audience);
      if (!result.ok) return setNotice({ tone: "error", text: errorText(result.error) });
      setSegments((list) => [{ id: result.data.id, name: result.data.name, criteria: audience }, ...list]);
      setSegmentName("");
      setNotice({ tone: "ok", text: t("notices.segmentSaved") });
    });
  }
  function removeSegment(segmentId: string) {
    startTransition(async () => {
      await deleteSegmentAction(segmentId);
      setSegments((list) => list.filter((s) => s.id !== segmentId));
    });
  }
  async function upload(file: File, blockId: string) {
    setUploading(blockId);
    const form = new FormData();
    form.set("file", file);
    const result = await uploadCampaignImageAction(form);
    setUploading(null);
    if (!result.ok) return setNotice({ tone: "error", text: errorText(result.error) });
    setAssets((list) => [{ id: result.data.id, url: result.data.url, fileName: result.data.fileName }, ...list]);
    patchBlock(blockId, { url: result.data.url } as Partial<CampaignBlock>);
  }

  const stageVisible = audience.roles.length === 0 || audience.roles.includes("TUTOR");

  return (
    <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,440px)]">
      <div className="min-w-0 space-y-6">
        {/* 1. Campaign */}
        <Surface aria-labelledby="campaign-settings">
          <h2 id="campaign-settings" className="text-lg font-extrabold text-navy">{t("editor.settingsTitle")}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-navy sm:col-span-2">
              {t("editor.name")}
              <Input className="mt-1.5" value={name} onChange={(e) => setName(e.target.value)} placeholder={t("editor.namePlaceholder")} maxLength={120} />
            </label>
            <label className="block text-sm font-semibold text-navy">
              {t("editor.category")}
              <Select containerClassName="mt-1.5" value={category} onChange={(e) => setCategory(e.target.value)}>
                {CAMPAIGN_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{t(`categories.${c}`)}</option>
                ))}
              </Select>
            </label>
            <fieldset className="text-sm">
              <legend className="font-semibold text-navy">{t("editor.kind")}</legend>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {(["SERVICE", "MARKETING"] as const).map((k) => (
                  <Chip key={k} active={kind === k} onClick={() => setKind(k)}>{t(`kinds.${k}`)}</Chip>
                ))}
              </div>
            </fieldset>
            <p className="rounded-xl bg-blue-50 p-3 text-sm leading-6 text-navy sm:col-span-2">{t(`kindHelp.${kind}`)}</p>
          </div>
        </Surface>

        {/* 2. Audience */}
        <Surface aria-labelledby="campaign-audience">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h2 id="campaign-audience" className="text-lg font-extrabold text-navy">{t("editor.audienceTitle")}</h2>
            <p className="flex items-center gap-2 rounded-full bg-navy px-3 py-1.5 text-sm font-bold text-white" aria-live="polite">
              <Users className="size-4" aria-hidden="true" />
              {count ? t("editor.audienceCount", { total: count.total, fr: count.fr, en: count.en }) : "…"}
            </p>
          </div>
          {count && count.excluded > 0 && <p className="mt-2 text-xs text-text-muted">{t("editor.audienceExcluded", { count: count.excluded })}</p>}

          {segments.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-navy">{t("editor.segments")}</span>
              {segments.map((s) => (
                <span key={s.id} className="inline-flex items-center overflow-hidden rounded-full border border-neutral-200 bg-white text-sm">
                  <button type="button" className="px-3 py-1.5 font-semibold text-blue hover:bg-blue-50" onClick={() => setAudience(s.criteria)}>
                    {s.name}
                  </button>
                  <button type="button" className="border-l border-neutral-200 px-2 py-1.5 text-text-muted hover:text-error" onClick={() => removeSegment(s.id)} aria-label={t("editor.deleteSegment", { name: s.name })}>
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}

          <div className="mt-5 space-y-4 text-sm">
            <div>
              <p className="font-semibold text-navy">{t("editor.roles")}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {AUDIENCE_ROLES.map((r) => (
                  <Chip key={r} active={audience.roles.includes(r)} onClick={() => setAudience({ ...audience, roles: toggle(audience.roles, r) })}>{t(`roles.${r}`)}</Chip>
                ))}
              </div>
              <p className="mt-1 text-xs text-text-muted">{t("editor.emptyMeansAll")}</p>
            </div>
            {stageVisible && (
              <div>
                <p className="font-semibold text-navy">{t("editor.tutorStages")}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {TUTOR_STAGES.map((s) => (
                    <Chip key={s} active={audience.tutorStages.includes(s)} onClick={() => setAudience({ ...audience, tutorStages: toggle(audience.tutorStages, s) })}>{t(`stages.${s}`)}</Chip>
                  ))}
                </div>
              </div>
            )}
            <div>
              <p className="font-semibold text-navy">{t("editor.languages")}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {(["fr", "en"] as const).map((l) => (
                  <Chip key={l} active={audience.locales.includes(l)} onClick={() => setAudience({ ...audience, locales: toggle(audience.locales, l) })}>{l.toUpperCase()}</Chip>
                ))}
              </div>
            </div>
            <div>
              <p className="font-semibold text-navy">{t("editor.provinces")}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {PROVINCES.map((p) => (
                  <Chip key={p} active={audience.provinces.includes(p)} onClick={() => setAudience({ ...audience, provinces: toggle(audience.provinces, p) })}>{p}</Chip>
                ))}
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <label className="block font-semibold text-navy">
                {t("editor.signedUpAfter")}
                <Input type="date" className="mt-1.5" value={audience.signedUpAfter ?? ""} onChange={(e) => setAudience({ ...audience, signedUpAfter: e.target.value || null })} />
              </label>
              <label className="block font-semibold text-navy">
                {t("editor.signedUpBefore")}
                <Input type="date" className="mt-1.5" value={audience.signedUpBefore ?? ""} onChange={(e) => setAudience({ ...audience, signedUpBefore: e.target.value || null })} />
              </label>
              <label className="flex items-center gap-2 self-end pb-3 font-semibold text-navy">
                <input type="checkbox" className="size-4 accent-blue" checked={audience.verifiedOnly} onChange={(e) => setAudience({ ...audience, verifiedOnly: e.target.checked })} />
                {t("editor.verifiedOnly")}
              </label>
            </div>
            <div className="flex flex-wrap items-center gap-2 border-t border-neutral-100 pt-4">
              <Input className="h-10 max-w-xs" value={segmentName} onChange={(e) => setSegmentName(e.target.value)} placeholder={t("editor.segmentNamePlaceholder")} maxLength={80} />
              <Button type="button" variant="outline" size="sm" onClick={saveSegment} disabled={pending || !segmentName.trim()}>
                <Bookmark className="size-4" aria-hidden="true" />
                {t("editor.saveSegment")}
              </Button>
            </div>
          </div>
        </Surface>

        {/* 3. Content */}
        <Surface aria-labelledby="campaign-content">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="campaign-content" className="text-lg font-extrabold text-navy">{t("editor.contentTitle")}</h2>
            <div role="tablist" className="inline-flex rounded-full border border-neutral-200 bg-white p-1">
              {(["fr", "en"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  role="tab"
                  aria-selected={lang === l}
                  onClick={() => setLang(l)}
                  className={cn("flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-bold", lang === l ? "bg-navy text-white" : "text-navy")}
                >
                  {l === "fr" ? "Français" : "English"}
                  {(l === "fr" ? frReady : enReady) && <Check className="size-3.5" aria-label={t("editor.languageReady")} />}
                </button>
              ))}
            </div>
          </div>
          <p className="mt-2 text-xs leading-5 text-text-muted">{t("editor.languageHelp")}</p>
          {version.blocks.length === 0 && (lang === "fr" ? content.en : content.fr)?.blocks.length ? (
            <Button type="button" variant="outline" size="sm" className="mt-3" onClick={copyFromOther}>
              {t("editor.copyFrom", { language: lang === "fr" ? "English" : "Français" })}
            </Button>
          ) : null}

          <div className="mt-4 grid gap-4">
            <label className="block text-sm font-semibold text-navy">
              {t("editor.subject")}
              <Input className="mt-1.5" value={version.subject} onChange={(e) => setVersion({ subject: e.target.value })} maxLength={200} placeholder={t("editor.subjectPlaceholder")} />
            </label>
            <label className="block text-sm font-semibold text-navy">
              {t("editor.preheader")}
              <Input className="mt-1.5" value={version.preheader} onChange={(e) => setVersion({ preheader: e.target.value })} maxLength={200} placeholder={t("editor.preheaderPlaceholder")} />
            </label>
          </div>

          <ol className="mt-5 space-y-3">
            {version.blocks.map((block, index) => {
              const Icon = BLOCK_ICONS[block.type];
              return (
                <li key={block.id} className="rounded-2xl border border-neutral-200 bg-white p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-text-muted">
                      <Icon className="size-4" aria-hidden="true" />
                      {t(`blocks.${block.type}`)}
                    </p>
                    <div className="flex items-center gap-1">
                      <button type="button" className="rounded-lg p-1.5 text-navy hover:bg-neutral-100 disabled:opacity-30" onClick={() => moveBlock(index, -1)} disabled={index === 0} aria-label={t("editor.moveUp")}>
                        <ArrowUp className="size-4" />
                      </button>
                      <button type="button" className="rounded-lg p-1.5 text-navy hover:bg-neutral-100 disabled:opacity-30" onClick={() => moveBlock(index, 1)} disabled={index === version.blocks.length - 1} aria-label={t("editor.moveDown")}>
                        <ArrowDown className="size-4" />
                      </button>
                      <button type="button" className="rounded-lg p-1.5 text-error hover:bg-red-50" onClick={() => setBlocks((blocks) => blocks.filter((b) => b.id !== block.id))} aria-label={t("editor.removeBlock")}>
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>

                  {block.type === "heading" && (
                    <Input className="mt-3" value={block.text} onChange={(e) => patchBlock(block.id, { text: e.target.value })} maxLength={200} placeholder={t("editor.headingPlaceholder")} />
                  )}
                  {block.type === "text" && (
                    <>
                      <Textarea className="mt-3 min-h-32" value={block.text} onChange={(e) => patchBlock(block.id, { text: e.target.value })} maxLength={5000} placeholder={t("editor.textPlaceholder")} />
                      <p className="mt-1.5 text-xs text-text-muted">{t("editor.textHelp")}</p>
                    </>
                  )}
                  {block.type === "image" && (
                    <div className="mt-3 space-y-3">
                      {block.url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={block.url} alt={block.alt} className="max-h-56 rounded-xl border border-neutral-200 object-contain" />
                      ) : (
                        <p className="rounded-xl border border-dashed border-neutral-300 p-6 text-center text-sm text-text-muted">{t("editor.noImage")}</p>
                      )}
                      <div className="flex flex-wrap gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          disabled={uploading === block.id}
                          onClick={() => {
                            uploadTarget.current = block.id;
                            fileInput.current?.click();
                          }}
                        >
                          <Upload className="size-4" aria-hidden="true" />
                          {uploading === block.id ? t("editor.uploading") : t("editor.upload")}
                        </Button>
                        {assets.length > 0 && (
                          <Button type="button" variant="ghost" size="sm" onClick={() => setLibraryFor(block.id)}>
                            {t("editor.library")}
                          </Button>
                        )}
                      </div>
                      <Input value={block.alt} onChange={(e) => patchBlock(block.id, { alt: e.target.value })} maxLength={200} placeholder={t("editor.altPlaceholder")} />
                      <Input value={block.href ?? ""} onChange={(e) => patchBlock(block.id, { href: e.target.value.trim() })} placeholder={t("editor.imageLinkPlaceholder")} />
                    </div>
                  )}
                  {block.type === "button" && (
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <Input value={block.label} onChange={(e) => patchBlock(block.id, { label: e.target.value })} maxLength={80} placeholder={t("editor.buttonLabelPlaceholder")} />
                      <Input value={block.url} onChange={(e) => patchBlock(block.id, { url: e.target.value.trim() })} placeholder="https://futuretutor.ca/…" />
                    </div>
                  )}
                </li>
              );
            })}
          </ol>

          <div className="mt-4 flex flex-wrap gap-2 rounded-2xl border border-dashed border-neutral-300 p-3">
            <span className="self-center text-sm font-semibold text-text-muted">{t("editor.addBlock")}</span>
            {(Object.keys(BLOCK_ICONS) as CampaignBlockType[]).map((type) => {
              const Icon = BLOCK_ICONS[type];
              return (
                <Button key={type} type="button" variant="outline" size="sm" onClick={() => setBlocks((blocks) => [...blocks, newBlock(type)])}>
                  <Icon className="size-4" aria-hidden="true" />
                  {t(`blocks.${type}`)}
                </Button>
              );
            })}
          </div>
          <input
            ref={fileInput}
            type="file"
            accept="image/jpeg,image/png,image/gif,image/webp"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              const target = uploadTarget.current;
              e.target.value = "";
              if (file && target) void upload(file, target);
            }}
          />
        </Surface>

        {/* 4. Send */}
        <Surface aria-labelledby="campaign-send">
          <h2 id="campaign-send" className="text-lg font-extrabold text-navy">{t("editor.sendTitle")}</h2>
          {status === "SCHEDULED" && scheduleAt && (
            <p className="mt-3 flex items-center gap-2 rounded-xl bg-blue-50 p-3 text-sm font-semibold text-navy">
              <CalendarClock className="size-4" aria-hidden="true" />
              {t("editor.scheduledFor", { date: scheduleAt.replace("T", " ") })}
            </p>
          )}
          {notice && (
            <p role={notice.tone === "error" ? "alert" : "status"} className={cn("mt-3 rounded-xl p-3 text-sm font-semibold", notice.tone === "error" ? "bg-red-50 text-error" : "bg-success-light text-success")}>
              {notice.text}
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            <Button type="button" variant="outline" onClick={save} disabled={pending}>{t("editor.saveDraft")}</Button>
            <Button type="button" variant="outline" onClick={sendTest} disabled={pending || (!frReady && !enReady)}>
              <Send className="size-4" aria-hidden="true" />
              {t("editor.sendTest")}
            </Button>
          </div>
          <div className="mt-5 grid gap-3 border-t border-neutral-100 pt-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <label className="block text-sm font-semibold text-navy">
              {t("editor.scheduleAt")}
              <Input type="datetime-local" step={900} min={minScheduleLocal} className="mt-1.5" value={scheduleAt} onChange={(e) => setScheduleAt(e.target.value)} />
              <span className="mt-1 block text-xs font-normal text-text-muted">{t("editor.scheduleHelp")}</span>
            </label>
            <Button type="button" variant="dark" onClick={() => schedule(scheduleAt)} disabled={pending || !scheduleAt || (!frReady && !enReady)}>
              <CalendarClock className="size-4" aria-hidden="true" />
              {status === "SCHEDULED" ? t("editor.reschedule") : t("editor.schedule")}
            </Button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button type="button" onClick={() => setConfirmNow(true)} disabled={pending || (!frReady && !enReady) || !count?.total}>
              <Send className="size-4" aria-hidden="true" />
              {t("editor.sendNow")}
            </Button>
            {status === "SCHEDULED" && (
              <Button type="button" variant="ghost" onClick={unschedule} disabled={pending}>{t("editor.unschedule")}</Button>
            )}
          </div>
        </Surface>
      </div>

      {/* Preview */}
      <aside className="min-w-0 xl:sticky xl:top-6 xl:self-start" aria-label={t("preview.title")}>
        <Surface padding="sm">
          <div className="flex items-center justify-between gap-2 px-1">
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-text-muted">{t("preview.title")} · {lang.toUpperCase()}</h2>
            <div className="inline-flex rounded-full border border-neutral-200 p-0.5">
              <button type="button" onClick={() => setDevice("desktop")} aria-pressed={device === "desktop"} className={cn("rounded-full p-1.5", device === "desktop" ? "bg-navy text-white" : "text-navy")} aria-label={t("preview.desktop")}>
                <Monitor className="size-4" />
              </button>
              <button type="button" onClick={() => setDevice("mobile")} aria-pressed={device === "mobile"} className={cn("rounded-full p-1.5", device === "mobile" ? "bg-navy text-white" : "text-navy")} aria-label={t("preview.mobile")}>
                <Smartphone className="size-4" />
              </button>
            </div>
          </div>
          <div className="mt-3 rounded-xl border border-neutral-200 bg-white p-3">
            <p className="truncate text-sm font-bold text-navy">{version.subject || t("preview.noSubject")}</p>
            <p className="truncate text-xs text-text-muted">{version.preheader || t("preview.noPreheader")}</p>
          </div>
          <div className="mt-3 flex justify-center overflow-hidden rounded-xl bg-neutral-100 p-2">
            <iframe
              title={t("preview.title")}
              srcDoc={previewHtml}
              sandbox=""
              className={cn("h-[640px] rounded-lg border-0 bg-white transition-all", device === "mobile" ? "w-[375px] max-w-full" : "w-full")}
            />
          </div>
        </Surface>
      </aside>

      <ConfirmationDialog
        open={confirmNow}
        onClose={() => setConfirmNow(false)}
        onConfirm={() => {
          setConfirmNow(false);
          schedule("now");
        }}
        title={t("confirmNow.title")}
        description={t("confirmNow.description", { count: count?.total ?? 0 })}
        confirmLabel={t("confirmNow.confirm")}
        cancelLabel={t("confirmNow.cancel")}
      />

      <Dialog open={libraryFor !== null} onClose={() => setLibraryFor(null)} closeLabel={t("confirmNow.cancel")} title={t("editor.library")}>
        <div className="grid max-h-[60vh] grid-cols-2 gap-3 overflow-y-auto sm:grid-cols-3">
          {assets.map((asset) => (
            <button
              key={asset.id}
              type="button"
              className="overflow-hidden rounded-xl border border-neutral-200 hover:border-blue"
              onClick={() => {
                if (libraryFor) patchBlock(libraryFor, { url: asset.url } as Partial<CampaignBlock>);
                setLibraryFor(null);
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset.url} alt={asset.fileName} className="aspect-video w-full object-cover" />
              <span className="block truncate px-2 py-1 text-xs text-text-muted">{asset.fileName}</span>
            </button>
          ))}
        </div>
      </Dialog>
    </div>
  );
}
