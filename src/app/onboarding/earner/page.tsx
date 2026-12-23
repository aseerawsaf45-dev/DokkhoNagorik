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
  const { currentUser } = useApp();
  if (!currentUser) return null;
  return <EarnerForm key={currentUser.id} />;
}

function EarnerForm() {
  const router = useRouter();
  const { currentUser, refreshData } = useApp();
  const saved = currentUser ? mockStore.getEarnerProfile(currentUser.id) : null;
  const learner = currentUser ? mockStore.getLearnerProfile(currentUser.id) : null;

  const [title, setTitle] = useState(saved?.title ?? "");
  const [bio, setBio] = useState(saved?.bio ?? "");
  const [hourlyRate, setHourlyRate] = useState(saved?.hourlyRateBDT ?? 500);
  const [expectedBudget, setExpectedBudget] = useState(saved?.expectedProjectBudgetBDT ?? 10000);
  const [availability, setAvailability] = useState<Availability>((saved?.availability as Availability) ?? "Part-time (20h/wk)");
  const [workPreference, setWorkPreference] = useState<WorkPreference>((saved?.workPreference as WorkPreference) ?? "Both");

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    // Skills come from the learner profile; nothing is added that the person didn't enter.
    const skills = saved?.skills ?? learner?.skills ?? [];
    const portfolio = mockStore.getPortfolioProjects(currentUser.id).length;
    const feedback = ["Earner profile set up", "Rate and availability added"];
    if (skills.length < 3) feedback.push("Add at least 3 skills to your profile");
    if (!portfolio) feedback.push("Add a portfolio project so businesses can see your work");
    const profile: EarnerProfile = {
      userId: currentUser.id,
      title: title.trim(),
      bio: bio.trim(),
      skills,
      hourlyRateBDT: hourlyRate,
      expectedProjectBudgetBDT: expectedBudget,
      availability,
      preferredProjectTypes: saved?.preferredProjectTypes ?? [],
      workPreference,
      // Profile completeness, not a rating: basics, skills, portfolio, a full bio.
      readinessScore: 40 + (skills.length >= 3 ? 20 : 0) + (portfolio ? 20 : 0) + (bio.trim().length >= 80 ? 20 : 0),
      readinessFeedback: feedback,
      rating: saved?.rating ?? 0,
      reviewsCount: saved?.reviewsCount ?? 0,
    };

    mockStore.saveEarnerProfile(profile);
    refreshData();
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    setTimeout(() => {
      router.push(currentUser.cloud ? "/client-messages" : "/earner");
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
            {currentUser?.cloud
              ? "The AI uses this to write your client messages, so keep it true. It can also show on your public profile."
              : "Businesses see this when you apply. Your rate is a starting point; each project has its own budget."}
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
                placeholder="For example Junior UI designer or Facebook page manager"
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
                minLength={40}
                placeholder="What you do, for whom, and what you've made"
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
