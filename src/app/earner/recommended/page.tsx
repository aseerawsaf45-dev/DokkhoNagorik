"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { EarnerProfile } from "@/types";
import { calculateMatchScore } from "@/lib/matchingEngine";
import { Check } from "lucide-react";

const taka = (n: number) => `৳${n.toLocaleString("en-IN")}`;

const weights = [
  { label: "Skills", value: 40 },
  { label: "Portfolio relevance", value: 25 },
  { label: "Experience level", value: 15 },
  { label: "Availability", value: 10 },
  { label: "Budget fit", value: 10 },
];

export default function RecommendedProjectsPage() {
  const { currentUser } = useApp();
  const [profile, setProfile] = useState<EarnerProfile | null>(null);
  const [scoredProjects, setScoredProjects] = useState<any[]>([]);

  useEffect(() => {
    if (!currentUser) return;
    const ep = mockStore.getEarnerProfile(currentUser.id) || mockStore.getEarnerProfile("user-earner-1");
    setProfile(ep);
    const projects = mockStore.getMarketplaceProjects();
    const portfolio = mockStore.getPortfolioProjects(currentUser.id);

    if (ep) {
      const scored = projects.map((p) => {
        const match = calculateMatchScore(ep, p, portfolio);
        return { project: p, ...match };
      });
      // sort descending by overallScore
      scored.sort((a, b) => b.overallScore - a.overallScore);
      setScoredProjects(scored);
    }
  }, [currentUser]);

  if (!currentUser || !profile) return null;

  return (
    <div className="text-ink space-y-8">
      <div className="max-w-[680px]">
        <h1 className="font-display type-semicondensed text-[clamp(32px,4vw,44px)] leading-[1.04] font-semibold">
          Recommended projects
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
          Open projects scored against your verified skill levels, case studies, availability and target budget. The
          score is a fixed rule-based estimate to help you choose where to apply, not a promise from the client.
        </p>
      </div>

      <section className="rounded-2xl bg-white border border-ink/10 px-6 py-5">
        <h2 className="text-[15px] font-semibold">How the score is weighted</h2>
        <dl className="mt-3 grid grid-cols-2 sm:grid-cols-5 gap-x-6 gap-y-3">
          {weights.map((w) => (
            <div key={w.label}>
              <dt className="text-[14px] text-ink-muted">{w.label}</dt>
              <dd className="text-[16px] font-semibold tabular-nums">{w.value}%</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="space-y-4">
        {scoredProjects.map(({ project, overallScore, breakdown, reasons }) => (
          <article
            key={project.id}
            className="rounded-2xl bg-white border border-ink/10 p-6 flex flex-col lg:flex-row lg:items-start justify-between gap-6"
          >
            <div className="flex-1 space-y-3">
              <p className="text-[14px] text-ink-muted">
                <span className="font-medium text-paddy">{project.category}</span> for {project.businessName}
              </p>

              <h2 className="font-display type-semicondensed text-[20px] leading-snug font-semibold">
                {project.title}
              </h2>
              <p className="text-[15px] leading-relaxed text-ink-soft max-w-3xl">{project.description}</p>

              <div className="rounded-xl bg-field px-4 py-3">
                <p className="text-[14px] font-medium">Why it fits your profile</p>
                <ul className="mt-2 space-y-1.5 text-[14.5px] text-ink-soft">
                  {reasons.map((r: string, rIdx: number) => (
                    <li key={rIdx} className="flex items-start gap-2">
                      <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-paddy" aria-hidden />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <dl className="flex flex-wrap gap-x-6 gap-y-1 pt-1 text-[14px] text-ink-muted">
                <div>
                  <dt className="inline">Skills </dt>
                  <dd className="inline font-medium text-ink tabular-nums">{breakdown.skillMatch}%</dd>
                </div>
                <div>
                  <dt className="inline">Portfolio </dt>
                  <dd className="inline font-medium text-ink tabular-nums">{breakdown.portfolioRelevance}%</dd>
                </div>
                <div>
                  <dt className="inline">Experience </dt>
                  <dd className="inline font-medium text-ink tabular-nums">{breakdown.experienceMatch}%</dd>
                </div>
                <div>
                  <dt className="inline">Availability </dt>
                  <dd className="inline font-medium text-ink tabular-nums">{breakdown.availabilityMatch}%</dd>
                </div>
              </dl>
            </div>

            <div className="shrink-0 flex flex-col justify-between items-start lg:items-end gap-4 border-t lg:border-t-0 lg:border-l border-ink/10 pt-4 lg:pt-0 lg:pl-6 min-w-[190px]">
              <div className="text-left lg:text-right">
                <p className="text-[14px] text-ink-muted">Match score</p>
                <p
                  className={`mt-1 font-display type-semicondensed text-[32px] leading-none font-semibold tabular-nums ${
                    overallScore >= 90 ? "text-paddy" : "text-ink"
                  }`}
                >
                  {overallScore}%
                </p>
                <p className="mt-3 text-[15px] font-semibold tabular-nums">{taka(project.budgetBDT)}</p>
                <p className="text-[13.5px] text-ink-muted">{project.duration}</p>
              </div>

              <Link
                href="/earner/find-projects"
                className="w-full inline-flex h-10 items-center justify-center rounded-full bg-paddy px-4 text-[14px] font-semibold text-white hover:bg-paddy-deep transition-colors"
              >
                View and apply
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
