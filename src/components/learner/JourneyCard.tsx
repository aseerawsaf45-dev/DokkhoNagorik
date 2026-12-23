"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { journeyOf } from "@/lib/journey";

/** The nine steps from first talk to skilled, with one clear next step. Client only: reads saved data. */
export function JourneyCard({ userId }: { userId: string }) {
  const { steps, next, skill } = journeyOf(userId);
  return (
    <section aria-labelledby="journey-h" className="mt-8 rounded-[20px] bg-white p-5 ring-1 ring-ink/10 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="journey-h" className="text-[14px] text-ink-muted">
            Your journey{skill ? ` in ${skill}` : ""}
          </h2>
          <p className="mt-1 font-display type-semicondensed text-[24px] leading-tight font-semibold">
            {next ? `Next: ${next.title}` : "You've proven every stage"}{" "}
            <span lang="bn" className="text-[18px] font-medium text-paddy">
              {next?.bn ?? "দক্ষ"}
            </span>
          </p>
          <p className="mt-1 text-[14.5px] text-ink-soft">{next?.line ?? "Add your best work to your portfolio, or start another skill."}</p>
        </div>
        <Link
          href={next?.href ?? "/learner/portfolio"}
          className="press inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-paddy px-5 text-[15px] font-semibold text-white hover:bg-paddy-deep"
        >
          {next?.cta ?? "Open your portfolio"} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
      <ol className="mt-5 grid gap-x-4 border-t border-ink/10 pt-3 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((s, i) => {
          const current = s.id === next?.id;
          return (
            <li key={s.id}>
              <Link href={s.href} aria-current={current ? "step" : undefined} className={`flex min-h-12 items-start gap-3 rounded-xl px-2 py-2.5 hover:bg-field ${current ? "bg-paddy-wash" : ""}`}>
                <span
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[12.5px] font-semibold tabular-nums ${s.done ? "bg-paddy text-white" : "ring-1 ring-inset ring-ink/25 text-ink-soft"}`}
                >
                  {s.done ? <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-label="Done" /> : i + 1}
                </span>
                <span className="min-w-0">
                  <span className="block text-[14.5px] font-medium">{s.title}</span>
                  <span className="block text-[13px] leading-snug text-ink-muted">{s.line}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
