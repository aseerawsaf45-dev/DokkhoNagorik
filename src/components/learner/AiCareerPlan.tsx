"use client";

import { customPart } from "@/lib/roadmaps/custom";
import { useEffect, useState } from "react";
import { CalendarDays, Sparkles } from "lucide-react";

type Plan = {
  roadmap: string;
  career: string | null;
  hoursPerWeek: number;
  fromWeek: number;
  totalWeeks: number;
  summary: string;
  earningStep: string;
  made: string;
  weeks: { week: number; topics: string[]; projects: string[]; goal: string; proof: string; tip: string; sessions: { day: string; minutes: number; task: string }[] }[];
};

const key = (userId: string) => `dn-ai-plan-${userId}`;
const fmtMin = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}` : `${m} min`);

/**
 * AI career plan on the Plan page: the learner's next 4 weeks, day by day. The topics in each week
 * come from the same schedule as the Timeline page; Gemini writes the daily sessions, a weekly proof
 * and a tip. Saved on this device so it is there next time; "Make a new plan" replaces it.
 */
export function AiCareerPlan(props: {
  userId: string;
  roadmap: string;
  career?: string;
  hoursPerWeek: number;
  fromWeek: number;
  level?: string | null;
  scope?: string | null;
  device?: string | null;
}) {
  const [plan, setPlan] = useState<Plan | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [open, setOpen] = useState(0);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key(props.userId)) ?? "null") as Plan | null;
      // A plan for a different roadmap or pace is out of date.
      if (saved && saved.roadmap === props.roadmap && saved.hoursPerWeek === props.hoursPerWeek) setPlan(saved);
    } catch {}
  }, [props.userId, props.roadmap, props.hoursPerWeek]);

  const make = async () => {
    setBusy(true);
    setMsg("");
    try {
      const res = await fetch("/api/career-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...customPart(props.roadmap),
          roadmap: props.roadmap,
          career: props.career,
          hoursPerWeek: props.hoursPerWeek,
          fromWeek: props.fromWeek,
          level: props.level,
          scope: props.scope,
          device: props.device,
        }),
      });
      const data = await res.json();
      if (data.status === "ok") {
        setPlan(data.plan);
        setOpen(0);
        localStorage.setItem(key(props.userId), JSON.stringify(data.plan));
        window.dispatchEvent(new Event("dn-coach")); // saves it to a real account
      } else setMsg(data.message || "The AI couldn't write a plan right now.");
    } catch {
      setMsg("Couldn't reach the AI. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section aria-labelledby="ai-plan-title" className="mt-6 rounded-[20px] bg-white p-5 ring-1 ring-ink/10 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 id="ai-plan-title" className="flex items-center gap-2 font-display type-semicondensed text-[22px] font-semibold">
            <Sparkles className="h-5 w-5 text-paddy" aria-hidden /> Your next 4 weeks, day by day
          </h2>
          <p className="mt-1 max-w-2xl text-[14.5px] leading-relaxed text-ink-soft">
            {plan
              ? `Weeks ${plan.weeks[0]?.week}–${plan.weeks[plan.weeks.length - 1]?.week} of ${plan.totalWeeks} at ${plan.hoursPerWeek} hours a week. Made ${new Date(plan.made).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}.`
              : `The AI takes the topics your roadmap schedules for your next 4 weeks at ${props.hoursPerWeek} hours a week and turns them into daily sessions that fit your device and level.`}
          </p>
        </div>
        <button
          type="button"
          onClick={make}
          disabled={busy}
          className={`press inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-[14.5px] font-semibold disabled:opacity-60 ${
            plan ? "ring-1 ring-inset ring-ink/25 hover:ring-ink" : "bg-paddy text-white hover:bg-paddy-deep"
          }`}
        >
          <Sparkles className="h-4 w-4" aria-hidden />
          {busy ? "Planning… (about 30 seconds)" : plan ? "Make a new plan" : "Make my plan"}
        </button>
      </div>
      <p aria-live="polite" className="mt-2 text-[14px] text-ink-soft">
        {msg}
      </p>

      {plan && (
        <div className="mt-3">
          <p className="text-[15.5px] leading-relaxed">{plan.summary}</p>
          <ol className="mt-4 space-y-2">
            {plan.weeks.map((w, i) => {
              const total = w.sessions.reduce((n, s) => n + s.minutes, 0);
              const isOpen = open === i;
              return (
                <li key={w.week} className="rounded-2xl ring-1 ring-inset ring-ink/10">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`ai-week-${w.week}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-start gap-3 rounded-2xl px-4 py-3.5 text-left hover:bg-paddy-wash/40"
                  >
                    <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-paddy" aria-hidden />
                    <span className="flex-1">
                      <span className="block text-[15.5px] font-semibold">
                        Week {w.week} <span className="font-normal text-ink-muted">· {fmtMin(total)}</span>
                      </span>
                      <span className="mt-0.5 block text-[14px] text-ink-soft">{w.goal}</span>
                    </span>
                    <span aria-hidden className="text-ink-muted">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div id={`ai-week-${w.week}`} className="px-4 pb-4">
                      <p className="text-[13px] text-ink-muted">
                        From your roadmap: {[...w.topics, ...w.projects.map((p) => `project: ${p}`)].join(" · ")}
                      </p>
                      <ul className="mt-3 divide-y divide-ink/10">
                        {w.sessions.map((s, j) => (
                          <li key={j} className="flex gap-3 py-2.5 text-[14.5px]">
                            <span className="w-[86px] shrink-0 font-semibold">{s.day}</span>
                            <span className="flex-1 leading-relaxed">{s.task}</span>
                            <span className="shrink-0 tabular-nums text-ink-muted">{fmtMin(s.minutes)}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-3 text-[14px] leading-relaxed">
                        <span className="font-semibold">By Friday, show: </span>
                        {w.proof}
                      </p>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">
                        <span className="font-semibold text-ink">Tip: </span>
                        {w.tip}
                      </p>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
          {plan.earningStep && (
            <p className="mt-4 rounded-2xl bg-paddy-wash p-4 text-[14.5px] leading-relaxed ring-1 ring-inset ring-paddy/25">
              <span className="font-semibold">Step toward your goal: </span>
              {plan.earningStep}
            </p>
          )}
          <p className="mt-3 text-[12.5px] text-ink-muted">Written by Gemini from your roadmap schedule. Adjust it to your real week.</p>
        </div>
      )}
    </section>
  );
}
