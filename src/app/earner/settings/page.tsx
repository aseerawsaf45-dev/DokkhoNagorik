"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import confetti from "canvas-confetti";

const inputClass =
  "w-full h-11 rounded-[10px] border border-ink/15 bg-white px-3 text-[15px] text-ink tabular-nums focus:border-paddy focus:outline-none";

export default function EarnerSettingsPage() {
  const { currentUser, refreshData } = useApp();
  const [profile, setProfile] = useState<any>(null);
  const [hourlyRate, setHourlyRate] = useState(1200);
  const [budget, setBudget] = useState(25000);
  const [availability, setAvailability] = useState("Part-time (20h/wk)");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!currentUser) return;
    const ep = mockStore.getEarnerProfile(currentUser.id) || mockStore.getEarnerProfile("user-earner-1");
    if (ep) {
      setProfile(ep);
      setHourlyRate(ep.hourlyRateBDT || 1200);
      setBudget(ep.expectedProjectBudgetBDT || 25000);
      setAvailability(ep.availability || "Part-time (20h/wk)");
    }
  }, [currentUser]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !profile) return;
    const updated = {
      ...profile,
      hourlyRateBDT: hourlyRate,
      expectedProjectBudgetBDT: budget,
      availability
    };
    mockStore.saveEarnerProfile(updated);
    refreshData();
    setSaved(true);
    confetti({ particleCount: 40, spread: 40 });
    setTimeout(() => setSaved(false), 3000);
  };

  if (!currentUser) return null;

  return (
    <div className="text-ink space-y-8 max-w-3xl">
      <div>
        <h1 className="font-display type-semicondensed text-[clamp(32px,4vw,44px)] leading-[1.04] font-semibold">
          Settings
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
          Your rates and weekly availability, used to score recommended projects
        </p>
      </div>

      <section className="rounded-2xl bg-white border border-ink/10 p-6">
        {saved && (
          <p role="status" className="mb-5 rounded-xl bg-paddy-wash px-4 py-3 text-[14.5px] font-medium text-paddy">
            Rates and availability saved
          </p>
        )}

        <form onSubmit={handleSave} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="rate" className="mb-1.5 block text-[14px] font-medium">
                Hourly rate (৳)
              </label>
              <input
                id="rate"
                type="number"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="budget" className="mb-1.5 block text-[14px] font-medium">
                Typical project budget (৳)
              </label>
              <input
                id="budget"
                type="number"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="availability" className="mb-1.5 block text-[14px] font-medium">
              Weekly availability
            </label>
            <select
              id="availability"
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className={inputClass}
            >
              <option value="Part-time (20h/wk)">Part-time (20 hours a week)</option>
              <option value="Full-time">Full-time (40 hours a week)</option>
              <option value="Weekends & Evenings">Weekends and evenings</option>
            </select>
          </div>

          <button
            type="submit"
            className="inline-flex h-11 items-center rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep transition-colors cursor-pointer"
          >
            Save changes
          </button>
        </form>
      </section>
    </div>
  );
}
