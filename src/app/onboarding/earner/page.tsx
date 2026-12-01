"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { EarnerProfile } from "@/types";
import confetti from "canvas-confetti";

type Availability = "Full-time" | "Part-time (20h/wk)" | "Weekends & Evenings";
type WorkPreference = "Individual" | "Team" | "Both";

const inputClass =
  "h-12 w-full rounded-xl bg-white px-4 text-[15px] text-ink ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy";
const labelClass = "block text-[14px] font-medium text-ink mb-2";

export default function EarnerOnboardingPage() {
  const router = useRouter();
  const { currentUser, refreshData } = useApp();

  const [title, setTitle] = useState("Junior UI/UX & Web Designer");
  const [bio, setBio] = useState("I design and build clear, accessible screens for small businesses: booking flows, order forms and simple dashboards.");
  const [hourlyRate, setHourlyRate] = useState(1000);
  const [expectedBudget, setExpectedBudget] = useState(20000);
  const [availability, setAvailability] = useState<Availability>("Part-time (20h/wk)");
  const [workPreference, setWorkPreference] = useState<WorkPreference>("Both");

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    const profile: EarnerProfile = {
      userId: currentUser.id,
      title,
      bio,
      skills: [
        { name: "Figma", level: "Advanced" },
        { name: "UI/UX Design", level: "Intermediate" },
        { name: "Responsive Web", level: "Intermediate" }
      ],
      hourlyRateBDT: hourlyRate,
      expectedProjectBudgetBDT: expectedBudget,
      availability,
      preferredProjectTypes: ["SaaS Dashboards", "Landing Pages"],
      workPreference,
      readinessScore: 85,
      readinessFeedback: [
        "Earner profile set up",
        "Rate and availability added",
        "Can apply to entry and intermediate projects"
      ],
      rating: 5.0,
      reviewsCount: 1
    };

    mockStore.saveEarnerProfile(profile);
    refreshData();
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    setTimeout(() => {
      router.push("/earner");
    }, 1000);
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-center px-5 py-16 text-ink">
      <main id="main" className="glass-strong mx-auto w-full max-w-[560px] rounded-[28px] p-6 sm:p-10">
        <div className="relative z-[2]">
          <h1 className="font-display type-semicondensed text-[36px] leading-[1.05] font-semibold">
            Set up your earner profile
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
            Businesses see this when you apply. Your rate is a starting point; each project has its own budget.
          </p>

          <form onSubmit={handleFinish} className="mt-8 space-y-5">
            <div>
              <label htmlFor="er-title" className={labelClass}>
                Professional title
              </label>
              <input
                id="er-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="er-bio" className={labelClass}>
                Short bio
              </label>
              <textarea
                id="er-bio"
                rows={4}
                required
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                aria-describedby="er-bio-hint"
                className="w-full rounded-xl bg-white px-4 py-3 text-[15px] leading-relaxed text-ink ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy"
              />
              <p id="er-bio-hint" className="mt-2 text-[13px] text-ink-muted">
                Two or three sentences on the work you do and who it is for
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-3">
              <div>
                <label htmlFor="er-rate" className={labelClass}>
                  Hourly rate (৳)
                </label>
                <input
                  id="er-rate"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(Number(e.target.value))}
                  className={`${inputClass} tabular-nums`}
                />
              </div>
              <div>
                <label htmlFor="er-budget" className={labelClass}>
                  Typical project budget (৳)
                </label>
                <input
                  id="er-budget"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={expectedBudget}
                  onChange={(e) => setExpectedBudget(Number(e.target.value))}
                  className={`${inputClass} tabular-nums`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-3">
              <div>
                <label htmlFor="er-availability" className={labelClass}>
                  Availability
                </label>
                <select
                  id="er-availability"
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value as Availability)}
                  className={inputClass}
                >
                  <option value="Part-time (20h/wk)">Part time, about 20 hours a week</option>
                  <option value="Full-time">Full time, about 40 hours a week</option>
                  <option value="Weekends & Evenings">Evenings and weekends</option>
                </select>
              </div>
              <div>
                <label htmlFor="er-work" className={labelClass}>
                  How you like to work
                </label>
                <select
                  id="er-work"
                  value={workPreference}
                  onChange={(e) => setWorkPreference(e.target.value as WorkPreference)}
                  className={inputClass}
                >
                  <option value="Both">Alone or in a team</option>
                  <option value="Individual">Alone</option>
                  <option value="Team">In a team</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="press mt-2 h-12 w-full rounded-full bg-paddy px-6 text-[15px] font-semibold text-white hover:bg-paddy-deep"
            >
              Save profile
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
