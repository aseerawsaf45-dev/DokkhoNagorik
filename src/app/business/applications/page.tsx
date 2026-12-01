"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { ProjectApplication } from "@/types";
import { formatDate } from "@/lib/utils";
import { ExternalLink } from "lucide-react";
import confetti from "canvas-confetti";

const taka = (n: number) => `৳${n.toLocaleString("en-IN")}`;

const statusStyle: Record<ProjectApplication["status"], { label: string; className: string }> = {
  Submitted: { label: "New", className: "text-ink-muted" },
  "Under Review": { label: "Under review", className: "text-ink-muted" },
  Shortlisted: { label: "Shortlisted", className: "rounded-md bg-[#fbecc4] px-2 py-0.5 text-[#8a6410]" },
  Accepted: { label: "Hired", className: "text-paddy" },
  Rejected: { label: "Declined", className: "text-shapla" },
  Withdrawn: { label: "Withdrawn", className: "text-ink-muted" },
};

export default function BusinessApplicationsPage() {
  const { currentUser, refreshData } = useApp();
  const [applications, setApplications] = useState<ProjectApplication[]>([]);
  const [selectedApp, setSelectedApp] = useState<ProjectApplication | null>(null);

  useEffect(() => {
    if (!currentUser) return;
    const all = mockStore.getApplications();
    setApplications(all.filter((a) => a.businessId === currentUser.id || a.businessId === "user-business-1"));
  }, [currentUser]);

  if (!currentUser) return null;

  const handleUpdateStatus = (appId: string, status: ProjectApplication["status"]) => {
    mockStore.updateApplicationStatus(appId, status);
    refreshData();
    if (status === "Accepted") {
      confetti({ particleCount: 80, spread: 70 });
    }
    const all = mockStore.getApplications();
    setApplications(all.filter((a) => a.businessId === currentUser.id || a.businessId === "user-business-1"));
    setSelectedApp(null);
  };

  return (
    <div className="text-ink space-y-8 pb-10">
      <div className="max-w-[680px]">
        <h1 className="font-display type-semicondensed text-[clamp(30px,3.6vw,44px)] leading-[1.04] font-semibold">
          Applications
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
          Each applicant links a case study from their portfolio. Hiring someone sets up the milestones for
          that brief, ready for you to fund
        </p>
      </div>

      {applications.length === 0 ? (
        <div className="rounded-2xl bg-white border border-ink/10 p-10">
          <h2 className="font-display type-semicondensed text-[22px] font-semibold">No applications yet</h2>
          <p className="mt-2 text-[15px] text-ink-soft">Applications to your briefs will show up here</p>
        </div>
      ) : (
        <ul className="space-y-4">
          {applications.map((app) => {
            const open = app.status === "Submitted" || app.status === "Under Review" || app.status === "Shortlisted";
            const s = statusStyle[app.status];
            return (
              <li
                key={app.id}
                className="rounded-2xl bg-white border border-ink/10 p-6 flex flex-col md:flex-row md:items-start justify-between gap-6"
              >
                <div className="flex-1 min-w-0 space-y-3">
                  <div>
                    <h2 className="font-display type-semicondensed text-[22px] font-semibold leading-tight">
                      {app.earnerName}
                    </h2>
                    <p className="text-[14px] text-ink-muted mt-1">
                      {app.earnerTitle}. Applied {formatDate(app.appliedDate)}
                    </p>
                  </div>

                  <p className="text-[14.5px] text-ink-soft">
                    For <span className="font-medium text-ink">{app.projectTitle}</span>
                  </p>

                  <blockquote className="rounded-xl bg-field px-4 py-3 text-[15px] leading-relaxed text-ink-soft">
                    {app.coverMessage}
                  </blockquote>

                  {app.portfolioProjectId && (
                    <Link
                      href="/learner/portfolio"
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-paddy hover:text-paddy-deep transition-colors"
                    >
                      Read the linked case study
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden />
                    </Link>
                  )}
                </div>

                <div className="shrink-0 flex flex-col items-start md:items-end gap-4 md:min-w-[200px]">
                  <div className="md:text-right">
                    <p className="text-[14px] text-ink-muted">Proposed price</p>
                    <p className="font-display type-semicondensed text-[26px] font-semibold leading-tight tabular-nums">
                      {taka(app.proposedBudgetBDT)}
                    </p>
                    <p className="text-[14px] text-ink-muted">Estimated {app.estimatedCompletionTime}</p>
                  </div>

                  {open ? (
                    <div className="flex flex-col gap-2 w-full">
                      {app.status === "Shortlisted" && (
                        <p className="text-[14px] md:text-right">
                          <span className={`font-medium ${s.className}`}>{s.label}</span>
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={() => handleUpdateStatus(app.id, "Accepted")}
                        className="inline-flex h-11 w-full items-center justify-center rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep transition-colors cursor-pointer"
                      >
                        Hire {app.earnerName.split(" ")[0]}
                      </button>
                      {app.status !== "Shortlisted" && (
                        <button
                          type="button"
                          onClick={() => handleUpdateStatus(app.id, "Shortlisted")}
                          className="inline-flex h-11 w-full items-center justify-center rounded-full px-5 text-[14.5px] font-semibold ring-1 ring-inset ring-ink/25 hover:ring-ink transition-shadow cursor-pointer"
                        >
                          Shortlist
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleUpdateStatus(app.id, "Rejected")}
                        className="inline-flex h-10 w-full items-center justify-center rounded-full px-5 text-[14px] text-ink-muted hover:text-shapla transition-colors cursor-pointer"
                      >
                        Decline
                      </button>
                    </div>
                  ) : (
                    <p className="text-[14.5px]">
                      <span className={`font-medium ${s.className}`}>{s.label}</span>
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
