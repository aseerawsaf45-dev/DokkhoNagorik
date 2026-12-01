"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { projects, projectCategories, taka } from "./data";

export function ProjectsLedger() {
  const [category, setCategory] = useState("All");
  const rows = category === "All" ? projects : projects.filter((p) => p.category === category);
  const totalHeld = rows.reduce((s, p) => s + p.budget, 0);

  return (
    <div>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div role="group" aria-label="Filter projects by field" className="flex flex-wrap gap-2">
          {projectCategories.map((c) => {
            const active = c === category;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(c)}
                className={`press h-10 rounded-full px-4 text-[14px] font-medium cursor-pointer ${
                  active ? "bg-ink text-field" : "glass glass-button text-ink-soft"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
        <p className="text-[14px] text-ink-muted" aria-live="polite">
          {rows.length} example {rows.length === 1 ? "brief" : "briefs"},{" "}
          <span className="text-ink font-medium tabular-nums">{taka(totalHeld)}</span> in budgets
        </p>
      </div>

      <ul className="glass-strong rounded-[28px] px-4 sm:px-8 py-2">
        {rows.map((p, n) => (
          <li
            key={`${category}-${p.id}`}
            data-reveal
            style={{ "--i": n } as CSSProperties}
            className="relative z-[2] border-b border-ink/10 last:border-b-0"
          >
            <Link
              href="/earner/find-projects"
              className="group grid grid-cols-12 gap-x-6 gap-y-2 py-6 items-baseline hover:bg-white/60 -mx-4 px-4 rounded-2xl transition-colors"
            >
              <div className="col-span-12 md:col-span-6">
                <p className="text-[13px] text-ink-muted">{p.client}</p>
                <p className="font-display type-semicondensed text-[22px] sm:text-[24px] leading-tight font-semibold mt-1 group-hover:text-paddy transition-colors">
                  {p.title}
                </p>
              </div>
              <p className="col-span-12 md:col-span-3 text-[14px] text-ink-soft">
                {p.skills.join(", ")}
              </p>
              <p className="col-span-6 md:col-span-1 text-[14px] text-ink-muted whitespace-nowrap">
                {p.timeframe}
              </p>
              <p className="col-span-6 md:col-span-2 text-right font-display text-[22px] font-semibold tabular-nums">
                {taka(p.budget)}
              </p>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <Link
          href="/earner/find-projects"
          className="glass glass-button inline-flex h-12 items-center rounded-full px-6 text-[15px] font-semibold text-ink"
        >
          Browse open briefs
        </Link>
      </div>
    </div>
  );
}
