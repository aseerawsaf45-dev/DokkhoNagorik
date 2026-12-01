"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { logActivity } from "@/lib/engagement";
import { PracticeProject } from "@/types";
import { CheckCircle2, Clock } from "lucide-react";
import confetti from "canvas-confetti";

export default function PracticeProjectsPage() {
  const router = useRouter();
  const { currentUser, refreshData } = useApp();
  const [projects, setProjects] = useState<PracticeProject[]>([]);
  const [activeModalProject, setActiveModalProject] = useState<PracticeProject | null>(null);
  const [notes, setNotes] = useState("");
  const [submissionUrl, setSubmissionUrl] = useState("");

  useEffect(() => {
    setProjects(mockStore.getPracticeProjects());
  }, []);

  const handleStartProject = (p: PracticeProject) => {
    mockStore.updatePracticeProjectStatus(p.id, "in_progress");
    if (currentUser) logActivity(currentUser.id);
    setProjects(mockStore.getPracticeProjects());
    refreshData();
  };

  const handleOpenSubmit = (p: PracticeProject) => {
    setActiveModalProject(p);
    setNotes(p.submissionNotes || "");
    setSubmissionUrl(p.submissionUrl || "");
  };

  const handleSubmitDeliverable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeModalProject) return;

    mockStore.updatePracticeProjectStatus(
      activeModalProject.id,
      "completed",
      notes,
      submissionUrl
    );
    if (currentUser) logActivity(currentUser.id);
    setProjects(mockStore.getPracticeProjects());
    setActiveModalProject(null);
    refreshData();
    confetti({ particleCount: 70, spread: 60, colors: ["#1c6b48", "#f2c14e", "#c9365b"] });
  };

  const handleImportToPortfolio = (p: PracticeProject) => {
    if (!currentUser) return;
    mockStore.addPortfolioProject({
      userId: currentUser.id,
      title: p.title,
      description: p.description,
      problemStatement: `A client-style brief in ${p.domain}, delivered against stated acceptance criteria.`,
      approach: p.deliverables.join("; "),
      skillsUsed: p.requiredSkills,
      toolsUsed: ["Figma", "Design Tokens", "Auto Layout"],
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80",
      projectUrl: p.submissionUrl || "https://figma.com/sample-file",
      completionDate: new Date().toISOString().split("T")[0],
      keyOutcomes: "Checked against WCAG AA contrast and the brief's acceptance criteria",
      isPublished: true
    });
    // mark project
    mockStore.updatePracticeProjectStatus(p.id, "completed", p.submissionNotes, p.submissionUrl);
    logActivity(currentUser.id);
    setProjects(mockStore.getPracticeProjects());
    refreshData();
    confetti({ particleCount: 80, spread: 70, colors: ["#1c6b48", "#f2c14e", "#c9365b"] });
    router.push("/learner/portfolio");
  };

  const fieldCls =
    "w-full rounded-[10px] border border-ink/15 bg-white px-3 py-2 text-[14.5px] text-ink placeholder:text-ink-muted focus:border-paddy focus:outline-none";
  const labelCls = "mb-1.5 block text-[14px] font-medium text-ink";

  return (
    <div className="text-ink">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[14px] font-medium text-paddy">Client-style briefs</p>
          <h1 className="mt-1 font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] leading-[1.05] font-semibold">
            Practice projects
          </h1>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink-soft">
            Briefs with clear deliverables, written the way a real client would write them. Finished projects can go
            straight into your portfolio.
          </p>
        </div>

        <Link
          href="/learner/portfolio"
          className="inline-flex h-10 shrink-0 items-center rounded-[10px] px-4 text-[14px] font-medium text-ink ring-1 ring-inset ring-ink/20 transition-colors hover:ring-ink/40"
        >
          View portfolio
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((proj) => {
          const isDone = proj.status === "completed";
          const isInProgress = proj.status === "in_progress";

          return (
            <article
              key={proj.id}
              className={`flex flex-col justify-between rounded-2xl border bg-white p-6 transition-colors ${
                isInProgress ? "border-haldi" : "border-ink/10 hover:border-ink/20"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13.5px] text-ink-muted">
                    {proj.domain}, {String(proj.difficulty).toLowerCase()}
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[12.5px] font-medium ${
                      isDone
                        ? "bg-paddy-wash text-paddy-deep"
                        : isInProgress
                        ? "bg-[#fbecc4] text-[#8a6410]"
                        : "bg-field text-ink-soft"
                    }`}
                  >
                    {isDone ? "Completed" : isInProgress ? "In progress" : "Not started"}
                  </span>
                </div>

                <h2 className="mt-2 font-display type-semicondensed text-[20px] font-semibold leading-tight">
                  {proj.title}
                </h2>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">{proj.description}</p>

                <div className="mt-4 border-t border-ink/10 pt-4">
                  <p className="text-[13.5px] font-medium text-ink-muted">Deliverables</p>
                  <ul className="mt-2 flex flex-col gap-1.5">
                    {proj.deliverables.map((d, i) => (
                      <li key={i} className="flex items-start gap-2 text-[14px] text-ink-soft">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" strokeWidth={1.5} aria-hidden />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {proj.requiredSkills.map((s) => (
                    <span key={s} className="rounded-full bg-field px-2.5 py-0.5 text-[13px] text-ink-soft">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4">
                <span className="inline-flex items-center gap-1.5 text-[14px] text-ink-muted">
                  <Clock className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                  {proj.estimatedTime}
                </span>

                <div className="flex items-center gap-2">
                  {!isInProgress && !isDone && (
                    <button
                      type="button"
                      onClick={() => handleStartProject(proj)}
                      className="inline-flex h-9 items-center rounded-[10px] bg-paddy px-3.5 text-[14px] font-medium text-white transition-colors hover:bg-paddy-deep"
                    >
                      Start project
                    </button>
                  )}

                  {isInProgress && (
                    <button
                      type="button"
                      onClick={() => handleOpenSubmit(proj)}
                      className="inline-flex h-9 items-center rounded-[10px] bg-paddy px-3.5 text-[14px] font-medium text-white transition-colors hover:bg-paddy-deep"
                    >
                      Submit work
                    </button>
                  )}

                  {isDone && (
                    <button
                      type="button"
                      onClick={() => handleImportToPortfolio(proj)}
                      className="inline-flex h-9 items-center rounded-[10px] px-3.5 text-[14px] font-medium text-ink ring-1 ring-inset ring-ink/20 transition-colors hover:ring-ink/40"
                    >
                      Add to portfolio
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="submit-title"
            className="w-full max-w-lg rounded-2xl border border-ink/10 bg-white p-6"
          >
            <p className="text-[14px] text-ink-muted">Submit work</p>
            <h2 id="submit-title" className="mt-1 font-display type-semicondensed text-[22px] font-semibold leading-tight">
              {activeModalProject.title}
            </h2>
            <p className="mt-1 text-[14.5px] text-ink-soft">
              Add a link to your prototype or code and a short note on your approach.
            </p>

            <form onSubmit={handleSubmitDeliverable} className="mt-5 flex flex-col gap-4">
              <div>
                <label htmlFor="sub-url" className={labelCls}>
                  Link to your work (Figma, GitHub, Vercel or Drive)
                </label>
                <input
                  id="sub-url"
                  type="url"
                  required
                  placeholder="https://figma.com/file/..."
                  value={submissionUrl}
                  onChange={(e) => setSubmissionUrl(e.target.value)}
                  className={fieldCls}
                />
              </div>

              <div>
                <label htmlFor="sub-notes" className={labelCls}>
                  Notes on your approach
                </label>
                <textarea
                  id="sub-notes"
                  rows={4}
                  required
                  placeholder="Design decisions, contrast checks, how components are structured"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className={fieldCls}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveModalProject(null)}
                  className="inline-flex h-10 items-center rounded-[10px] px-4 text-[14px] font-medium text-ink-soft transition-colors hover:bg-field"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex h-10 items-center rounded-[10px] bg-paddy px-4 text-[14px] font-medium text-white transition-colors hover:bg-paddy-deep"
                >
                  Submit and mark complete
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
