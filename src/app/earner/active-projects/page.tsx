"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { ActiveProject, ProjectMilestone } from "@/types";
import { CheckCircle2, ExternalLink } from "lucide-react";
import confetti from "canvas-confetti";

const taka = (n: number) => `৳${n.toLocaleString("en-IN")}`;

const statusLabel: Record<string, string> = {
  pending: "Not submitted",
  submitted: "In client review",
  approved: "Approved",
  revision_requested: "Revision requested",
};

const statusChip: Record<string, string> = {
  pending: "bg-field text-ink-soft",
  submitted: "bg-[#fbecc4] text-[#8a6410]",
  approved: "bg-paddy-wash text-paddy",
  revision_requested: "bg-shapla-wash text-shapla",
};

const inputClass =
  "w-full rounded-[10px] border border-ink/15 bg-white px-3 py-2.5 text-[15px] text-ink focus:border-paddy focus:outline-none";

export default function ActiveProjectsPage() {
  const { currentUser, refreshData } = useApp();
  const [activeProjects, setActiveProjects] = useState<ActiveProject[]>([]);
  const [submitModalMs, setSubmitModalMs] = useState<{ activeProjId: string; ms: ProjectMilestone } | null>(null);
  const [deliverableUrl, setDeliverableUrl] = useState("");
  const [submissionNotes, setSubmissionNotes] = useState("");

  useEffect(() => {
    if (!currentUser) return;
    const all = mockStore.getActiveProjects();
    setActiveProjects(all.filter((p) => p.earnerId === currentUser.id || p.earnerId === "user-earner-1"));
  }, [currentUser]);

  if (!currentUser) return null;

  const handleSubmitMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!submitModalMs) return;

    mockStore.submitMilestone(
      submitModalMs.activeProjId,
      submitModalMs.ms.id,
      deliverableUrl,
      submissionNotes
    );
    setSubmitModalMs(null);
    setDeliverableUrl("");
    setSubmissionNotes("");
    refreshData();
    confetti({ particleCount: 70, spread: 60 });
    // refresh
    const all = mockStore.getActiveProjects();
    setActiveProjects(all.filter((p) => p.earnerId === currentUser.id || p.earnerId === "user-earner-1"));
  };

  return (
    <div className="text-ink space-y-8">
      <div className="max-w-[680px]">
        <h1 className="font-display type-semicondensed text-[clamp(32px,4vw,44px)] leading-[1.04] font-semibold">
          Active projects
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
          Submit each milestone for the client to review. When they approve it, the escrow for that milestone is
          released to your earnings (simulated in this demo).
        </p>
      </div>

      <div className="space-y-6">
        {activeProjects.map((proj) => (
          <section key={proj.id} className="rounded-[20px] bg-white border border-ink/10 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-ink/10">
              <div>
                <p className="text-[14px] font-medium text-paddy">{proj.businessName}</p>
                <h2 className="mt-1 font-display type-semicondensed text-[24px] leading-tight font-semibold">
                  {proj.projectTitle}
                </h2>
                <dl className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-[14px] text-ink-muted">
                  <div>
                    <dt className="inline">Role: </dt>
                    <dd className="inline text-ink-soft">{proj.role}</dd>
                  </div>
                  <div>
                    <dt className="inline">Deadline: </dt>
                    <dd className="inline text-ink-soft">{proj.deadline}</dd>
                  </div>
                </dl>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-[14px] text-ink-muted">Contract value in escrow</p>
                <p className="mt-1 font-display type-semicondensed text-[28px] leading-none font-semibold tabular-nums">
                  {taka(proj.totalBudgetBDT)}
                </p>
              </div>
            </div>

            {proj.clientFeedback && (
              <div className="rounded-xl bg-[#fbecc4] px-4 py-3 text-[14.5px] text-[#5c430b]">
                <span className="font-semibold">Client feedback: </span>
                {proj.clientFeedback}
              </div>
            )}

            <div>
              <h3 className="font-display type-semicondensed text-[18px] font-semibold">Milestones</h3>

              <ol className="mt-3 divide-y divide-ink/10 border-y border-ink/10">
                {proj.milestones.map((ms, idx) => (
                  <li
                    key={ms.id}
                    className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold tabular-nums ${
                          ms.status === "approved"
                            ? "bg-paddy text-white"
                            : ms.status === "submitted"
                            ? "bg-haldi text-ink"
                            : "bg-white text-ink-soft ring-1 ring-inset ring-ink/15"
                        }`}
                      >
                        {idx + 1}
                      </span>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-[15px] font-semibold">{ms.title}</h4>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[13px] font-medium ${
                              statusChip[ms.status] ?? "bg-field text-ink-soft"
                            }`}
                          >
                            {statusLabel[ms.status] ?? ms.status}
                          </span>
                        </div>
                        <p className="mt-1 text-[14.5px] leading-relaxed text-ink-soft">{ms.description}</p>

                        {ms.deliverableUrl && (
                          <a
                            href={ms.deliverableUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1 text-[14px] font-semibold text-paddy hover:underline"
                          >
                            View submitted work
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-5 shrink-0 pl-10 md:pl-0">
                      <div className="text-left md:text-right">
                        <p className="text-[15px] font-semibold tabular-nums">{taka(ms.amountBDT)}</p>
                        <p className="text-[13.5px] text-ink-muted">Due {ms.deadline}</p>
                      </div>

                      {ms.status === "pending" && (
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitModalMs({ activeProjId: proj.id, ms });
                            setDeliverableUrl("https://figma.com/file/sample-deliverable");
                            setSubmissionNotes("Completed all wireframes and responsive grid tests.");
                          }}
                          className="inline-flex h-10 items-center rounded-full bg-paddy px-4 text-[14px] font-semibold text-white hover:bg-paddy-deep transition-colors cursor-pointer"
                        >
                          Submit work
                        </button>
                      )}

                      {ms.status === "approved" && (
                        <span className="inline-flex items-center gap-1 text-[14px] font-semibold text-paddy">
                          <CheckCircle2 className="h-4 w-4" aria-hidden />
                          Paid
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ))}
      </div>

      {submitModalMs && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="submit-ms-title"
            className="w-full max-w-lg rounded-[20px] bg-white p-6 text-ink shadow-lg"
          >
            <h3 id="submit-ms-title" className="font-display type-semicondensed text-[22px] font-semibold">
              Submit {submitModalMs.ms.title}
            </h3>
            <p className="mt-1 text-[14.5px] text-ink-soft">
              Releases <span className="font-semibold tabular-nums">{taka(submitModalMs.ms.amountBDT)}</span> from
              escrow once the client approves
            </p>

            <form onSubmit={handleSubmitMilestone} className="mt-5 space-y-4">
              <div>
                <label htmlFor="ms-url" className="mb-1.5 block text-[14px] font-medium">
                  Link to the work (Figma, GitHub or live URL)
                </label>
                <input
                  id="ms-url"
                  type="url"
                  required
                  value={deliverableUrl}
                  onChange={(e) => setDeliverableUrl(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="ms-notes" className="mb-1.5 block text-[14px] font-medium">
                  Notes for the client
                </label>
                <textarea
                  id="ms-notes"
                  rows={3}
                  required
                  value={submissionNotes}
                  onChange={(e) => setSubmissionNotes(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSubmitModalMs(null)}
                  className="inline-flex h-10 items-center rounded-full px-4 text-[14px] font-semibold ring-1 ring-inset ring-ink/25 hover:ring-ink transition-shadow cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex h-10 items-center rounded-full bg-paddy px-5 text-[14px] font-semibold text-white hover:bg-paddy-deep transition-colors cursor-pointer"
                >
                  Submit milestone
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
