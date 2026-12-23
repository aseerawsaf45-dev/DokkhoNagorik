"use client";

import { customPart, isCustom } from "@/lib/roadmaps/custom";
import { useEffect, useRef, useState } from "react";
import { Loader2, Pause, Sparkles, Volume2 } from "lucide-react";

type Explain = { simple: string; example: string; terms: { term: string; meaning: string }[]; mistake: string; tryIt: string };

const speechOf = (e: Explain) =>
  [e.simple, e.example, ...e.terms.map((t) => `${t.term}: ${t.meaning}`), e.mistake, e.tryIt].filter(Boolean).join("\n");

/** Text the server signed, needed to hear a learner's own AI-made roadmap (lib/voiceProof). */
type Proof = { text: string; voice?: string };

/**
 * Bangla audio takes several seconds to make, so it is asked for in pieces: a short one starts
 * quickly, and the next is made while it plays.
 */
function pieces(text: string, lang: "en" | "bn"): string[] {
  if (lang === "en") return [text];
  const out = [""];
  for (const s of text.match(/[\s\S]*?(?:[।.!?]\s+|\n+|$)/g) ?? []) {
    const size = out.length === 1 ? 50 : 200;
    if (out[out.length - 1].length >= size) out.push("");
    out[out.length - 1] += s;
  }
  if (out.length > 1 && out[out.length - 1].trim().length < 40) out[out.length - 2] += out.pop();
  return out.filter((x) => x.trim());
}

/**
 * Reads the explanation, or just the text the learner has selected in it, in the site's ElevenLabs
 * voice (v3 for Bangla). Falls back to the device's own voice if audio isn't available.
 */
function ExplainListen({
  roadmapSlug,
  topicId,
  lang,
  full,
  box,
  getSrc,
  proofs,
  idle,
}: {
  roadmapSlug: string;
  topicId: string;
  lang: "en" | "bn";
  full: string;
  /** Text selected inside this box is read instead of `full`. */
  box?: React.RefObject<HTMLDivElement | null>;
  /** Cached audio to play instead of asking for `full` (the lesson before any explanation). */
  getSrc?: string;
  /** For a learner's own roadmap, sent instead of the roadmap and topic. */
  proofs?: Proof[];
  idle: string;
}) {
  const [state, setState] = useState<"idle" | "loading" | "playing">("idle");
  const [selected, setSelected] = useState("");
  const audio = useRef<HTMLAudioElement | null>(null);
  const run = useRef(0); // goes up on every stop, so an old play can't carry on

  useEffect(() => {
    const onSel = () => {
      const sel = document.getSelection();
      const inside = box && sel && sel.rangeCount > 0 && box.current?.contains(sel.getRangeAt(0).commonAncestorContainer);
      setSelected(inside ? sel!.toString().trim() : "");
    };
    document.addEventListener("selectionchange", onSel);
    return () => document.removeEventListener("selectionchange", onSel);
  }, [box]);

  const stop = () => {
    run.current++;
    audio.current?.pause();
    audio.current = null;
    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
    setState("idle");
  };
  useEffect(() => stop, [lang, topicId]);

  const device = (text: string) => {
    if (typeof speechSynthesis === "undefined") return setState("idle");
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === "bn" ? "bn-BD" : "en";
    u.onend = () => setState("idle");
    u.onerror = () => setState("idle");
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
    setState("playing");
  };

  const play = async () => {
    if (state !== "idle") return stop();
    const text = selected || full;
    const mine = ++run.current;
    const live = () => run.current === mine;
    setState("loading");
    const a = new Audio();
    audio.current = a;
    const sound = async (part: string) => {
      const res = await fetch("/api/listen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...(proofs ? { proofs } : { roadmap: roadmapSlug, topic: topicId }), lang, text: part }),
      });
      if (!res.ok) throw new Error(String(res.status));
      return URL.createObjectURL(await res.blob());
    };
    const parts = getSrc && !selected ? [text] : pieces(text, lang);
    let next: Promise<string> = getSrc && !selected ? Promise.resolve(getSrc) : sound(parts[0]);
    for (let i = 0; i < parts.length; i++) {
      try {
        const src = await next;
        if (!live()) return;
        if (i + 1 < parts.length) {
          next = sound(parts[i + 1]);
          next.catch(() => {}); // handled when its turn comes
        }
        const ended = new Promise<void>((done, fail) => {
          a.onended = () => done();
          a.onerror = () => fail(new Error("audio"));
        });
        ended.catch(() => {});
        a.src = src;
        await a.play();
        if (!live()) return;
        setState("playing");
        await ended;
        if (src.startsWith("blob:")) URL.revokeObjectURL(src);
      } catch {
        if (live()) device(parts.slice(i).join("")); // off, out of credits or offline
        return;
      }
      if (!live()) return;
    }
    setState("idle");
  };

  const label = state === "playing" ? "Stop" : state === "loading" ? "Loading…" : selected ? "Listen to selection" : idle;
  return (
    <button
      type="button"
      // Keep the selection when the button is pressed.
      onMouseDown={(e) => e.preventDefault()}
      onClick={play}
      className="press inline-flex h-10 items-center gap-2 rounded-full bg-white/70 px-4 text-[14px] font-semibold text-ink ring-1 ring-inset ring-ink/15 hover:bg-white"
    >
      {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : state === "playing" ? <Pause className="h-4 w-4" aria-hidden /> : <Volume2 className="h-4 w-4" aria-hidden />}
      {label}
    </button>
  );
}

/** "Explain simply" in the topic drawer: an AI explanation of this topic in English or Bangla. */
export function ExplainTopic({ roadmapSlug, topicId, lesson, lessonVoice }: { roadmapSlug: string; topicId: string; lesson: string; lessonVoice?: string }) {
  const [lang, setLang] = useState<"en" | "bn" | null>(null);
  const [data, setData] = useState<Partial<Record<"en" | "bn", Explain & { voice?: string }>>>({});
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const box = useRef<HTMLDivElement | null>(null);

  const load = async (l: "en" | "bn") => {
    setLang(l);
    setMsg("");
    if (data[l]) return;
    setBusy(true);
    try {
      const res = isCustom(roadmapSlug)
        ? await fetch("/api/explain", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...customPart(roadmapSlug), topic: topicId, lang: l }) })
        : await fetch(`/api/explain?roadmap=${encodeURIComponent(roadmapSlug)}&topic=${encodeURIComponent(topicId)}&lang=${l}&v=2`);
      const d = await res.json();
      if (d.status === "ok") setData((x) => ({ ...x, [l]: { ...d.explain, voice: d.voice } }));
      else setMsg(d.message || "The AI couldn't explain this right now.");
    } catch {
      setMsg("Couldn't reach the AI. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  };

  const e = lang ? data[lang] : undefined;
  const own = isCustom(roadmapSlug);
  const lessonProof: Proof = { text: lesson, voice: lessonVoice };
  const btn = (l: "en" | "bn", label: string) => (
    <button
      type="button"
      onClick={() => load(l)}
      aria-pressed={lang === l}
      disabled={busy}
      className={`press inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[14px] font-semibold ring-1 ring-inset disabled:opacity-60 ${
        lang === l ? "bg-paddy text-white ring-paddy" : "bg-white/70 text-ink ring-ink/15 hover:bg-white"
      }`}
    >
      <Sparkles className="h-4 w-4" aria-hidden />
      {label}
    </button>
  );

  return (
    <section aria-labelledby={`explain-${topicId}`} className="mt-7 rounded-2xl bg-paddy-wash/50 p-4 ring-1 ring-inset ring-paddy/20">
      <h3 id={`explain-${topicId}`} className="text-[15px] font-semibold">
        Explain it simply
      </h3>
      <div className="mt-2.5 flex flex-wrap gap-2">
        <ExplainListen
          key={`lesson-${lang}-${e ? 1 : 0}`}
          roadmapSlug={roadmapSlug}
          topicId={topicId}
          lang={e && lang ? lang : "en"}
          full={e ? `${lesson}\n${speechOf(e)}` : lesson}
          proofs={own ? [lessonProof, ...(e ? [{ text: speechOf(e), voice: e.voice }] : [])] : undefined}
          getSrc={e || own ? undefined : `/api/listen?roadmap=${encodeURIComponent(roadmapSlug)}&topic=${encodeURIComponent(topicId)}`}
          idle="Listen to full lesson"
        />
        {btn("en", "In English")}
        {btn("bn", "বাংলায় বুঝিয়ে দাও")}
      </div>
      <div aria-live="polite" lang={lang === "bn" ? "bn" : undefined}>
        {busy && <p className="mt-3 text-[14px] text-ink-soft">Writing an explanation…</p>}
        {msg && <p className="mt-3 text-[14px] text-ink-soft">{msg}</p>}
        {e && !busy && (
          <div className="mt-4 space-y-4 text-[15.5px] leading-[1.65]">
            <div className="flex flex-wrap items-center gap-3">
              <ExplainListen roadmapSlug={roadmapSlug} topicId={topicId} lang={lang!} full={speechOf(e)} proofs={own ? [lessonProof, { text: speechOf(e), voice: e.voice }] : undefined} box={box} idle={lang === "bn" ? "Listen to explanation" : "Listen to explanation"} />
              <span className="text-[12.5px] text-ink-muted">{lang === "bn" ? "কিছু অংশ সিলেক্ট করলে শুধু সেটুকুই পড়বে।" : "Select part of the text to hear just that."}</span>
            </div>
            <div ref={box} className="space-y-4">
            <p>{e.simple}</p>
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-wide text-paddy">{lang === "bn" ? "উদাহরণ" : "Example"}</p>
              <p className="mt-1 text-ink-soft">{e.example}</p>
            </div>
            {e.terms.length > 0 && (
              <dl className="space-y-1.5">
                {e.terms.map((t) => (
                  <div key={t.term}>
                    <dt className="inline font-semibold">{t.term}: </dt>
                    <dd className="inline text-ink-soft">{t.meaning}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-wide text-paddy">{lang === "bn" ? "সাধারণ ভুল" : "Common mistake"}</p>
              <p className="mt-1 text-ink-soft">{e.mistake}</p>
            </div>
            {e.tryIt && (
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-wide text-paddy">{lang === "bn" ? "১০ মিনিটে চেষ্টা করো" : "Try it in 10 minutes"}</p>
                <p className="mt-1 text-ink-soft">{e.tryIt}</p>
              </div>
            )}
            </div>
            <p className="text-[12.5px] text-ink-muted">Written by Gemini from this topic. AI can make mistakes; the resources below are the reference.</p>
          </div>
        )}
      </div>
    </section>
  );
}
