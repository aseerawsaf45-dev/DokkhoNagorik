"use client";

import { useState } from "react";
import { Sparkles, Check } from "lucide-react";
import { getPublicRoadmap } from "@/lib/roadmaps";

type Result = {
  picks: { slug: string; why: string }[];
  level: "new" | "basics" | "built" | null;
  scope: "freelance" | "job" | "business" | null;
  hoursPerWeek: number | null;
  note: string;
};

const LEVEL_TEXT = { new: "new to this", basics: "know the basics", built: "have built things" } as const;
const SCOPE_TEXT = { freelance: "freelancing", job: "a job", business: "your own business" } as const;

/**
 * Survey step 2 helper: the learner writes about themselves and Gemini suggests roadmaps from our
 * catalogue. Nothing is chosen for them: they tap a suggestion, and any level, goal or hours the AI
 * read from their words are filled in only when they press "Use these".
 */
export function AiFieldFinder(props: {
  ageRange: string;
  education: string;
  occupation: string;
  selected: string | null;
  onPick: (slug: string) => void;
  onApply: (v: { level?: Result["level"]; scope?: Result["scope"]; hoursPerWeek?: number | null }) => void;
}) {
  const [about, setAbout] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [applied, setApplied] = useState(false);

  const ask = async () => {
    if (about.trim().length < 10) {
      setMsg("Write a sentence or two first: what you enjoy, what device you have, how much time you've got.");
      return;
    }
    setBusy(true);
    setMsg("");
    setResult(null);
    setApplied(false);
    try {
      const res = await fetch("/api/field-match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ about, ageRange: props.ageRange, education: props.education, occupation: props.occupation }),
      });
      const data = await res.json();
      if (data.status === "ok") {
        setResult(data.result);
        if (!data.result.picks.length) setMsg(data.result.note || "Tell us a bit more about what you enjoy.");
      } else setMsg(data.message || "The AI couldn't answer right now.");
    } catch {
      setMsg("Couldn't reach the AI. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  };

  const extras = result
    ? [
        result.level && `you ${LEVEL_TEXT[result.level]}`,
        result.scope && `you want ${SCOPE_TEXT[result.scope]}`,
        result.hoursPerWeek && `${result.hoursPerWeek} hours a week`,
      ].filter(Boolean)
    : [];

  return (
    <section aria-labelledby="ai-finder-title" className="rounded-2xl bg-paddy-wash/60 p-4 ring-1 ring-inset ring-paddy/25 sm:p-5">
      <h2 id="ai-finder-title" className="flex items-center gap-2 text-[15.5px] font-semibold text-ink">
        <Sparkles className="h-4 w-4 text-paddy" aria-hidden /> Not sure? Tell the AI about yourself
      </h2>
      <p className="mt-1 text-[13.5px] leading-relaxed text-ink-soft">
        In Bangla or English: what you enjoy, what you&apos;re good at, your device and your time. It suggests roadmaps from
        this list; you choose.
      </p>
      <label htmlFor="ai-about" className="sr-only">
        About you
      </label>
      <textarea
        id="ai-about"
        value={about}
        onChange={(e) => setAbout(e.target.value)}
        maxLength={1200}
        rows={3}
        placeholder="e.g. আমি ছবি আঁকতে আর ফোনে ভিডিও এডিট করতে ভালোবাসি। শুধু একটা ফোন আছে, দিনে ২ ঘণ্টা সময় পাই।"
        className="mt-3 w-full resize-y rounded-xl bg-white px-4 py-3 text-[15px] text-ink ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy"
      />
      <div className="mt-2 flex items-center gap-3">
        <button
          type="button"
          onClick={ask}
          disabled={busy}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white disabled:opacity-60"
        >
          <Sparkles className="h-4 w-4" aria-hidden />
          {busy ? "Thinking…" : result ? "Ask again" : "Suggest skills"}
        </button>
        <span className="text-[12px] text-ink-muted">AI suggestions can be wrong. Gemini, Google.</span>
      </div>

      <div aria-live="polite">
        {msg && <p className="mt-3 text-[14px] text-ink-soft">{msg}</p>}
        {result && result.picks.length > 0 && (
          <div className="mt-4 space-y-2">
            {result.note && <p className="text-[14px] text-ink-soft">{result.note}</p>}
            <ul className="space-y-2">
              {result.picks.map((p, i) => {
                const r = getPublicRoadmap(p.slug);
                if (!r) return null;
                const on = props.selected === p.slug;
                return (
                  <li key={p.slug} className="flex flex-col gap-2 rounded-xl bg-white/80 p-3.5 ring-1 ring-inset ring-ink/10 sm:flex-row sm:items-center">
                    <div className="flex-1">
                      <p className="text-[15px] font-semibold text-ink">
                        {i === 0 && <span className="mr-1.5 text-[12px] font-semibold uppercase tracking-wide text-paddy">Best fit</span>}
                        {r.title}
                      </p>
                      <p className="mt-0.5 text-[13.5px] leading-relaxed text-ink-soft">{p.why}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => props.onPick(p.slug)}
                      aria-pressed={on}
                      className={`inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full px-4 text-[14px] font-semibold ring-1 ring-inset ${
                        on ? "bg-paddy text-white ring-paddy" : "bg-white text-ink ring-ink/15 hover:bg-paddy-wash"
                      }`}
                    >
                      {on ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden /> Chosen
                        </>
                      ) : (
                        "Choose this"
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
            {extras.length > 0 && (
              <p className="flex flex-wrap items-center gap-2 pt-1 text-[13.5px] text-ink-soft">
                From what you wrote: {extras.join(", ")}.
                <button
                  type="button"
                  disabled={applied}
                  onClick={() => {
                    props.onApply({ level: result.level, scope: result.scope, hoursPerWeek: result.hoursPerWeek });
                    setApplied(true);
                  }}
                  className="font-semibold text-paddy underline underline-offset-2 disabled:no-underline disabled:opacity-70"
                >
                  {applied ? "Filled in on the next steps" : "Use these"}
                </button>
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
