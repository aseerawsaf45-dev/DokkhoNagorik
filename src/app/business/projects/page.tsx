"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { MarketplaceProject, ActiveProject, ProjectMilestone } from "@/types";
import { Plus, CheckCircle2, ExternalLink } from "lucide-react";
import confetti from "canvas-confetti";

const taka = (n: number) => `৳${n.toLocaleString("en-IN")}`;

const milestoneStatus: Record<ProjectMilestone["status"], { label: string; className: string }> = {
  approved: { label: "Approved", className: "text-paddy" },
  submitted: { label: "Ready for review", className: "rounded-md bg-[#fbecc4] px-2 py-0.5 text-[#8a6410]" },
  pending: { label: "Not submitted", className: "text-ink-muted" },
  revision_requested: { label: "Changes requested", className: "text-shapla" },
};

export default function ManageProjectsPage() {
  const { currentUser, refreshData } = useApp();
  const [projects, setProjects] = useState<MarketplaceProject[]>([]);
  const [activeProjects, setActiveProjects] = useState<ActiveProject[]>([]);

  useEffect(() => {
    if (!currentUser) return;
    const allProj = mockStore.getMarketplaceProjects();
    setProjects(allProj.filter((p) => p.businessId === currentUser.id || p.businessId === "user-business-1"));
    const allAct = mockStore.getActiveProjects();
    setActiveProjects(allAct.filter((p) => p.businessId === currentUser.id || p.businessId === "user-business-1"));
  }, [currentUser]);

  if (!currentUser) return null;

  const handleApproveMilestone = (activeProjId: string, milestoneId: string) => {
    mockStore.approveMilestone(activeProjId, milestoneId);
    refreshData();
    confetti({ particleCount: 70, spread: 60 });
    const allAct = mockStore.getActiveProjects();
    setActiveProjects(allAct.filter((p) => p.businessId === currentUser.id || p.businessId === "user-business-1"));
  };

  return (
    <div className="text-ink space-y-10 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="max-w-[680px]">
          <h1 className="font-display type-semicondensed text-[clamp(30px,3.6vw,44px)] leading-[1.04] font-semibold">
            Projects
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
            Check the work your earners submit and approve each milestone to release its payment
          </p>
        </div>

        <Link
          href="/business/post-project"
          className="inline-flex h-11 shrink-0 items-center gap-2 self-start sm:self-auto rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep transition-colors"
        >
          <Plus className="h-4 w-4" aria-hidden />
          Post a brief
        </Link>
      </div>

      <section className="space-y-4">
        <h2 className="font-display type-semicondensed text-[24px] font-semibold">In progress</h2>

        {activeProjects.length === 0 && (
          <p className="text-[15px] text-ink-muted">Nobody is working on a brief of yours yet</p>
        )}

        {activeProjects.map((proj) => (
          <article key={proj.id} className="rounded-2xl bg-white border border-ink/10 p-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-ink/10">
              <div>
                <h3 className="font-display type-semicondensed text-[22px] font-semibold leading-tight">
                  {proj.projectTitle}
                </h3>
                <p className="text-[14px] text-ink-muted mt-1">
                  {proj.earnerName}, {proj.role}
                </p>
              </div>
              <div className="sm:text-right">
                <p className="text-[14px] text-ink-muted">Total escrow</p>
                <p className="font-display type-semicondensed text-[24px] font-semibold leading-tight tabular-nums">
                  {taka(proj.totalBudgetBDT)}
                </p>
              </div>
            </div>

            <ol className="divide-y divide-ink/10">
              {proj.milestones.map((m, idx) => {
                const s = milestoneStatus[m.status] ?? milestoneStatus.pending;
                return (
                  <li
                    key={m.id}
                    className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="min-w-0 space-y-1">
                      <p className="text-[15px]">
                        <span className="text-ink-muted tabular-nums">{idx + 1}. </span>
                        <span className="font-semibold">{m.title}</span>
                      </p>
                      <p className="text-[14px] text-ink-soft">{m.description}</p>

                      {m.deliverableUrl && (
                        <a
                          href={m.deliverableUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 pt-1 text-[14px] font-semibold text-paddy hover:text-paddy-deep transition-colors"
                        >
                          Open submitted work
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden />
                        </a>
                      )}
                      {m.submissionNotes && (
                        <p className="text-[14px] text-ink-soft">
                          <span className="text-ink-muted">Earner&rsquo;s note: </span>
                          {m.submissionNotes}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
                      <span className="text-[15px] font-semibold tabular-nums">{taka(m.amountBDT)}</span>

                      {m.status === "submitted" ? (
                        <button
                          type="button"
                          onClick={() => handleApproveMilestone(proj.id, m.id)}
                          className="inline-flex h-11 items-center gap-2 rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep transition-colors cursor-pointer"
                        >
                          <CheckCircle2 className="w-4 h-4" aria-hidden />
                          Approve and release {taka(m.amountBDT)}
                        </button>
                      ) : (
                        <span className={`text-[14px] font-medium ${s.className}`}>
                          {m.status === "approved" ? "Released" : s.label}
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </article>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="font-display type-semicondensed text-[24px] font-semibold">Your briefs</h2>

        {projects.length === 0 ? (
          <p className="text-[15px] text-ink-muted">You haven&rsquo;t posted a brief yet</p>
        ) : (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((p) => (
              <li key={p.id} className="rounded-2xl bg-white border border-ink/10 p-5 flex flex-col gap-3">
                <p className="text-[14px] text-ink-muted">
                  {p.category}, posted {p.postedDate}
                </p>
                <h3 className="font-display type-semicondensed text-[20px] font-semibold leading-tight">{p.title}</h3>
                <p className="text-[14.5px] text-ink-soft line-clamp-2">{p.description}</p>
                <div className="mt-auto pt-3 border-t border-ink/10 flex items-center justify-between gap-4 text-[14px]">
                  <span className="font-semibold tabular-nums">{taka(p.budgetBDT)}</span>
                  <Link
                    href="/business/applications"
                    className="font-semibold text-paddy hover:text-paddy-deep transition-colors"
                  >
                    {p.applicantCount} {p.applicantCount === 1 ? "application" : "applications"}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
