"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Check, Loader2, Send, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { getCareer, withCareer } from "@/lib/careers";
import { getPublicRoadmap } from "@/lib/roadmaps";
import { canBuild, EMPTY_COACH, FACT_KEYS, FACT_LABEL, neededFacts, readCoach, writeCoach, type ChatMessage, type CoachPlan, type CoachState } from "@/lib/coach";
import { CoachPlanView } from "@/components/learner/CoachPlanView";
import type { LearnerProfile } from "@/types";

const subscribeNoop = () => () => {};
const GOAL_LINE = { freelance: "Become a freelancer", job: "Get a job", business: "Start a business" } as const;
const STARTERS = [
  "আমি একজন ছাত্র, অবসর সময়ে আয় করতে চাই।",
  "আমি চাকরি খুঁজছি, কোন স্কিল শিখব বুঝতে পারছি না।",
  "I have a job but want to change my career.",
];

/** The learner's profile with the coach's plan in it, so roadmap, timeline and plan pages follow it. */
function profileWithPlan(old: LearnerProfile | null, userId: string, plan: CoachPlan): LearnerProfile | null {
  const career = getCareer(plan.careerId);
  if (!career) return null;
  const kept = (old?.goals ?? []).filter((g) => !/^(Scope|Clients|Level|Device): /.test(g) && !Object.values(GOAL_LINE).includes(g as never));
  const base: LearnerProfile = {
    ...(old ?? { interests: [], skills: [], learningFormat: "Project-based & Hands-on", budgetPreference: "free" as const, targetDomain: "" }),
    userId,
    interests: old?.interests.length ? old.interests : (getPublicRoadmap(career.roadmap)?.interests ?? []).slice(0, 1),
    hoursPerWeek: plan.hoursPerWeek,
    goals: [GOAL_LINE[plan.scope], `Scope: ${plan.scope}`, `Clients: ${plan.clients}`, `Level: ${plan.level}`, `Device: ${plan.device}`, ...kept],
  };
  return withCareer(base, career);
}

export default function CoachPage() {
  const { currentUser } = useApp();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  if (!isClient || !currentUser) return <div className="h-96 max-w-5xl rounded-[20px] bg-ink/5" aria-busy="true" aria-label="Loading" />;
  return <Coach key={currentUser.id} userId={currentUser.id} />;
}

function Coach({ userId }: { userId: string }) {
  const { refreshData } = useApp();
  const [s, setS] = useState<CoachState>(() => readCoach(userId));
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState<"" | "chat" | "plan">("");
  const [error, setError] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const planTop = useRef<HTMLDivElement>(null);

  const save = (next: CoachState) => {
    setS(next);
    writeCoach(userId, next);
  };

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [s.messages.length, busy]);

  const known = FACT_KEYS.filter((k) => s.facts[k]).length;
  const ready = canBuild(s.facts);
  const needed = neededFacts(s.facts);

  const post = async (url: string, body: unknown) => {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await res.json();
    if (data.status !== "ok") throw new Error(data.message || "The coach couldn't answer that time. Try again.");
    return data;
  };
  const say = (e: unknown) =>
    setError(e instanceof TypeError || e instanceof SyntaxError ? "Couldn't reach the coach. Check your connection and try again." : (e as Error).message);

  const send = async (text: string) => {
    const content = text.trim().slice(0, 2000);
    if (!content || busy) return;
    const messages: ChatMessage[] = [...s.messages, { role: "user", content }];
    const before = s;
    setS({ ...s, messages, options: [] });
    setDraft("");
    setError("");
    setBusy("chat");
    try {
      const d = await post("/api/coach", { messages, facts: s.facts });
      save({ ...before, messages: [...messages, { role: "assistant", content: d.reply }], facts: d.facts, options: d.options });
    } catch (e) {
      setS(before); // nothing lost: the text goes back in the box
      setDraft(content);
      say(e);
    } finally {
      setBusy("");
    }
  };

  const build = async () => {
    if (busy) return;
    setError("");
    setBusy("plan");
    try {
      const d = await post("/api/coach/plan", { messages: s.messages, facts: s.facts });
      save({ ...s, plan: d.plan, applied: false });
      setTimeout(() => planTop.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } catch (e) {
      say(e);
    } finally {
      setBusy("");
    }
  };

  const use = () => {
    if (!s.plan) return;
    const profile = profileWithPlan(mockStore.getLearnerProfile(userId), userId, s.plan);
    if (!profile) return;
    mockStore.saveLearnerProfile(profile);
    refreshData();
    save({ ...s, applied: true });
  };

  const restart = () => {
    if (!window.confirm("Delete this chat and the plan made from it? Your roadmap and progress stay as they are.")) return;
    save(EMPTY_COACH);
    setDraft("");
    setError("");
  };

  return (
    <div className="max-w-5xl pb-16 text-ink">
      <h1 className="font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] leading-[1.05] font-semibold">Career coach</h1>
      <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
        Tell the AI about yourself in Bangla or English. It makes you a career plan, a roadmap at your pace and examples to start from.
      </p>

      <div className="mt-6 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section aria-label="Chat with the career coach" className="flex flex-col rounded-[20px] bg-white ring-1 ring-ink/10">
          <div ref={log} role="log" aria-live="polite" tabIndex={0} aria-label="Conversation" className="h-[42vh] sm:h-[min(56vh,520px)] space-y-3 overflow-y-auto p-4 focus-visible:outline-2 focus-visible:outline-paddy sm:p-5">
            <Bubble role="assistant">
              আসসালামু আলাইকুম। আপনার জন্য একটা ক্যারিয়ার প্ল্যান বানাতে চাই, তাই আগে আপনাকে একটু জানি। আপনি এখন কী করছেন: পড়াশোনা, চাকরি, নাকি অন্য কিছু?
              {"\n\n"}You can also answer in English. What are you doing now: studying, working or something else?
            </Bubble>
            {s.messages.map((m, i) => (
              <Bubble key={i} role={m.role}>
                {m.content}
              </Bubble>
            ))}
            {busy === "chat" && (
              <p className="flex items-center gap-2 text-[14px] text-ink-muted">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Coach is writing…
              </p>
            )}
          </div>

          <div className="border-t border-ink/10 p-3 sm:p-4">
            {!busy && (s.messages.length === 0 || s.options.length > 0) && (
              <div className="mb-3 flex flex-wrap gap-2">
                {(s.messages.length ? s.options : STARTERS).map((o) => (
                  <button key={o} type="button" onClick={() => send(o)} className="press min-h-10 rounded-2xl px-3.5 py-2 text-left text-[14px] font-medium ring-1 ring-inset ring-paddy/35 hover:bg-paddy-wash">
                    {o}
                  </button>
                ))}
              </div>
            )}
            {ready && !s.plan && (
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-paddy-wash p-3 pl-4">
                <p className="text-[14px] font-medium">The coach knows enough to make your plan. You can also keep talking.</p>
                <button type="button" onClick={build} disabled={!!busy} className="press inline-flex h-10 items-center gap-2 rounded-full bg-paddy px-4 text-[14px] font-semibold text-white hover:bg-paddy-deep disabled:opacity-60">
                  {busy === "plan" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
                  {busy === "plan" ? "Making your plan…" : "Make my plan"}
                </button>
              </div>
            )}
            {error && (
              <p role="alert" className="mb-2 text-[14px] font-medium text-red-600">
                {error}
              </p>
            )}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void send(draft);
              }}
              className="flex items-end gap-2"
            >
              <label htmlFor="coach-input" className="sr-only">
                Your message
              </label>
              <textarea
                id="coach-input"
                rows={2}
                value={draft}
                maxLength={2000}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    void send(draft);
                  }
                }}
                placeholder="বাংলা বা English-এ লিখুন"
                className="min-h-12 flex-1 resize-none rounded-2xl bg-white px-4 py-3 text-[16px] ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy"
              />
              <button type="submit" disabled={!!busy || !draft.trim()} aria-label="Send" className="press grid h-12 w-12 shrink-0 place-items-center rounded-full bg-paddy text-white hover:bg-paddy-deep disabled:opacity-50">
                <Send className="h-5 w-5" aria-hidden />
              </button>
            </form>
            <p className="mt-2 text-[12.5px] leading-relaxed text-ink-muted">
              Don&apos;t share phone numbers, ID or bank details. Your messages go to Google Gemini to write the replies. The chat is private to you.
            </p>
          </div>
        </section>

        <aside aria-labelledby="coach-known" className="rounded-[20px] bg-white p-5 ring-1 ring-ink/10 lg:sticky lg:top-6">
          <h2 id="coach-known" className="text-[16px] font-semibold">
            What the coach knows
          </h2>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/10" role="progressbar" aria-label="Topics covered" aria-valuemin={0} aria-valuemax={FACT_KEYS.length} aria-valuenow={known}>
            <div className="h-full rounded-full bg-paddy transition-[width] duration-500" style={{ width: `${(known / FACT_KEYS.length) * 100}%` }} />
          </div>
          <dl className="mt-3 max-h-[300px] space-y-2.5 overflow-y-auto text-[14px] leading-snug">
            {FACT_KEYS.map((k) => (
              <div key={k} className="flex gap-2">
                <Check className={`mt-0.5 h-4 w-4 shrink-0 ${s.facts[k] ? "text-paddy" : "text-ink/20"}`} aria-hidden />
                <div className="min-w-0">
                  <dt className={s.facts[k] ? "font-semibold" : "text-ink-muted"}>
                    {FACT_LABEL[k]}
                    {needed.includes(k) && <span className="text-[12.5px]"> (needed)</span>}
                  </dt>
                  {s.facts[k] && <dd className="break-words text-ink-soft">{s.facts[k]}</dd>}
                </div>
              </div>
            ))}
          </dl>
          <button
            type="button"
            onClick={build}
            disabled={!ready || !!busy}
            className="press mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-paddy px-5 text-[15px] font-semibold text-white hover:bg-paddy-deep disabled:opacity-50"
          >
            {busy === "plan" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Sparkles className="h-4 w-4" aria-hidden />}
            {busy === "plan" ? "Making your plan…" : s.plan ? "Make a new plan" : "Make my plan"}
          </button>
          <p aria-live="polite" className="mt-2 text-[13px] leading-relaxed text-ink-muted">
            {busy === "plan"
              ? "This takes up to a minute. Keep this page open."
              : ready
              ? "Something wrong here? Tell the coach and it will correct it."
              : "Answer the needed topics to unlock your plan."}
          </p>
          {s.messages.length > 0 && !busy && (
            <button type="button" onClick={restart} className="mt-2 min-h-10 text-[13.5px] font-semibold text-ink-soft underline underline-offset-4 hover:text-ink">
              Delete chat and start over
            </button>
          )}
        </aside>
      </div>

      <div ref={planTop} className="mt-6 scroll-mt-20">
        {s.plan && <CoachPlanView plan={s.plan} applied={s.applied} onUse={use} />}
      </div>
    </div>
  );
}

function Bubble({ role, children }: { role: "user" | "assistant"; children: React.ReactNode }) {
  return (
    <div className={role === "user" ? "flex justify-end" : "flex"}>
      <p className={`max-w-[86%] whitespace-pre-line break-words rounded-2xl px-4 py-2.5 text-[15.5px] leading-relaxed ${role === "user" ? "bg-paddy text-white" : "bg-paddy-wash/70 text-ink"}`}>
        <span className="sr-only">{role === "user" ? "You: " : "Coach: "}</span>
        {children}
      </p>
    </div>
  );
}
