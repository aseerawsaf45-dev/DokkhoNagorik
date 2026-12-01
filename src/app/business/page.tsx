"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { ChevronRight, Plus } from "lucide-react";
import type { ActiveProject, MarketplaceProject, ProjectApplication, Transaction } from "@/types";

const taka = (n: number) => `৳${n.toLocaleString("en-IN")}`;

const milestoneStatus: Record<string, { label: string; className: string }> = {
  approved: { label: "Paid out", className: "text-paddy" },
  submitted: { label: "Waiting for your review", className: "rounded-md bg-[#fbecc4] px-2 py-0.5 text-[#8a6410]" },
  pending: { label: "Not submitted", className: "text-ink-muted" },
  revision_requested: { label: "Changes requested", className: "text-shapla" },
};

export default function BusinessOverviewPage() {
  const { currentUser } = useApp();
  const [projects, setProjects] = useState<MarketplaceProject[]>([]);
  const [applications, setApplications] = useState<ProjectApplication[]>([]);
  const [activeProjects, setActiveProjects] = useState<ActiveProject[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    if (!currentUser) return;
    const allProj = mockStore.getMarketplaceProjects();
    setProjects(allProj.filter((p) => p.businessId === currentUser.id || p.businessId === "user-business-1"));
    const allApps = mockStore.getApplications();
    setApplications(allApps.filter((a) => a.businessId === currentUser.id || a.businessId === "user-business-1"));
    const allAct = mockStore.getActiveProjects();
    setActiveProjects(allAct.filter((p) => p.businessId === currentUser.id || p.businessId === "user-business-1"));
    const allTxs = mockStore.getTransactions();
    setTransactions(allTxs.filter((t) => t.userId === currentUser.id || t.userId === "user-business-1"));
  }, [currentUser]);

  if (!currentUser) return null;

  const totalSpentBDT = transactions
    .filter((t) => t.type === "spending" && t.status === "completed")
    .reduce((acc, t) => acc + t.amountBDT, 0);

  const awaitingReview = applications.filter((a) =>
    ["Submitted", "Under Review", "Shortlisted"].includes(a.status)
  ).length;

  const approvedMilestones = activeProjects.reduce(
    (n, p) => n + p.milestones.filter((m) => m.status === "approved").length,
    0
  );
  const totalMilestones = activeProjects.reduce((n, p) => n + p.milestones.length, 0);

  const stats = [
    { label: "Briefs posted", value: String(projects.length), note: "Listed on the marketplace" },
    {
      label: "Applications to review",
      value: String(awaitingReview),
      note: `Of ${applications.length} received`,
    },
    {
      label: "Active contracts",
      value: String(activeProjects.length),
      note: `${approvedMilestones} of ${totalMilestones} milestones approved`,
    },
    { label: "Released from escrow", value: taka(totalSpentBDT), note: "Paid to earners so far" },
  ];

  return (
    <div className="text-ink space-y-8 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="max-w-[680px]">
          <p className="text-[14px] text-paddy font-medium">{currentUser.name}</p>
          <h1 className="font-display type-semicondensed text-[clamp(30px,3.6vw,44px)] leading-[1.04] font-semibold mt-2">
            Overview
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
            Your briefs, the people applying to them, and the milestone payments waiting on you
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

      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl bg-ink/10 border border-ink/10">
        {stats.map((s) => (
          <div key={s.label} className="bg-white p-5">
            <dt className="text-[14px] text-ink-muted">{s.label}</dt>
            <dd className="mt-1 font-display type-semicondensed text-[30px] leading-none font-semibold tabular-nums">
              {s.value}
            </dd>
            <dd className="mt-2 text-[13.5px] text-ink-muted">{s.note}</dd>
          </div>
        ))}
      </dl>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <section className="rounded-2xl bg-white border border-ink/10 p-6">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-ink/10">
              <div>
                <h2 className="font-display type-semicondensed text-[22px] font-semibold">Recent applications</h2>
                <p className="text-[14px] text-ink-muted mt-1">Read their case studies before you hire</p>
              </div>
              <Link
                href="/business/applications"
                className="inline-flex items-center gap-1 text-[14px] font-semibold text-paddy hover:text-paddy-deep transition-colors shrink-0"
              >
                All {applications.length}
                <ChevronRight className="w-4 h-4" aria-hidden />
              </Link>
            </div>

            {applications.length === 0 ? (
              <p className="pt-4 text-[14px] text-ink-muted">No applications yet</p>
            ) : (
              <ul className="divide-y divide-ink/10">
                {applications.slice(0, 3).map((app) => (
                  <li
                    key={app.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-[15px]">
                        <span className="font-semibold">{app.earnerName}</span>
                        <span className="text-ink-muted">, {app.earnerTitle}</span>
                      </p>
                      <p className="text-[14px] text-ink-soft mt-0.5">For {app.projectTitle}</p>
                      <p className="text-[14px] text-ink-muted mt-1 line-clamp-1">{app.coverMessage}</p>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="text-[15px] font-semibold tabular-nums">{taka(app.proposedBudgetBDT)}</span>
                      <Link
                        href="/business/applications"
                        className="inline-flex h-10 items-center rounded-full px-4 text-[14px] font-semibold ring-1 ring-inset ring-ink/25 hover:ring-ink transition-shadow"
                      >
                        Review
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="rounded-2xl bg-white border border-ink/10 p-6">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-ink/10">
              <div>
                <h2 className="font-display type-semicondensed text-[22px] font-semibold">Milestones</h2>
                {activeProjects.length > 0 && (
                  <p className="text-[14px] text-ink-muted mt-1">
                    {activeProjects[0].projectTitle}, with {activeProjects[0].earnerName}
                  </p>
                )}
              </div>
              <Link
                href="/business/projects"
                className="inline-flex items-center gap-1 text-[14px] font-semibold text-paddy hover:text-paddy-deep transition-colors shrink-0"
              >
                Manage projects
                <ChevronRight className="w-4 h-4" aria-hidden />
              </Link>
            </div>

            {activeProjects.length > 0 ? (
              <ul className="divide-y divide-ink/10">
                {activeProjects[0].milestones.map((m) => {
                  const s = milestoneStatus[m.status] ?? milestoneStatus.pending;
                  return (
                    <li key={m.id} className="py-3.5 flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-[15px] font-medium">{m.title}</p>
                        <p className="text-[13.5px] text-ink-muted">Due {m.deadline}</p>
                      </div>
                      <div className="flex items-center gap-4 shrink-0 text-[14px]">
                        <span className={`font-medium ${s.className}`}>{s.label}</span>
                        <span className="font-semibold tabular-nums w-24 text-right">{taka(m.amountBDT)}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="pt-4 text-[14px] text-ink-muted">No active contracts yet</p>
            )}
          </section>
        </div>

        <aside className="self-start rounded-2xl bg-white border border-ink/10 p-6">
          <h2 className="font-display type-semicondensed text-[22px] font-semibold">Find an earner</h2>
          <p className="text-[14px] text-ink-soft mt-2 leading-relaxed">
            Search skill-checked designers and developers and read their published case studies
          </p>
          <Link
            href="/business/browse-earners"
            className="mt-5 inline-flex h-11 items-center rounded-full px-5 text-[14.5px] font-semibold ring-1 ring-inset ring-ink/25 hover:ring-ink transition-shadow"
          >
            Browse earners
          </Link>
        </aside>
      </div>
    </div>
  );
}
