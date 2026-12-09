"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { ChevronRight, Search } from "lucide-react";
import { MyShowcaseCard } from "@/components/showcase/MyShowcaseCard";

const taka = (n: number) => `৳${n.toLocaleString("en-IN")}`;
const sentence = (s: string) => {
  const t = s.replace(/_/g, " ").toLowerCase();
  return t.charAt(0).toUpperCase() + t.slice(1);
};

const milestoneTone: Record<string, string> = {
  approved: "text-paddy",
  submitted: "text-[#8a6410]",
  revision_requested: "text-shapla",
};

const applicationTone: Record<string, string> = {
  Accepted: "bg-paddy-wash text-paddy",
  Shortlisted: "bg-[#fbecc4] text-[#8a6410]",
  "Under Review": "bg-[#fbecc4] text-[#8a6410]",
  Rejected: "bg-shapla-wash text-shapla",
};

export default function EarnerOverviewPage() {
  const { currentUser } = useApp();
  const [profile, setProfile] = useState<any>(null);
  const [applications, setApplications] = useState<any[]>([]);
  const [activeProjects, setActiveProjects] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);

  useEffect(() => {
    if (!currentUser) return;
    setProfile(mockStore.getEarnerProfile(currentUser.id) || mockStore.getEarnerProfile("user-earner-1"));
    const allApps = mockStore.getApplications();
    setApplications(allApps.filter((a) => a.earnerId === currentUser.id || a.earnerId === "user-earner-1"));
    const allActive = mockStore.getActiveProjects();
    setActiveProjects(allActive.filter((p) => p.earnerId === currentUser.id || p.earnerId === "user-earner-1"));
    const allTxs = mockStore.getTransactions();
    setTransactions(allTxs.filter((t) => t.userId === currentUser.id || t.userId === "user-earner-1"));
  }, [currentUser]);

  if (!currentUser) return null;

  const cleared = transactions.filter((t) => t.type === "earning" && t.status === "completed");
  const pending = transactions.filter((t) => t.type === "earning" && t.status === "pending");
  const totalEarnedBDT = cleared.reduce((acc, t) => acc + t.amountBDT, 0);
  const pendingBDT = pending.reduce((acc, t) => acc + t.amountBDT, 0);
  const current = activeProjects[0];

  const stats = [
    {
      label: "Cleared earnings",
      value: taka(totalEarnedBDT),
      note: `From ${cleared.length} approved milestone${cleared.length === 1 ? "" : "s"}`,
    },
    {
      label: "Held in escrow",
      value: taka(pendingBDT),
      note: `Across ${pending.length} milestone${pending.length === 1 ? "" : "s"} awaiting approval`,
    },
    {
      label: "Active contracts",
      value: String(activeProjects.length),
      note: current ? current.projectTitle : "None in progress",
    },
    {
      label: "Client rating",
      value: profile?.rating ? `${profile.rating} / 5` : "No ratings yet",
      note: profile?.reviewsCount ? `Across ${profile.reviewsCount} reviews` : "Ratings appear after a client review",
    },
  ];

  return (
    <div className="text-ink space-y-8 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          {profile?.readinessScore ? (
            <p className="text-[14px] font-medium text-paddy">
              Verified earner, readiness {profile.readinessScore}%
            </p>
          ) : null}
          <h1 className="font-display type-semicondensed text-[clamp(32px,4vw,44px)] leading-[1.04] font-semibold mt-2">
            Overview
          </h1>
          <p className="mt-2 text-[16px] text-ink-soft">{profile?.title || currentUser.name}</p>
        </div>

        <Link
          href="/earner/find-projects"
          className="inline-flex h-11 items-center gap-2 self-start sm:self-auto rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep transition-colors"
        >
          <Search className="h-4 w-4" aria-hidden />
          Find projects
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl bg-white border border-ink/10 p-5">
            <p className="text-[14px] text-ink-muted">{s.label}</p>
            <p className="mt-2 font-display type-semicondensed text-[28px] leading-none font-semibold tabular-nums">
              {s.value}
            </p>
            <p className="mt-3 text-[13.5px] text-ink-soft line-clamp-2">{s.note}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <section className="rounded-2xl bg-white border border-ink/10 p-6">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-ink/10">
              <div>
                <h2 className="font-display type-semicondensed text-[20px] font-semibold">Milestones</h2>
                {current && <p className="mt-1 text-[14px] text-ink-muted">{current.businessName}</p>}
              </div>
              <Link
                href="/earner/active-projects"
                className="inline-flex items-center gap-1 text-[14px] font-semibold text-paddy hover:underline"
              >
                Open project
                <ChevronRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>

            {current ? (
              <ul className="divide-y divide-ink/10">
                {current.milestones.map((m: any) => (
                  <li key={m.id} className="py-3 flex items-center justify-between gap-4 text-[14.5px]">
                    <div>
                      <p className="font-medium">{m.title}</p>
                      <p className="text-[13.5px] text-ink-muted">Due {m.deadline}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold tabular-nums">{taka(m.amountBDT)}</p>
                      <p className={`text-[13.5px] ${milestoneTone[m.status] ?? "text-ink-muted"}`}>
                        {sentence(m.status)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="pt-4 text-[14.5px] text-ink-muted">No active contract yet</p>
            )}
          </section>

          <section className="rounded-2xl bg-white border border-ink/10 p-6">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-ink/10">
              <h2 className="font-display type-semicondensed text-[20px] font-semibold">Proposals</h2>
              <Link href="/earner/applications" className="text-[14px] font-semibold text-paddy hover:underline">
                All proposals ({applications.length})
              </Link>
            </div>

            <ul className="divide-y divide-ink/10">
              {applications.slice(0, 3).map((app) => (
                <li key={app.id} className="py-3 flex items-center justify-between gap-4 text-[14.5px]">
                  <div>
                    <p className="font-medium">{app.projectTitle}</p>
                    <p className="text-[13.5px] text-ink-muted">
                      {app.businessName}, <span className="tabular-nums">{taka(app.proposedBudgetBDT)}</span>
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[13px] font-medium ${
                      applicationTone[app.status] ?? "bg-field text-ink-soft"
                    }`}
                  >
                    {sentence(app.status)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-6 self-start">
        <MyShowcaseCard userId={currentUser.id} />
        <aside className="rounded-2xl bg-white border border-ink/10 p-6">
          <h2 className="font-display type-semicondensed text-[20px] font-semibold">Recommended projects</h2>
          <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">
            Open projects scored against your verified skills, case studies, availability and target budget
          </p>
          <Link
            href="/earner/recommended"
            className="mt-5 inline-flex h-10 items-center rounded-full px-4 text-[14px] font-semibold ring-1 ring-inset ring-ink/25 hover:ring-ink transition-shadow"
          >
            See recommendations
          </Link>
        </aside>
        </div>
      </div>
    </div>
  );
}
