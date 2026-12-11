"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, Smartphone } from "lucide-react";

export type CatalogueSkill = {
  slug: string;
  title: string;
  bangla: string;
  group: string;
  summary: string;
  hours: number;
  phoneFriendly: boolean;
  software: { name: string; stage: "start" | "grow" | "pro"; free: boolean }[];
  careers: { title: string; pay: string | null }[];
};

const STAGE_LABEL = { start: "Start", grow: "Grow", pro: "Pro" } as const;

export function SkillCatalogue({ skills, groups }: { skills: CatalogueSkill[]; groups: string[] }) {
  const [q, setQ] = useState("");
  const [group, setGroup] = useState<string>("All");

  const shown = useMemo(() => {
    const term = q.trim().toLowerCase();
    return skills.filter(
      (s) =>
        (group === "All" || s.group === group) &&
        (!term ||
          [s.title, s.bangla, s.summary, ...s.software.map((x) => x.name), ...s.careers.map((c) => c.title)]
            .join(" ")
            .toLowerCase()
            .includes(term))
    );
  }, [skills, q, group]);

  const chip = (active: boolean) =>
    `rounded-full px-4 py-2 text-[14px] font-medium ring-1 ring-inset transition-colors cursor-pointer ${
      active ? "bg-ink text-field ring-ink" : "bg-white/70 text-ink ring-ink/10 hover:bg-white"
    }`;

  return (
    <>
      <div className="mt-8 relative max-w-md">
        <label htmlFor="skill-search" className="sr-only">
          Search skills, software or careers
        </label>
        <Search className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2" aria-hidden />
        <input
          id="skill-search"
          type="search"
          placeholder="Search, e.g. CapCut, Photoshop, voice-over"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="w-full h-12 pl-11 pr-4 text-[16px] bg-white border border-ink/10 rounded-full text-ink placeholder:text-ink-muted focus:outline-none focus:border-paddy transition-colors"
        />
      </div>

      <div role="group" aria-label="Filter by area" className="mt-5 flex flex-wrap gap-2">
        {["All", ...groups].map((g) => (
          <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)} className={chip(group === g)}>
            {g}
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {shown.length} skills shown
      </p>

      {groups
        .filter((g) => shown.some((s) => s.group === g))
        .map((g) => (
          <section key={g} aria-labelledby={`g-${g}`} className="mt-12">
            <h2 id={`g-${g}`} className="font-display type-semicondensed text-[28px] font-semibold">
              {g}
            </h2>
            <ul className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {shown
                .filter((s) => s.group === g)
                .map((s) => (
                  <li key={s.slug} className="glass-strong flex flex-col rounded-[24px] p-6">
                    <div className="relative z-[2] flex flex-1 flex-col">
                      <p lang="bn" className="font-display text-[15px] text-paddy">
                        {s.bangla}
                      </p>
                      <h3 className="font-display type-semicondensed text-[23px] leading-tight font-semibold">{s.title}</h3>
                      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-ink-muted">
                        <span>About {s.hours} hours</span>
                        {s.phoneFriendly && (
                          <span className="inline-flex items-center gap-1">
                            <Smartphone className="h-3.5 w-3.5" aria-hidden /> You can start on a phone
                          </span>
                        )}
                      </p>
                      <p className="mt-3 text-[14.5px] leading-relaxed text-ink-soft">{s.summary}</p>

                      {s.software.length > 0 && (
                        <div className="mt-4 border-t border-ink/10 pt-3">
                          <h4 className="text-[13px] font-medium text-ink-muted">Software you&apos;ll learn, basic to pro</h4>
                          <ul className="mt-2 flex flex-wrap gap-1.5">
                            {s.software.map((x) => (
                              <li
                                key={x.name}
                                className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[12.5px] text-ink ring-1 ring-inset ring-ink/10"
                              >
                                <span className="text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                                  {STAGE_LABEL[x.stage]}
                                </span>
                                {x.name}
                                {x.free && <span className="sr-only">(free)</span>}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {s.careers.length > 0 && (
                        <div className="mt-4 border-t border-ink/10 pt-3">
                          <h4 className="text-[13px] font-medium text-ink-muted">Careers it leads to</h4>
                          <ul className="mt-1.5 space-y-1 text-[14px]">
                            {s.careers.map((c) => (
                              <li key={c.title}>
                                <span className="font-medium">{c.title}</span>
                                {c.pay && <span className="block text-[13px] text-ink-muted">{c.pay}</span>}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <Link
                        href={`/roadmaps/${s.slug}`}
                        className="mt-auto inline-flex w-fit items-center gap-1.5 pt-5 text-[15px] font-semibold text-paddy hover:underline underline-offset-4"
                      >
                        Open the roadmap <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                    </div>
                  </li>
                ))}
            </ul>
          </section>
        ))}

      {shown.length === 0 && (
        <p className="mt-10 text-[16px] text-ink-muted">
          Nothing matches &ldquo;{q}&rdquo;. Try a software name like Canva or Excel, or a job like photographer.
        </p>
      )}

      <p className="mt-12 text-[14px] leading-relaxed text-ink-muted max-w-[70ch]">
        Pay figures come from public rate guides and salary sites; sources are listed on each career in your dashboard.
        Most are international freelance rates, and beginners in Bangladesh usually start lower.
      </p>
    </>
  );
}
