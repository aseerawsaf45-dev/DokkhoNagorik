"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { CoachPlan } from "@/lib/coach";
import { getCareer, payLine, PAY_CHECKED } from "@/lib/careers";

const card = "rounded-[20px] bg-white p-5 ring-1 ring-ink/10 sm:p-6";
const h3 = "font-display type-semicondensed text-[21px] font-semibold";
const weeks = (a: number, b: number) => (a === b ? `Week ${a}` : `Weeks ${a}–${b}`);

/** The plan the coach made. Weeks, stages, topics and pay come from our own data; the rest is AI. */
export function CoachPlanView({ plan, applied, onUse }: { plan: CoachPlan; applied: boolean; onUse: () => void }) {
  const career = getCareer(plan.careerId);
  const title = career?.title ?? plan.goal?.title;
  if (!title) return null;
  const alt = getCareer(plan.alternative?.careerId);
  const pay = career ? payLine(career.pay) : null;

  return (
    <div className="space-y-4">
      <section aria-labelledby="cp-title" className={card}>
        <p className="text-[14px] font-medium text-paddy">{plan.goal?.custom ? "Made for your goal" : "Your career plan"}</p>
        <h2 id="cp-title" className="mt-1 font-display type-semicondensed text-[clamp(26px,3.4vw,36px)] leading-[1.08] font-semibold">
          {title} <span lang="bn" className="block text-[0.6em] font-medium text-ink-soft sm:inline">{career?.bn ?? plan.goal?.bn}</span>
        </h2>
        <p className="mt-3 text-[16px] leading-relaxed">{plan.why}</p>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{plan.summary}</p>
        <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            ["Pace", `${plan.hoursPerWeek} hours a week`],
            ["Roadmap", `About ${plan.totalWeeks} weeks`],
            ["Working as", { freelance: "Freelancer", job: "Employee", business: "Own business" }[plan.scope]],
            ["Device", { phone: "Phone", computer: "Computer", both: "Phone and computer" }[plan.device]],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[13px] text-ink-muted">{k}</dt>
              <dd className="mt-0.5 text-[15px] font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        {pay && (
          <p className="mt-4 text-[13.5px] leading-relaxed text-ink-muted">
            Published pay: {pay}. Checked {PAY_CHECKED}; beginners in Bangladesh usually start lower.{" "}
            <Link href="/learner/careers" className="font-semibold text-paddy underline underline-offset-2">
              See sources
            </Link>
          </p>
        )}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {applied ? (
            <>
              <p role="status" className="inline-flex h-11 items-center gap-2 rounded-full bg-paddy-wash px-5 text-[14.5px] font-semibold text-paddy-deep">
                <Check className="h-4 w-4" aria-hidden /> You&apos;re following this plan
              </p>
              {(
                [
                  ["/learner/roadmap", "Open roadmap"],
                  ["/learner/timeline", "Timeline"],
                  ["/learner/plan", "Day-by-day plan"],
                ] as const
              ).map(([href, label]) => (
                <Link key={href} href={href} className="inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-[14.5px] font-semibold ring-1 ring-inset ring-ink/25 hover:ring-ink">
                  {label} <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              ))}
            </>
          ) : (
            <>
              <button type="button" onClick={onUse} className="press inline-flex h-11 items-center rounded-full bg-paddy px-6 text-[15px] font-semibold text-white hover:bg-paddy-deep">
                Use this plan
              </button>
              <p className="text-[13.5px] text-ink-muted">Your roadmap, timeline and weekly hours will switch to it.</p>
            </>
          )}
        </div>
      </section>

      <section aria-labelledby="cp-week" className={card}>
        <h3 id="cp-week" className={h3}>Start this week</h3>
        <ol className="mt-3 space-y-2.5">
          {plan.firstWeek.map((s, i) => (
            <li key={i} className="flex gap-3 text-[15px] leading-relaxed">
              <span className="font-semibold tabular-nums text-paddy">{i + 1}</span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="cp-check" className={card}>
        <h3 id="cp-check" className={h3}>Where you should be, and when</h3>
        <ol className="mt-4 space-y-6 border-l-2 border-paddy/30 pl-5">
          {plan.checkpoints.map((c) => (
            <li key={c.label} className="text-[15px] leading-relaxed">
              <p className="text-[13.5px] font-semibold text-paddy">{c.label}</p>
              <p className="mt-0.5 font-semibold">{c.target}</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-ink-soft">
                {c.actions.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
              <p className="mt-1.5 text-ink-soft">
                <span className="font-semibold text-ink">To show for it: </span>
                {c.proof}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="cp-road" className={card}>
        <h3 id="cp-road" className={h3}>Your roadmap</h3>
        <p className="mt-1 text-[14px] text-ink-muted">{plan.goal?.custom
            ? "We don't have a ready roadmap for this, so AI wrote one for you, using our checked lessons where they fit. Check important facts yourself."
            : `The real ${title} roadmap at your pace, with notes for you.`}</p>
        <ol className="mt-3 divide-y divide-ink/10">
          {plan.stages.map((s, i) => (
            <li key={s.id} className="py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <p className="text-[16px] font-semibold">
                  {i + 1}. {s.title}
                </p>
                <p className="text-[13.5px] tabular-nums text-ink-muted">{weeks(s.startWeek, s.endWeek)}</p>
              </div>
              {s.note && <p className="mt-1 text-[15px] leading-relaxed">{s.note}</p>}
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-muted">
                {s.topics.join(", ")}
                {s.project ? `. Project: ${s.project}` : ""}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {(plan.strengths.length > 0 || plan.limits.length > 0) && (
        <div className="grid gap-4 md:grid-cols-2">
          {plan.strengths.length > 0 && (
            <section aria-labelledby="cp-str" className={card}>
              <h3 id="cp-str" className={h3}>Use your strengths</h3>
              <dl className="mt-3 space-y-3 text-[15px] leading-relaxed">
                {plan.strengths.map((x, i) => (
                  <div key={i}>
                    <dt className="font-semibold">{x.point}</dt>
                    <dd className="text-ink-soft">{x.use}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
          {plan.limits.length > 0 && (
            <section aria-labelledby="cp-lim" className={card}>
              <h3 id="cp-lim" className={h3}>Work around your limits</h3>
              <dl className="mt-3 space-y-3 text-[15px] leading-relaxed">
                {plan.limits.map((x, i) => (
                  <div key={i}>
                    <dt className="font-semibold">{x.point}</dt>
                    <dd className="text-ink-soft">{x.plan}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>
      )}

      <section aria-labelledby="cp-ex" className={card}>
        <h3 id="cp-ex" className={h3}>Examples for you</h3>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <div>
            <h4 className="text-[15px] font-semibold">A study day</h4>
            <ul className="mt-2 space-y-2 text-[14.5px] leading-relaxed">
              {plan.exampleDay.map((d, i) => (
                <li key={i} className="flex gap-3">
                  <span className="w-24 shrink-0 font-semibold tabular-nums">{d.time}</span>
                  <span className="text-ink-soft">{d.task}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[15px] font-semibold">A first project: {plan.exampleProject.title}</h4>
            <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">{plan.exampleProject.brief}</p>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-[14.5px] leading-relaxed text-ink-soft">
              {plan.exampleProject.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          </div>
        </div>
        {plan.exampleMessage.text && (
          <div className="mt-6">
            <h4 className="text-[15px] font-semibold">A message to send later: {plan.exampleMessage.to}</h4>
            <p className="mt-2 whitespace-pre-line rounded-2xl bg-paddy-wash/60 p-4 text-[14.5px] leading-relaxed">{plan.exampleMessage.text}</p>
            <p className="mt-1.5 text-[13px] text-ink-muted">Fill in the brackets, and send it once you have a sample to show.</p>
          </div>
        )}
      </section>

      {plan.alternative && alt && (
        <p className="px-1 text-[14.5px] leading-relaxed text-ink-soft">
          <span className="font-semibold text-ink">Another good fit: {alt.title}. </span>
          {plan.alternative.why} Tell the coach if you&apos;d rather plan for that.
        </p>
      )}
      <p className="px-1 text-[13px] text-ink-muted">
        Written by Gemini from your chat. Weeks and topics come from our roadmap. It can&apos;t promise work or income, so use your own judgement too.
      </p>
    </div>
  );
}
