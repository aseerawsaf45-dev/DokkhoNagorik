"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { ProjectApplication } from "@/types";
import { formatDate } from "@/lib/utils";

const taka = (n: number) => `৳${n.toLocaleString("en-IN")}`;
const sentence = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

const statusChip: Record<string, string> = {
  Accepted: "bg-paddy-wash text-paddy",
  Shortlisted: "bg-[#fbecc4] text-[#8a6410]",
  "Under Review": "bg-[#fbecc4] text-[#8a6410]",
  Rejected: "bg-shapla-wash text-shapla",
};

export default function MyApplicationsPage() {
  const { currentUser } = useApp();
  const [applications, setApplications] = useState<ProjectApplication[]>([]);

  useEffect(() => {
    if (!currentUser) return;
    const all = mockStore.getApplications();
    setApplications(all.filter((a) => a.earnerId === currentUser.id || a.earnerId === "user-earner-1"));
  }, [currentUser]);

  if (!currentUser) return null;

  return (
    <div className="text-ink space-y-8">
      <div className="max-w-[680px]">
        <h1 className="font-display type-semicondensed text-[clamp(32px,4vw,44px)] leading-[1.04] font-semibold">
          Applications
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
          Proposals you have sent to businesses and where each one stands
        </p>
      </div>

      <div className="space-y-4">
        {applications.length === 0 ? (
          <div className="rounded-2xl bg-white border border-ink/10 p-10 text-center">
            <h2 className="font-display type-semicondensed text-[20px] font-semibold">No applications yet</h2>
            <p className="mt-2 text-[15px] text-ink-soft">
              Browse open projects and send your first proposal
            </p>
            <Link
              href="/earner/find-projects"
              className="mt-5 inline-flex h-10 items-center rounded-full bg-paddy px-5 text-[14px] font-semibold text-white hover:bg-paddy-deep transition-colors"
            >
              Find projects
            </Link>
          </div>
        ) : (
          applications.map((app) => (
            <article
              key={app.id}
              className="rounded-2xl bg-white border border-ink/10 p-6 flex flex-col md:flex-row md:items-start justify-between gap-6"
            >
              <div className="flex-1 space-y-3">
                <p className="text-[14px] text-ink-muted">
                  <span className="font-medium text-ink-soft">{app.businessName}</span>, applied{" "}
                  {formatDate(app.appliedDate)}
                </p>

                <h2 className="font-display type-semicondensed text-[20px] leading-snug font-semibold">
                  {app.projectTitle}
                </h2>
                <blockquote className="rounded-xl bg-field px-4 py-3 text-[14.5px] leading-relaxed text-ink-soft">
                  {app.coverMessage}
                </blockquote>

                <dl className="flex flex-wrap gap-x-6 gap-y-1 text-[14px] text-ink-muted">
                  <div>
                    <dt className="inline">Proposed price: </dt>
                    <dd className="inline font-semibold text-ink tabular-nums">{taka(app.proposedBudgetBDT)}</dd>
                  </div>
                  <div>
                    <dt className="inline">Delivery: </dt>
                    <dd className="inline font-semibold text-ink">{app.estimatedCompletionTime}</dd>
                  </div>
                </dl>
              </div>

              <div className="shrink-0 flex flex-col items-start md:items-end gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-[13.5px] font-medium ${
                    statusChip[app.status] ?? "bg-field text-ink-soft"
                  }`}
                >
                  {sentence(app.status)}
                </span>

                {app.status === "Accepted" && (
                  <Link
                    href="/earner/active-projects"
                    className="inline-flex h-10 items-center rounded-full bg-paddy px-4 text-[14px] font-semibold text-white hover:bg-paddy-deep transition-colors"
                  >
                    Open contract
                  </Link>
                )}
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
