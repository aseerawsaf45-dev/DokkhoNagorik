"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { EarnerProfile } from "@/types";
import { CheckCircle2, AlertCircle } from "lucide-react";
import confetti from "canvas-confetti";

export default function BecomeAnEarnerPage() {
  const router = useRouter();
  const { currentUser, refreshData } = useApp();

  const [portfolioCount, setPortfolioCount] = useState(0);
  const [readinessScore, setReadinessScore] = useState(88);
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    if (!currentUser) return;
    const ports = mockStore.getPortfolioProjects(currentUser.id);
    setPortfolioCount(ports.length);
    const earner = mockStore.getEarnerProfile(currentUser.id);
    if (earner) {
      setReadinessScore(earner.readinessScore || 88);
      setActivated(true);
    }
  }, [currentUser]);

  if (!currentUser) return null;

  const checks = [
    {
      title: "Basic profile",
      desc: "Contact details, education and location filled in",
      passed: true
    },
    {
      title: "Skills",
      desc: "At least 2 skills, each with a level",
      passed: true
    },
    {
      title: "Portfolio evidence",
      desc: "At least 1 published case study with the problem and the outcome",
      passed: portfolioCount > 0,
      extra: `${portfolioCount} published`
    },
    {
      title: "Rate and scope",
      desc: "Hourly rate in BDT and the project types you want",
      passed: true
    }
  ];

  const handleActivateEarner = () => {
    const earnerProfile: EarnerProfile = {
      userId: currentUser.id,
      title: "UI/UX & Product Design Specialist",
      bio: "Skilled designer transitioning from comprehensive practice challenges into commercial SME project delivery.",
      skills: [
        { name: "Figma", level: "Advanced" },
        { name: "UI/UX Design", level: "Intermediate" },
        { name: "Design Systems", level: "Intermediate" },
        { name: "Responsive Web", level: "Intermediate" }
      ],
      hourlyRateBDT: 1000,
      expectedProjectBudgetBDT: 25000,
      availability: "Part-time (20h/wk)",
      preferredProjectTypes: ["SaaS Dashboards", "Landing Pages", "Mobile UI"],
      workPreference: "Both",
      readinessScore: 90,
      readinessFeedback: [
        "Verified 1 published case study in portfolio",
        "Completed UI/UX Foundational Roadmap Phase 1 & 2",
        "Passed practical touch-target diagnostic assessment"
      ],
      rating: 5.0,
      reviewsCount: 1
    };

    mockStore.saveEarnerProfile(earnerProfile);
    setActivated(true);
    refreshData();
    confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 }, colors: ["#1c6b48", "#f2c14e", "#c9365b"] });

    setTimeout(() => {
      // switch role to earner
      const updatedUser = { ...currentUser, role: "earner" as const, hasEarnerProfile: true };
      mockStore.setCurrentUser(updatedUser);
      router.push("/earner/find-projects");
    }, 1500);
  };


  return (
    <div className="max-w-4xl text-ink">
      <div>
        <p className="text-[14px] font-medium text-paddy">From practice to paid work</p>
        <h1 className="mt-1 font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] leading-[1.05] font-semibold">
          Become an earner
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
          You keep one account. Your roadmap and portfolio are the proof businesses see when you apply for
          escrow-funded projects.
        </p>
      </div>

      <section className="mt-8 rounded-2xl bg-white border border-ink/10 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-[14px] text-ink-muted">Readiness score</p>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="font-display type-condensed text-[56px] leading-none font-semibold tabular-nums text-ink">
                {readinessScore}%
              </span>
              <span className="rounded-full bg-paddy-wash px-2.5 py-0.5 text-[13px] font-medium text-paddy-deep">
                Ready for projects
              </span>
            </div>
            <p className="mt-3 max-w-lg text-[14.5px] leading-relaxed text-ink-soft">
              Based on your published case study, your practice work and your skill check score.
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleActivateEarner}
              disabled={activated}
              className={`inline-flex h-11 items-center gap-2 rounded-[12px] px-5 text-[15px] font-medium transition-colors ${
                activated
                  ? "bg-paddy-wash text-paddy-deep cursor-default"
                  : "bg-paddy text-white hover:bg-paddy-deep"
              }`}
            >
              {activated ? (
                <>
                  <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                  Earner profile active
                </>
              ) : (
                "Activate earner profile"
              )}
            </button>
          </div>
        </div>
      </section>

      <section className="mt-6 rounded-2xl bg-white border border-ink/10 p-6">
        <h2 className="font-display type-semicondensed text-[20px] font-semibold leading-tight">What we check</h2>

        <ul className="mt-4 flex flex-col divide-y divide-ink/10">
          {checks.map((item, idx) => (
            <li key={idx} className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0">
              <div className="flex items-start gap-3">
                <div
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                    item.passed ? "bg-paddy-wash text-paddy-deep" : "bg-[#fbecc4] text-[#8a6410]"
                  }`}
                >
                  {item.passed ? (
                    <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                  ) : (
                    <AlertCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                  )}
                </div>
                <div>
                  <h3 className="text-[15px] font-medium text-ink">{item.title}</h3>
                  <p className="mt-0.5 text-[14px] text-ink-soft">{item.desc}</p>
                  {item.extra && <p className="mt-1 text-[13.5px] text-ink-muted tabular-nums">{item.extra}</p>}
                </div>
              </div>

              <span
                className={`shrink-0 rounded-full px-2.5 py-0.5 text-[12.5px] font-medium ${
                  item.passed ? "bg-paddy-wash text-paddy-deep" : "bg-[#fbecc4] text-[#8a6410]"
                }`}
              >
                {item.passed ? "Done" : "Missing"}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
