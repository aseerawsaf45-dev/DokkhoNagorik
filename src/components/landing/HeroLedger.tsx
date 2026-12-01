"use client";

import { useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { heroProject, taka, type Milestone } from "./data";

const statusLabel: Record<Milestone["status"], string> = {
  released: "Paid",
  review: "Awaiting approval",
  held: "In escrow",
};

export function HeroLedger() {
  const [milestones, setMilestones] = useState<Milestone[]>(heroProject.milestones);
  const [justReleased, setJustReleased] = useState<string | null>(null);

  const total = milestones.reduce((s, m) => s + m.amount, 0);
  const paid = milestones.filter((m) => m.status === "released").reduce((s, m) => s + m.amount, 0);
  const inReview = milestones.find((m) => m.status === "review");
  const allPaid = paid === total;

  const approve = () => {
    if (!inReview) return;
    setJustReleased(inReview.id);
    setMilestones((prev) => {
      const idx = prev.findIndex((m) => m.id === inReview.id);
      return prev.map((m, i) =>
        i === idx ? { ...m, status: "released" } : i === idx + 1 ? { ...m, status: "review" } : m
      );
    });
  };

  const reset = () => {
    setJustReleased(null);
    setMilestones(heroProject.milestones);
  };

  return (
    <div className="glass-strong relative rounded-[28px] text-ink">
      {/* Header */}
      <div className="relative z-[2] px-6 pt-6 pb-5 sm:px-7 sm:pt-7 border-b border-ink/10">
        <p className="text-[13px] text-ink-muted">{heroProject.client}</p>
        <h2 className="font-display type-semicondensed text-[26px] leading-[1.1] font-semibold mt-1">
          {heroProject.title}
        </h2>
        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-[13px] text-ink-muted">Held in escrow before work began</p>
            <p className="font-display text-[34px] leading-none font-semibold tabular-nums mt-1.5">
              {taka(total)}
            </p>
          </div>
          <span className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full bg-paddy-wash px-3 py-1 text-[12px] font-medium text-paddy-deep">
            <span className="h-1.5 w-1.5 rounded-full bg-paddy" aria-hidden />
            Fully funded
          </span>
        </div>
      </div>

      {/* Milestones, sewn together */}
      <ol className="relative z-[2] px-6 sm:px-7 py-5" aria-label="Project milestones">
        <div aria-hidden className="sew-in absolute left-[35px] sm:left-[39px] top-9 bottom-9 stitch-y text-shapla/80" />
        {milestones.map((m) => {
          const released = m.status === "released";
          const review = m.status === "review";
          return (
            <li key={m.id} className="relative flex items-center gap-4 py-3">
              <span
                aria-hidden
                className={`relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full transition-colors duration-500 ${
                  released
                    ? "bg-paddy text-white"
                    : review
                    ? "bg-haldi ring-4 ring-haldi/25"
                    : "bg-white/80 ring-2 ring-inset ring-ink/15"
                }`}
              >
                {released && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
              </span>
              <div className="min-w-0 flex-1">
                <p className={`text-[15px] leading-snug ${released ? "text-ink" : "text-ink-soft"}`}>
                  {m.title}
                </p>
                <p
                  className={`text-[12.5px] mt-0.5 ${
                    released ? "text-paddy" : review ? "text-[#8a6410]" : "text-ink-muted"
                  }`}
                >
                  {statusLabel[m.status]}
                  {justReleased === m.id && " just now"}
                </p>
              </div>
              <span
                className={`amount-flip font-display text-[17px] font-semibold tabular-nums ${
                  released ? "text-ink" : "text-ink-muted"
                } ${justReleased === m.id ? "-translate-y-0.5" : ""}`}
              >
                {taka(m.amount)}
              </span>
            </li>
          );
        })}
      </ol>

      {/* Payout footer */}
      <div className="relative z-[2] rounded-b-[28px] bg-ink/90 text-field px-6 sm:px-7 py-5 flex flex-wrap items-center justify-between gap-4">
        <div aria-live="polite">
          <p className="text-[13px] text-field/70">Paid to {heroProject.earner}&apos;s bKash</p>
          <p className="font-display text-[26px] leading-none font-semibold tabular-nums mt-1.5">
            {taka(paid)}
            <span className="text-field/50 text-[16px] font-normal"> of {taka(total)}</span>
          </p>
        </div>
        {inReview ? (
          <button
            type="button"
            onClick={approve}
            className="press h-11 rounded-full bg-haldi px-5 text-[14px] font-semibold text-ink hover:bg-[#f5cd6a] cursor-pointer"
          >
            Approve {taka(inReview.amount)}
          </button>
        ) : (
          <button
            type="button"
            onClick={reset}
            className="h-11 inline-flex items-center gap-2 rounded-full border border-field/25 px-5 text-[14px] font-medium text-field hover:bg-field/10 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden />
            {allPaid ? "Project complete. Replay" : "Replay"}
          </button>
        )}
      </div>
    </div>
  );
}
