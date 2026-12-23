"use client";

import { Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Circle, Loader2, Mic, Square, Volume2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  getSpeakingTask,
  MAX_SECONDS,
  MIN_SECONDS,
  readSpeaking,
  SPEAKING_STAGES,
  SPEAKING_TASKS,
  SPEAKING_VERDICT,
  writeSpeaking,
  type SavedSpeaking,
  type SpeakingFeedback,
  type SpeakingState,
  type SpeakingTask, talkAudio } from "@/lib/speaking";

const subscribeNoop = () => () => {};
const card = "rounded-[20px] bg-white ring-1 ring-ink/10";
const h1 = "font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] leading-[1.05] font-semibold";
const h2 = "font-display type-semicondensed text-[22px] leading-tight font-semibold";
const primary = "press inline-flex h-11 items-center justify-center gap-2 rounded-full bg-paddy px-5 text-[15px] font-semibold text-white hover:bg-paddy-deep disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed";
const quiet = "press inline-flex h-11 items-center justify-center gap-2 rounded-full px-4 text-[14px] font-medium ring-1 ring-inset ring-ink/20 hover:ring-ink/40 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

const Loading = () => <div className="h-96 max-w-5xl rounded-[20px] bg-ink/5" aria-busy="true" aria-label="Loading" />;

export default function SpeakingPage() {
  return (
    <Suspense fallback={<Loading />}>
      <Speaking />
    </Suspense>
  );
}

function Speaking() {
  const { currentUser } = useApp();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const task = getSpeakingTask(useSearchParams().get("task") ?? "");
  if (!isClient || !currentUser) return <Loading />;
  if (task) return <Booth key={`${currentUser.id}-${task.id}`} userId={currentUser.id} task={task} />;
  return <TaskList saved={readSpeaking(currentUser.id)} />;
}

function TaskList({ saved }: { saved: SpeakingState }) {
  const ready = SPEAKING_TASKS.filter((t) => saved[t.id]?.ready).length;
  return (
    <div className="max-w-5xl pb-16 text-ink">
      <h1 className={h1}>Talk to clients</h1>
      <p lang="bn" className="mt-1 text-[17px] text-paddy">
        ক্লায়েন্টের সঙ্গে কথা বলুন
      </p>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
        Practise the English you need on client calls. Record a short answer and see what was heard and what to fix, in Bangla or English. Simple words are fine. This isn&apos;t an exam, and nobody scores your accent.
      </p>
      <p className="mt-2 text-[14px] text-ink-muted tabular-nums">
        {ready} of {SPEAKING_TASKS.length} clear and complete
      </p>
      {SPEAKING_STAGES.map((s, n) => (
        <section key={s.id} aria-labelledby={`stage-${s.id}`} className="mt-10">
          <h2 id={`stage-${s.id}`} className={h2}>
            {n + 1}. {s.title}{" "}
            <span lang="bn" className="text-[17px] font-medium text-paddy">
              {s.bn}
            </span>
          </h2>
          <p className="mt-1 text-[14.5px] text-ink-soft">{s.line}</p>
          <ul className={`${card} mt-4 divide-y divide-ink/10 overflow-hidden`}>
            {s.tasks.map((t) => {
              const w = saved[t.id];
              return (
                <li key={t.id}>
                  <Link href={`/learner/speaking?task=${t.id}`} className="flex min-h-16 items-center gap-4 px-5 py-3 hover:bg-field">
                    {w?.ready ? <Check className="h-5 w-5 shrink-0 text-paddy" aria-hidden /> : <Circle className="h-5 w-5 shrink-0 text-ink/25" aria-hidden />}
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15.5px] font-medium">{t.title}</span>
                      <span lang="bn" className="block text-[14px] text-ink-muted">
                        {t.bn}
                      </span>
                    </span>
                    <span className="shrink-0 text-[13px] text-ink-muted">{w?.ready ? "Done" : w?.tries ? "Started" : ""}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

let voice: HTMLAudioElement | null = null;
/** One voice at a time, and none while the learner records. */
function stopVoice() {
  voice?.pause();
  voice = null;
  if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
}

/** Plays a recorded line; the device's own English voice reads it if the recording can't play. */
function Hear({ text, src, label }: { text: string; src: string; label: string }) {
  return (
    <button
      type="button"
      onClick={async () => {
        stopVoice();
        const a = new Audio(src);
        voice = a;
        try {
          await a.play();
        } catch {
          if (voice !== a || typeof speechSynthesis === "undefined") return; // stopped, or nothing else to use
          const u = new SpeechSynthesisUtterance(text);
          u.lang = "en-US";
          u.rate = 0.95;
          speechSynthesis.speak(u);
        }
      }}
      className={`${quiet} mt-3`}
    >
      <Volume2 className="h-4 w-4" aria-hidden /> {label}
    </button>
  );
}

type Take = { blob: Blob; url: string; seconds: number };
type Phase = "idle" | "asking" | "recording" | "checking";

/** Chrome and Android record webm; iPhones record mp4. */
const recordingType = () => ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"].find((t) => MediaRecorder.isTypeSupported(t));

const toBase64 = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] ?? "");
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });

/** True if nothing in the recording is as loud as quiet speech. False when the browser can't tell. */
async function tooQuiet(blob: Blob) {
  if (blob.size < 500) return true; // no sound data at all
  try {
    const ctx = new AudioContext();
    try {
      const data = (await ctx.decodeAudioData(await blob.arrayBuffer())).getChannelData(0);
      const size = Math.floor(ctx.sampleRate / 10);
      for (let i = 0; i + size <= data.length; i += size) {
        let sum = 0;
        for (let k = i; k < i + size; k++) sum += data[k] * data[k];
        if (Math.sqrt(sum / size) > 0.008) return false;
      }
      return true;
    } finally {
      void ctx.close();
    }
  } catch {
    return false;
  }
}

function Booth({ userId, task }: { userId: string; task: SpeakingTask }) {
  const [saved, setSaved] = useState<SavedSpeaking>(() => readSpeaking(userId)[task.id] ?? { tries: 0 });
  const [lang, setLang] = useState<"bn" | "en">(saved.feedback?.lang ?? "bn");
  const [phase, setPhase] = useState<Phase>("idle");
  const [elapsed, setElapsed] = useState(0);
  const [take, setTake] = useState<Take | null>(null);
  const [checkedUrl, setCheckedUrl] = useState("");
  const [error, setError] = useState("");
  const recorder = useRef<MediaRecorder | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const lastUrl = useRef("");
  const alive = useRef(true);
  const result = useRef<HTMLElement>(null);

  useEffect(() => {
    alive.current = true;
    window.scrollTo(0, 0);
    return () => {
      alive.current = false;
      clearInterval(timer.current);
      if (recorder.current?.state === "recording") recorder.current.stop(); // onstop also switches the microphone off
      if (lastUrl.current) URL.revokeObjectURL(lastUrl.current);
      stopVoice();
    };
  }, []);

  const start = async () => {
    if (phase !== "idle") return;
    setError("");
    if (typeof MediaRecorder === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setError("This browser can't record. Open the page in Chrome or Safari.");
      return;
    }
    stopVoice();
    setPhase("asking");
    let stream: MediaStream | undefined;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      const mic = stream;
      if (!alive.current) return mic.getTracks().forEach((t) => t.stop());
      const type = recordingType();
      const rec = new MediaRecorder(mic, { ...(type && { mimeType: type }), audioBitsPerSecond: 32000 });
      const chunks: Blob[] = [];
      const from = Date.now();
      rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      rec.onstop = () => {
        clearInterval(timer.current);
        mic.getTracks().forEach((t) => t.stop());
        if (!alive.current) return;
        setPhase("idle");
        const seconds = Math.min((Date.now() - from) / 1000, MAX_SECONDS);
        if (seconds < MIN_SECONDS) {
          setError("That was too short. Say at least one full sentence.");
          return;
        }
        const blob = new Blob(chunks, { type: rec.mimeType || type || "audio/webm" });
        if (lastUrl.current) URL.revokeObjectURL(lastUrl.current);
        lastUrl.current = URL.createObjectURL(blob);
        setTake({ blob, url: lastUrl.current, seconds });
      };
      recorder.current = rec;
      rec.start();
      setElapsed(0);
      setPhase("recording");
      timer.current = setInterval(() => {
        const s = (Date.now() - from) / 1000;
        setElapsed(s);
        if (s >= MAX_SECONDS && rec.state === "recording") rec.stop();
      }, 200);
    } catch (e) {
      stream?.getTracks().forEach((t) => t.stop());
      if (!alive.current) return;
      setPhase("idle");
      const name = e instanceof DOMException ? e.name : "";
      setError(
        name === "NotAllowedError"
          ? "The microphone is blocked. Allow it for this site in your browser's settings, then try again."
          : name === "NotFoundError"
            ? "No microphone was found. Connect one or use your phone."
            : "Recording couldn't start. Close other apps that use the microphone and try again.",
      );
    }
  };

  const check = async () => {
    if (!take || phase !== "idle") return;
    setPhase("checking");
    setError("");
    try {
      if (await tooQuiet(take.blob)) {
        if (alive.current) setError("We can't hear you in this recording. Move closer to the microphone and record again.");
        return;
      }
      const res = await fetch("/api/speaking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: task.id, audio: await toBase64(take.blob), mime: take.blob.type, seconds: take.seconds, lang }),
      });
      const d = (await res.json()) as { status: string; message?: string; feedback?: SpeakingFeedback };
      if (!alive.current) return;
      if (d.status !== "ok" || !d.feedback) {
        setError(d.message ?? "The AI couldn't check this right now. Try again.");
        return;
      }
      const next = { feedback: d.feedback, tries: saved.tries + 1, ready: saved.ready || d.feedback.verdict === "ready" };
      setSaved(next);
      setCheckedUrl(take.url);
      writeSpeaking(userId, { ...readSpeaking(userId), [task.id]: next });
      setTimeout(() => result.current?.focus(), 50);
    } catch {
      if (alive.current) setError("Couldn't connect. Your recording is still here. Check your internet and try again.");
    } finally {
      if (alive.current) setPhase("idle");
    }
  };

  const recording = phase === "recording";
  const following = SPEAKING_TASKS[SPEAKING_TASKS.indexOf(task) + 1];

  return (
    <div className="max-w-5xl pb-16 text-ink">
      <Link href="/learner/speaking" className="inline-flex min-h-10 items-center gap-1.5 text-[14px] font-medium text-paddy hover:underline">
        <ArrowLeft className="h-4 w-4" aria-hidden /> All situations
      </Link>
      <h1 className={`${h1} mt-2`}>{task.title}</h1>
      <p lang="bn" className="mt-1 text-[17px] text-paddy">
        {task.bn}
      </p>
      <p className="mt-3 max-w-[68ch] text-[16px] leading-relaxed text-ink-soft">{task.situation}</p>

      <div className="mt-6 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-5">
          <section className={`${card} p-5`} aria-label="Record your answer">
            {task.prompt && (
              <figure className="mb-5 border-b border-ink/10 pb-5">
                <figcaption className="text-[13.5px] font-medium text-ink-muted">{task.prompt.from}</figcaption>
                <blockquote className="mt-1 text-[17px] leading-relaxed">{task.prompt.text}</blockquote>
                <Hear text={task.prompt.text} src={talkAudio(task.id, "client", task.prompt.text)} label="Hear the client" />
              </figure>
            )}
            <div className="flex flex-wrap items-center gap-4">
              {recording ? (
                <button type="button" onClick={() => recorder.current?.stop()} className={primary}>
                  <Square className="h-4 w-4 fill-current" aria-hidden /> Stop
                </button>
              ) : (
                <button type="button" onClick={() => void start()} disabled={phase !== "idle"} className={take ? quiet : primary}>
                  <Mic className="h-4 w-4" aria-hidden /> {phase === "asking" ? "Allow the microphone…" : take ? "Record again" : "Record your answer"}
                </button>
              )}
              <p className="text-[14px] text-ink-muted tabular-nums">
                {recording ? (
                  <span className="font-medium text-ink">
                    <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-red-600 motion-safe:animate-pulse" aria-hidden />
                    Recording {clock(elapsed)}
                  </span>
                ) : (
                  `Aim for ${task.seconds[0]} to ${task.seconds[1]} seconds.`
                )}
              </p>
            </div>

            {take && !recording && (
              <div className="mt-5">
                <audio controls src={take.url} aria-label="Your recording" className="w-full" />
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div role="group" aria-label="Language of the feedback" className="flex rounded-full bg-field p-1">
                    {(["bn", "en"] as const).map((l) => (
                      <button
                        key={l}
                        type="button"
                        lang={l}
                        aria-pressed={lang === l}
                        onClick={() => setLang(l)}
                        className={`h-9 cursor-pointer rounded-full px-4 text-[14px] font-medium ${lang === l ? "bg-ink text-field" : "text-ink-soft hover:text-ink"}`}
                      >
                        {l === "bn" ? "বাংলায় বুঝাও" : "In English"}
                      </button>
                    ))}
                  </div>
                  <button type="button" onClick={() => void check()} disabled={phase !== "idle"} className={primary}>
                    {phase === "checking" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
                    {phase === "checking" ? "Listening…" : "Check my answer"}
                  </button>
                </div>
              </div>
            )}
            {error && (
              <p role="alert" className="mt-3 text-[14px] font-medium text-red-600">
                {error}
              </p>
            )}
            <p className="mt-4 text-[13px] text-ink-muted">Your recording goes to Google&apos;s AI when you press check. We don&apos;t keep it, only the words and the feedback.</p>
          </section>

          {saved.feedback && <Result ref={result} f={saved.feedback} old={checkedUrl !== (take?.url ?? "")} />}
          {saved.ready && following && (
            <Link href={`/learner/speaking?task=${following.id}`} className={primary}>
              Next: {following.title} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          )}
        </div>

        <aside className="space-y-5">
          <section className={`${card} p-5`} aria-labelledby="points-h">
            <h2 id="points-h" className="text-[15px] font-semibold">
              Your answer should
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14.5px] leading-snug text-ink-soft marker:text-paddy">
              {task.points.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
          <section className={`${card} p-5`} aria-labelledby="phrases-h">
            <h2 id="phrases-h" className="text-[15px] font-semibold">
              Useful phrases
            </h2>
            <ul className="mt-3 space-y-2 text-[14.5px] leading-snug text-ink-soft">
              {task.phrases.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
          <details className={`${card} p-5`}>
            <summary className="cursor-pointer text-[15px] font-semibold">See a good example</summary>
            <p className="mt-3 text-[14.5px] leading-relaxed text-ink-soft">{task.example}</p>
            <Hear text={task.example} src={talkAudio(task.id, "example", task.example)} label="Hear it" />
          </details>
        </aside>
      </div>
    </div>
  );
}

function Result({ f, old, ref }: { f: SpeakingFeedback; old: boolean; ref: React.Ref<HTMLElement> }) {
  const v = SPEAKING_VERDICT[f.verdict];
  const met = f.points.filter((p) => p.met).length;
  return (
    <section ref={ref} tabIndex={-1} aria-labelledby="result-h" className={`${card} scroll-mt-20 space-y-6 p-5 outline-none! sm:p-6`}>
      <div>
        <h2 id="result-h" className={h2}>
          {v.title}{" "}
          <span lang="bn" className="text-[17px] font-medium text-paddy">
            {v.bn}
          </span>
        </h2>
        {old && <p className="mt-1 text-[13.5px] text-ink-muted">This is from your last checked recording.</p>}
        {f.good && (
          <p lang={f.lang} className="mt-2 text-[15.5px] leading-relaxed text-ink-soft">
            {f.good}
          </p>
        )}
      </div>

      <div>
        <h3 className="text-[15px] font-semibold">What was heard</h3>
        <p className="mt-2 rounded-xl bg-field p-4 text-[15px] leading-relaxed">{f.heard}</p>
        {f.unclear.length > 0 && <p className="mt-2 text-[14px] text-ink-soft">Hard to hear: {f.unclear.join(", ")}. Say these a little slower.</p>}
        {f.pace > 170 && <p className="mt-2 text-[14px] text-ink-soft">You spoke fast, about {f.pace} words a minute. Slow down so the client can follow.</p>}
      </div>

      <div>
        <h3 className="text-[15px] font-semibold">{met < f.points.length ? `Does it do the job? ${met} of ${f.points.length}` : "It does everything it should"}</h3>
        <ul className="mt-3 space-y-2.5">
          {f.points.map((p) => (
            <li key={p.text} className="flex gap-2.5 text-[14.5px] leading-snug">
              {p.met ? <Check className="mt-0.5 h-4 w-4 shrink-0 text-paddy" aria-label="Done" /> : <Circle className="mt-0.5 h-4 w-4 shrink-0 text-shapla" aria-label="Missing" />}
              <span>
                {p.text}
                {p.note && (
                  <span lang={f.lang} className="mt-0.5 block text-ink-soft">
                    {p.note}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {f.fixes.length > 0 && (
        <div>
          <h3 className="text-[15px] font-semibold">Say it like this</h3>
          <ul className="mt-3 divide-y divide-ink/10">
            {f.fixes.map((x, i) => (
              <li key={i} className="py-3 text-[15px] leading-relaxed first:pt-0 last:pb-0">
                <p>
                  <del className="text-ink-muted decoration-shapla">{x.wrong}</del>
                </p>
                <p className="font-medium text-paddy-deep">{x.better}</p>
                <p lang={f.lang} className="mt-0.5 text-[14px] text-ink-soft">
                  {x.why}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {f.next && (
        <div>
          <h3 className="text-[15px] font-semibold">Try this next time</h3>
          <p lang={f.lang} className="mt-1 text-[14.5px] leading-relaxed text-ink-soft">
            {f.next}
          </p>
        </div>
      )}
      <p className="text-[13px] text-ink-muted">Checked by AI, which can mishear or make mistakes.</p>
    </section>
  );
}
