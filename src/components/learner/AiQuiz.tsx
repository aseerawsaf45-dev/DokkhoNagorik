"use client";

import { useState } from "react";
import { Check, Sparkles, X } from "lucide-react";
import { getPublicRoadmap } from "@/lib/roadmaps";
import { customPart } from "@/lib/roadmaps/custom";
import { logActivity } from "@/lib/engagement";
import { saveQuiz, stageKey } from "@/lib/journey";

type Q = { question: string; options: string[]; answer: number; explanation: string; topic: string };

/**
 * AI practice quiz for one stage of a roadmap. Questions come from /api/ai-quiz, which writes them
 * from the stage's own topics and drops any the AI can't answer consistently. Practice only: it
 * counts as an active learning day, not toward exams, certificates or ranking points.
 */
export function AiQuiz({ userId, roadmapSlug }: { userId: string; roadmapSlug: string }) {
  const roadmap = getPublicRoadmap(roadmapSlug);
  const [section, setSection] = useState(() => {
    // Links from a stage open its own quiz: /learner/assessments?stage=<id>
    const asked = typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get("stage");
    return roadmap?.sections.find((s) => s.id === asked)?.id ?? roadmap?.sections[0]?.id ?? "";
  });
  const [lang, setLang] = useState<"en" | "bn">("en");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [qs, setQs] = useState<Q[] | null>(null);
  const [picked, setPicked] = useState<number[]>([]);
  const [done, setDone] = useState(false);

  if (!roadmap) return null;

  const start = async () => {
    setBusy(true);
    setMsg("");
    setQs(null);
    setDone(false);
    try {
      const res = await fetch("/api/ai-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...customPart(roadmapSlug), roadmap: roadmapSlug, section, lang }),
      });
      const data = await res.json();
      if (data.status === "ok") {
        setQs(data.questions);
        setPicked(data.questions.map(() => -1));
      } else setMsg(data.message || "The AI couldn't write a quiz right now.");
    } catch {
      setMsg("Couldn't reach the AI. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  };

  const submit = () => {
    setDone(true);
    logActivity(userId);
    if (qs) saveQuiz(userId, stageKey(roadmapSlug, section), qs.filter((q, i) => picked[i] === q.answer).length, qs.length);
    document.getElementById("ai-quiz-title")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const score = qs ? qs.filter((q, i) => picked[i] === q.answer).length : 0;
  const stageTitle = roadmap.sections.find((s) => s.id === section)?.title ?? "";

  return (
    <section aria-labelledby="ai-quiz-title" className="mt-6 rounded-[20px] bg-white p-6 ring-1 ring-ink/10 sm:p-8">
      <h2 id="ai-quiz-title" className="flex items-center gap-2 font-display type-semicondensed text-[22px] font-semibold">
        <Sparkles className="h-5 w-5 text-paddy" aria-hidden /> AI practice quiz
      </h2>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
        Pick a stage of your {roadmap.title} roadmap. The AI writes 5 questions from that stage&apos;s topics, then answers them
        again on its own and drops any it gets differently. It still can be wrong, so it doesn&apos;t count toward exams, certificates
        or points. Get 4 of 5 right to pass this stage&apos;s quiz.
      </p>

      {!qs && (
        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="aiq-stage" className="block text-[14px] font-medium">
              Stage
            </label>
            <select
              id="aiq-stage"
              value={section}
              onChange={(e) => setSection(e.target.value)}
              className="mt-1.5 h-12 w-full rounded-xl bg-white px-3 text-[15px] ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy"
            >
              {roadmap.sections.map((s, i) => (
                <option key={s.id} value={s.id}>
                  Stage {i + 1}: {s.title}
                </option>
              ))}
            </select>
          </div>
          <fieldset>
            <legend className="text-[14px] font-medium">Language</legend>
            <div className="mt-1.5 flex gap-2">
              {(
                [
                  ["en", "English"],
                  ["bn", "বাংলা"],
                ] as const
              ).map(([v, label]) => (
                <label
                  key={v}
                  className={`flex h-11 cursor-pointer items-center rounded-full px-5 text-[14.5px] font-semibold ring-1 ring-inset has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-paddy ${
                    lang === v ? "bg-paddy-wash ring-paddy/40" : "ring-ink/15"
                  }`}
                >
                  <input type="radio" name="aiq-lang" value={v} checked={lang === v} onChange={() => setLang(v)} className="sr-only" />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          <button
            type="button"
            onClick={start}
            disabled={busy}
            className="press inline-flex h-11 items-center gap-2 rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep disabled:opacity-60"
          >
            <Sparkles className="h-4 w-4" aria-hidden />
            {busy ? "Writing and checking questions… (about 20 seconds)" : "Make my quiz"}
          </button>
          <p aria-live="polite" className="text-[14px] text-ink-soft">
            {msg}
          </p>
        </div>
      )}

      {qs && (
        <div className="mt-6">
          <div aria-live="polite">
            {done && (
              <div className="mb-5 rounded-2xl bg-paddy-wash p-4 ring-1 ring-inset ring-paddy/25">
                <p className="text-[17px] font-semibold">
                  {score} of {qs.length} correct
                </p>
                <p className="mt-1 text-[14px] text-ink-soft">
                  {score === qs.length
                    ? `You know ${stageTitle} well. Try the next stage.`
                    : "Read the explanations below, then revisit those topics in your roadmap."}
                </p>
              </div>
            )}
          </div>
          <p className="text-[13px] text-ink-muted">
            {stageTitle} · AI-written by Gemini · {lang === "bn" ? "বাংলা" : "English"}
          </p>
          <ol className="mt-3 space-y-5">
            {qs.map((q, i) => (
              <li key={i}>
                <fieldset>
                  <legend className="text-[15.5px] font-semibold leading-snug">
                    {i + 1}. {q.question}
                  </legend>
                  <div className="mt-2 space-y-1.5">
                    {q.options.map((o, j) => {
                      const chosen = picked[i] === j;
                      const right = done && j === q.answer;
                      const wrong = done && chosen && j !== q.answer;
                      return (
                        <label
                          key={j}
                          className={`flex items-start gap-3 rounded-xl px-4 py-3 text-[15px] ring-1 ring-inset has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-paddy ${
                            right ? "bg-paddy-wash ring-paddy/50" : wrong ? "bg-red-500/10 ring-red-400/60" : chosen ? "bg-paddy-wash/60 ring-paddy/40" : "ring-ink/10"
                          } ${done ? "" : "cursor-pointer hover:bg-paddy-wash/40"}`}
                        >
                          <input
                            type="radio"
                            name={`aiq-${i}`}
                            checked={chosen}
                            disabled={done}
                            onChange={() => setPicked((p) => p.map((x, k) => (k === i ? j : x)))}
                            className="mt-1 accent-paddy"
                          />
                          <span className="flex-1">{o}</span>
                          {right && <Check className="mt-0.5 h-4 w-4 shrink-0 text-paddy" aria-label="Correct answer" />}
                          {wrong && <X className="mt-0.5 h-4 w-4 shrink-0 text-red-500" aria-label="Your answer, wrong" />}
                        </label>
                      );
                    })}
                  </div>
                  {done && <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">{q.explanation}</p>}
                </fieldset>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap gap-3">
            {!done ? (
              <button
                type="button"
                onClick={submit}
                disabled={picked.some((p) => p < 0)}
                className="press inline-flex h-11 items-center rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep disabled:opacity-50"
              >
                {picked.some((p) => p < 0) ? `Answer all ${qs.length} to check` : "Check my answers"}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setQs(null)}
                className="press inline-flex h-11 items-center rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep"
              >
                New quiz
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
