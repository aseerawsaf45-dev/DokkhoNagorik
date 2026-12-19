"use client";

import { useState } from "react";
import { AlertCircle, Bot, Check, Loader2, RefreshCw, Sparkles } from "lucide-react";
import type { LearnerProfile } from "@/types";
import type { CareerMatch } from "@/lib/careers";

type Advice = {
  summary: string;
  careers: { id: string; why: string; watchOut: string; firstSteps: string[] }[];
};
type State =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "ok"; advice: Advice }
  | { kind: "problem"; message: string };

const KEY = "dokkhonagorik_career_advice_v1";

/** Saved advice is reused only while the survey answers and top matches are the same. */
function fingerprint(profile: LearnerProfile, matches: CareerMatch[]) {
  return JSON.stringify([
    profile.userId,
    profile.interests,
    profile.goals,
    profile.hoursPerWeek,
    profile.educationLevel,
    matches.map((m) => m.career.id),
  ]);
}

function loadSaved(fp: string): Advice | null {
  try {
    const saved = JSON.parse(window.localStorage.getItem(KEY) ?? "null") as { fp: string; advice: Advice } | null;
    return saved?.fp === fp ? saved.advice : null;
  } catch {
    return null;
  }
}

export function CareerAdvice({ profile, matches }: { profile: LearnerProfile; matches: CareerMatch[] }) {
  const top = matches.slice(0, 3);
  const fp = fingerprint(profile, top);
  const [state, setState] = useState<State>(() => {
    const saved = loadSaved(fp);
    return saved ? { kind: "ok", advice: saved } : { kind: "idle" };
  });

  const ask = async () => {
    setState({ kind: "loading" });
    try {
      const res = await fetch("/api/career-advice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profile: {
            ageRange: profile.ageRange,
            educationLevel: profile.educationLevel,
            occupation: profile.occupation,
            interests: profile.interests,
            skills: profile.skills,
            goals: profile.goals,
            hoursPerWeek: profile.hoursPerWeek,
          },
          matches: top.map((m) => ({
            id: m.career.id,
            title: m.career.title,
            field: m.career.category,
            kind: m.career.kind,
            why: m.career.why,
            reasons: m.reasons,
            weeks: m.weeks,
          })),
        }),
      });
      const data = (await res.json()) as { status: string; advice?: Advice; message?: string };
      if (data.status === "ok" && data.advice) {
        window.localStorage.setItem(KEY, JSON.stringify({ fp, advice: data.advice }));
        setState({ kind: "ok", advice: data.advice });
      } else {
        setState({ kind: "problem", message: data.message ?? "The AI couldn't write advice right now." });
      }
    } catch {
      setState({ kind: "problem", message: "Couldn't reach the server. Check your connection and try again." });
    }
  };

  const title = (id: string) => top.find((m) => m.career.id === id)?.career.title ?? id;

  return (
    <section aria-labelledby="ai-advice-title" className="mt-8 rounded-[22px] bg-ink p-6 text-field sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-haldi">
            <Bot className="h-4 w-4" aria-hidden /> AI career adviser
          </p>
          <h2 id="ai-advice-title" className="mt-1 font-display type-semicondensed text-[24px] leading-tight font-semibold">
            Why these careers fit you, and where to start
          </h2>
          <p className="mt-2 text-[14.5px] leading-relaxed text-field/75">
            The ranking below comes from a scoring method that shows its reasons. The AI reads your survey and your top
            three matches, then writes personal advice and first steps.
          </p>
        </div>
        {state.kind !== "loading" && (
          <button
            type="button"
            onClick={ask}
            className="press inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full bg-haldi px-5 text-[14.5px] font-semibold text-ink hover:brightness-95"
          >
            {state.kind === "ok" ? <RefreshCw className="h-4 w-4" aria-hidden /> : <Sparkles className="h-4 w-4" aria-hidden />}
            {state.kind === "ok" ? "Write it again" : "Get my AI advice"}
          </button>
        )}
      </div>

      <div aria-live="polite">
        {state.kind === "loading" && (
          <p className="mt-6 flex items-center gap-2 text-[14.5px] text-field/80">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Reading your answers and writing advice…
          </p>
        )}

        {state.kind === "problem" && (
          <p className="mt-6 flex items-start gap-2 rounded-2xl bg-field/10 p-4 text-[14.5px] text-field/85">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-haldi" aria-hidden />
            <span>
              {state.message} Your matches and their reasons below still work without it.
            </span>
          </p>
        )}

        {state.kind === "ok" && (
          <div className="mt-6">
            <p className="text-[16px] leading-relaxed">{state.advice.summary}</p>
            <ol className="mt-5 grid grid-cols-1 gap-3 lg:grid-cols-3">
              {state.advice.careers.map((c) => (
                <li key={c.id} className="rounded-2xl bg-field/[0.07] p-5 ring-1 ring-field/10">
                  <h3 className="font-display text-[18px] leading-snug font-semibold">{title(c.id)}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-field/85">{c.why}</p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-field/70">
                    <span className="font-semibold text-haldi">Watch out: </span>
                    {c.watchOut}
                  </p>
                  <p className="mt-4 text-[12.5px] font-semibold uppercase tracking-wide text-field/60">First two weeks</p>
                  <ul className="mt-2 space-y-1.5">
                    {c.firstSteps.map((s) => (
                      <li key={s} className="flex gap-2 text-[13.5px] leading-relaxed">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-haldi" aria-hidden /> {s}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-[12.5px] text-field/55">Written by Google Gemini for you. AI can be wrong: check anything important.</p>
          </div>
        )}
      </div>
    </section>
  );
}
