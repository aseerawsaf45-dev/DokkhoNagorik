"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { Check, ChevronRight } from "lucide-react";

const card = "rounded-2xl bg-white border border-ink/10";

function Stat({ label, value, note }: { label: string; value: React.ReactNode; note: React.ReactNode }) {
  return (
    <div className={`${card} p-5`}>
      <p className="text-[14px] text-ink-muted">{label}</p>
      <p className="mt-2 font-display type-semicondensed text-[30px] leading-none font-semibold text-ink tabular-nums">
        {value}
      </p>
      <p className="mt-2 text-[13.5px] text-ink-soft">{note}</p>
    </div>
  );
}

export default function LearnerOverviewPage() {
  const { currentUser, refreshData } = useApp();
  const [roadmap, setRoadmap] = useState<any>(null);
  const [portfolioCount, setPortfolioCount] = useState(0);
  const [resources, setResources] = useState<any[]>([]);
  const [practiceProjects, setPracticeProjects] = useState<any[]>([]);

  useEffect(() => {
    if (!currentUser) return;
    const rm = mockStore.getRoadmap(currentUser.id);
    setRoadmap(rm);
    const ports = mockStore.getPortfolioProjects(currentUser.id);
    setPortfolioCount(ports.length);
    setResources(mockStore.getResources());
    setPracticeProjects(mockStore.getPracticeProjects());
  }, [currentUser]);

  if (!currentUser) return null;

  const totalTasks =
    roadmap?.phases.reduce((acc: number, p: any) => acc + p.tasks.length, 0) || 1;
  const completedTasks =
    roadmap?.phases.reduce(
      (acc: number, p: any) => acc + p.tasks.filter((t: any) => t.completed).length,
      0
    ) || 0;
  const progressPercent = Math.round((completedTasks / totalTasks) * 100);

  const completedPractice = practiceProjects.filter((p) => p.status === "completed").length;

  return (
    <div className="max-w-5xl text-ink">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[14px] font-medium text-paddy">{roadmap?.domain ?? "UI/UX and product design"}</p>
          <h1 className="mt-1 font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] leading-[1.05] font-semibold">
            Overview
          </h1>
          <p className="mt-2 text-[15px] text-ink-soft">
            Your roadmap, practice work and case studies in one place
          </p>
        </div>
        <Link
          href="/learner/become-earner"
          className="inline-flex h-10 items-center rounded-[10px] bg-paddy px-4 text-[14px] font-medium text-white transition-colors hover:bg-paddy-deep"
        >
          Check readiness
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat
          label="Roadmap progress"
          value={`${progressPercent}%`}
          note={`${completedTasks} of ${totalTasks} topics done`}
        />
        <Stat label="Study this week" value="11.5 h" note="Target 15 h a week" />
        <Stat label="Practice projects done" value={completedPractice} note="1 more in progress" />
        <Stat label="Case studies published" value={portfolioCount} note="In your portfolio" />
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <section className={`${card} p-6`}>
            <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-4">
              <div>
                <h2 className="font-display type-semicondensed text-[20px] font-semibold leading-tight">
                  {roadmap?.title}
                </h2>
                <p className="mt-1 text-[14px] text-ink-muted">{roadmap?.description}</p>
              </div>
              <Link
                href="/learner/roadmap"
                className="inline-flex shrink-0 items-center gap-1 text-[14px] font-medium text-paddy hover:underline"
              >
                Full roadmap
                <ChevronRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
              </Link>
            </div>

            {roadmap?.phases.map((phase: any) => {
              if (phase.status !== "in_progress") return null;
              const done = phase.tasks.filter((t: any) => t.completed).length;
              return (
                <div key={phase.id} className="mt-4">
                  <div className="flex items-center justify-between text-[14px]">
                    <span className="font-medium text-ink">{phase.title}</span>
                    <span className="text-ink-muted tabular-nums">
                      {done} of {phase.tasks.length} done
                    </span>
                  </div>

                  <ul className="mt-3 flex flex-col divide-y divide-ink/10 rounded-[12px] border border-ink/10">
                    {phase.tasks.map((task: any) => (
                      <li key={task.id} className="flex items-center justify-between gap-3 px-3 py-2.5">
                        <div className="flex items-center gap-3 min-w-0">
                          <button
                            type="button"
                            aria-label={task.completed ? `Mark ${task.title} not done` : `Mark ${task.title} done`}
                            aria-pressed={task.completed}
                            onClick={() => {
                              mockStore.updateRoadmapTask(
                                currentUser.id,
                                phase.id,
                                task.id,
                                !task.completed
                              );
                              refreshData();
                            }}
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition-colors ${
                              task.completed
                                ? "bg-paddy text-white"
                                : "border border-ink/25 hover:border-ink/50"
                            }`}
                          >
                            {task.completed && <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />}
                          </button>
                          <span
                            className={`text-[14px] truncate ${
                              task.completed ? "line-through text-ink-muted" : "text-ink"
                            }`}
                          >
                            {task.title}
                          </span>
                        </div>
                        <span className="text-[13px] text-ink-muted tabular-nums shrink-0">{task.duration}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </section>

          <section className={`${card} p-6`}>
            <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-4">
              <div>
                <h2 className="font-display type-semicondensed text-[20px] font-semibold leading-tight">
                  Practice project in progress
                </h2>
                <p className="mt-1 text-[14px] text-ink-muted">Built against a real client brief</p>
              </div>
              <Link
                href="/learner/practice"
                className="inline-flex shrink-0 items-center gap-1 text-[14px] font-medium text-paddy hover:underline"
              >
                All projects
                <ChevronRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
              </Link>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="inline-flex rounded-full bg-[#fbecc4] px-2.5 py-0.5 text-[12.5px] font-medium text-[#8a6410]">
                  In progress
                </span>
                <h3 className="mt-2 text-[15px] font-medium text-ink">Local artisan checkout flow</h3>
                <p className="mt-1 max-w-lg text-[14px] leading-relaxed text-ink-soft">
                  A 3-step mobile checkout for a Bangladeshi handicrafts shop, with bKash and Nagad payment options.
                </p>
              </div>
              <Link
                href="/learner/practice"
                className="inline-flex h-10 shrink-0 items-center justify-center rounded-[10px] px-4 text-[14px] font-medium text-ink ring-1 ring-inset ring-ink/20 transition-colors hover:ring-ink/40"
              >
                Continue project
              </Link>
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-6">
          <section className={`${card} p-5`}>
            <h2 className="font-display type-semicondensed text-[18px] font-semibold leading-tight">
              Next step: apply as an earner
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">
              You have {portfolioCount} published {portfolioCount === 1 ? "case study" : "case studies"}. An earner
              profile lets you apply for escrow-funded projects from businesses.
            </p>
            <Link
              href="/learner/become-earner"
              className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-[10px] bg-paddy text-[14px] font-medium text-white transition-colors hover:bg-paddy-deep"
            >
              Check readiness
            </Link>
          </section>

          <section className={`${card} p-5`}>
            <div className="flex items-center justify-between border-b border-ink/10 pb-3">
              <h2 className="text-[15px] font-medium text-ink">Guides</h2>
              <Link href="/learner/resources" className="text-[14px] text-paddy hover:underline">
                View all
              </Link>
            </div>

            <ul className="mt-3 flex flex-col gap-3">
              {resources.slice(0, 4).map((r) => (
                <li key={r.id}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="group block">
                    <span className="block text-[14px] text-ink line-clamp-1 group-hover:text-paddy">{r.title}</span>
                    <span className="text-[13px] text-ink-muted">
                      {r.category}, {r.estimatedTime}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
