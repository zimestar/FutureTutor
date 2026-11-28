"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import DailyIframe from "@daily-co/daily-js";
import { Camera, CheckCircle2, CircleAlert, Gauge, Globe, LoaderCircle, Mic, RefreshCw, Volume2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Input";
import { cn } from "@/lib/utils";

type Status = "pending" | "ok" | "warn" | "fail";

/**
 * CLASSROOM-CHECK — equipment test available at any time, before a session:
 * browser support, camera preview, live microphone level, a speaker test
 * tone and a latency check against FutureTutor. Everything runs locally in
 * the browser; nothing is recorded or uploaded.
 */
export function EquipmentCheck() {
  const t = useTranslations("equipmentCheck");
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const [browser, setBrowser] = useState<Status>("pending");
  const [camera, setCamera] = useState<Status>("pending");
  const [mic, setMic] = useState<Status>("pending");
  const [speaker, setSpeaker] = useState<Status>("pending");
  const [network, setNetwork] = useState<Status>("pending");
  const [latency, setLatency] = useState<number | null>(null);
  const [level, setLevel] = useState(0);
  const [heardVoice, setHeardVoice] = useState(false);
  const [cams, setCams] = useState<MediaDeviceInfo[]>([]);
  const [mics, setMics] = useState<MediaDeviceInfo[]>([]);
  const [camId, setCamId] = useState("");
  const [micId, setMicId] = useState("");
  const [denied, setDenied] = useState(false);

  const stop = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    void audioCtxRef.current?.close().catch(() => undefined);
    audioCtxRef.current = null;
  }, []);

  const start = useCallback(async (videoDeviceId?: string, audioDeviceId?: string) => {
    stop();
    setDenied(false);
    if (!navigator.mediaDevices?.getUserMedia) {
      setCamera("fail");
      setMic("fail");
      return;
    }
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: videoDeviceId ? { deviceId: { exact: videoDeviceId } } : true,
        audio: audioDeviceId ? { deviceId: { exact: audioDeviceId } } : true,
      });
    } catch (error) {
      const name = error instanceof DOMException ? error.name : "";
      setDenied(name === "NotAllowedError" || name === "PermissionDeniedError");
      setCamera("fail");
      setMic("fail");
      return;
    }
    streamRef.current = stream;
    const videoTrack = stream.getVideoTracks()[0];
    const audioTrack = stream.getAudioTracks()[0];
    setCamera(videoTrack ? "ok" : "fail");
    if (videoRef.current) {
      videoRef.current.srcObject = new MediaStream(videoTrack ? [videoTrack] : []);
      void videoRef.current.play().catch(() => undefined);
    }
    const devices = await navigator.mediaDevices.enumerateDevices();
    setCams(devices.filter((d) => d.kind === "videoinput"));
    setMics(devices.filter((d) => d.kind === "audioinput"));
    setCamId(videoTrack?.getSettings().deviceId ?? "");
    setMicId(audioTrack?.getSettings().deviceId ?? "");

    if (!audioTrack) {
      setMic("fail");
      return;
    }
    setMic("warn"); // becomes "ok" once a voice is actually heard
    const ctx = new AudioContext();
    audioCtxRef.current = ctx;
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 512;
    ctx.createMediaStreamSource(new MediaStream([audioTrack])).connect(analyser);
    const data = new Uint8Array(analyser.fftSize);
    const tick = () => {
      analyser.getByteTimeDomainData(data);
      let peak = 0;
      for (const v of data) peak = Math.max(peak, Math.abs(v - 128));
      const value = Math.min(1, peak / 64);
      setLevel(value);
      if (value > 0.25) { setHeardVoice(true); setMic("ok"); }
      rafRef.current = requestAnimationFrame(tick);
    };
    tick();
  }, [stop]);

  const testNetwork = useCallback(async () => {
    setNetwork("pending");
    setLatency(null);
    const samples: number[] = [];
    // One uncounted warm-up request (DNS, TLS, cold start), then 4 samples.
    await fetch(`/api/health?warmup=${Date.now()}`, { cache: "no-store" }).catch(() => undefined);
    for (let i = 0; i < 4; i++) {
      const t0 = performance.now();
      try {
        await fetch(`/api/health?ping=${Date.now()}-${i}`, { cache: "no-store" });
        samples.push(performance.now() - t0);
      } catch {
        // counted as a failed sample
      }
    }
    if (!samples.length || !navigator.onLine) { setNetwork("fail"); return; }
    samples.sort((a, b) => a - b);
    const median = Math.round(samples[Math.floor(samples.length / 2)]);
    setLatency(median);
    setNetwork(median < 300 ? "ok" : median < 800 ? "warn" : "fail");
  }, []);

  useEffect(() => {
    const supported = DailyIframe.supportedBrowser();
    queueMicrotask(() => {
      setBrowser(supported.supported ? "ok" : "fail");
      void start();
      void testNetwork();
    });
    return stop;
  }, [start, stop, testNetwork]);

  function playTone() {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = 523.25;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1.25);
    osc.onended = () => void ctx.close();
  }

  const rows: { key: string; status: Status; icon: typeof Camera; detail?: string }[] = [
    { key: "browser", status: browser, icon: Globe },
    { key: "camera", status: camera, icon: Camera },
    { key: "microphone", status: mic, icon: Mic },
    { key: "speakers", status: speaker, icon: Volume2 },
    { key: "network", status: network, icon: Gauge, detail: latency !== null ? t("network.latency", { ms: latency }) : undefined },
  ];
  const allGood = rows.every((r) => r.status === "ok");

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]" data-testid="equipment-check">
      <section className="flex flex-col gap-4">
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-neutral-900">
          <video ref={videoRef} autoPlay playsInline muted className={cn("h-full w-full -scale-x-100 object-cover", camera !== "ok" && "hidden")} />
          {camera !== "ok" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-white/80">
              {camera === "pending" ? <LoaderCircle className="size-8 animate-spin" aria-hidden="true" /> : <Camera className="size-8" aria-hidden="true" />}
              <p className="text-sm font-semibold">{camera === "pending" ? t("camera.waiting") : denied ? t("permissions.denied") : t("camera.none")}</p>
            </div>
          )}
          <p className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs font-bold text-white">{t("camera.mirror")}</p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-4">
          <p className="flex items-center gap-2 text-sm font-bold text-navy"><Mic className="size-4 text-blue" aria-hidden="true" />{t("microphone.speak")}</p>
          <div className="mt-3 h-3 overflow-hidden rounded-full bg-neutral-200" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(level * 100)} aria-label={t("microphone.level")}>
            <div className={cn("h-full rounded-full transition-[width] duration-75", level > 0.25 ? "bg-mint" : "bg-blue")} style={{ width: `${Math.round(level * 100)}%` }} />
          </div>
          {heardVoice && <p className="mt-2 text-xs font-semibold text-emerald-700">{t("microphone.heard")}</p>}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm font-bold text-navy">
            <span className="mb-1.5 block">{t("devices.camera")}</span>
            <Select value={camId} onChange={(e) => { setCamId(e.target.value); void start(e.target.value, micId || undefined); }} disabled={!cams.length} className="h-11 text-sm">
              {cams.map((d, i) => <option key={d.deviceId} value={d.deviceId}>{d.label || `${t("devices.camera")} ${i + 1}`}</option>)}
            </Select>
          </label>
          <label className="block text-sm font-bold text-navy">
            <span className="mb-1.5 block">{t("devices.microphone")}</span>
            <Select value={micId} onChange={(e) => { setMicId(e.target.value); void start(camId || undefined, e.target.value); }} disabled={!mics.length} className="h-11 text-sm">
              {mics.map((d, i) => <option key={d.deviceId} value={d.deviceId}>{d.label || `${t("devices.microphone")} ${i + 1}`}</option>)}
            </Select>
          </label>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className={cn("rounded-2xl p-5", allGood ? "bg-mint/15" : "bg-sun-50")}>
          <p className="text-lg font-extrabold text-navy">{allGood ? t("summary.ready") : t("summary.checking")}</p>
          <p className="mt-1 text-sm leading-6 text-text-secondary">{allGood ? t("summary.readyText") : t("summary.checkingText")}</p>
        </div>
        <ul className="flex flex-col gap-2">
          {rows.map(({ key, status, icon: Icon, detail }) => (
            <li key={key} className="flex items-start gap-3 rounded-xl border border-border bg-surface p-3">
              <Icon className="mt-0.5 size-5 shrink-0 text-blue" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-navy">{t(`${key}.title`)}</p>
                <p className="text-xs leading-5 text-text-secondary">{t(`${key}.${status}`)}{detail ? ` · ${detail}` : ""}</p>
              </div>
              {status === "pending" ? <LoaderCircle className="size-5 animate-spin text-text-muted" aria-label={t("status.pending")} />
                : status === "ok" ? <CheckCircle2 className="size-5 text-emerald-600" aria-label={t("status.ok")} />
                  : <CircleAlert className={cn("size-5", status === "warn" ? "text-amber-500" : "text-red-600")} aria-label={t(`status.${status}`)} />}
            </li>
          ))}
        </ul>
        <div className="rounded-2xl border border-border bg-surface p-4">
          <p className="text-sm font-bold text-navy">{t("speakers.instructions")}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button type="button" variant="outline" onClick={playTone}><Volume2 className="size-4" aria-hidden="true" />{t("speakers.play")}</Button>
            <Button type="button" variant="outline" onClick={() => setSpeaker("ok")}>{t("speakers.yes")}</Button>
            <Button type="button" variant="ghost" onClick={() => setSpeaker("fail")}>{t("speakers.no")}</Button>
          </div>
        </div>
        <Button type="button" variant="outline" onClick={() => { void start(camId || undefined, micId || undefined); void testNetwork(); }}>
          <RefreshCw className="size-4" aria-hidden="true" />{t("retry")}
        </Button>
      </section>
    </div>
  );
}
