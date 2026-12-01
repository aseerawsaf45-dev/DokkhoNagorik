"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import confetti from "canvas-confetti";

const inputClass =
  "h-12 w-full rounded-xl bg-white px-4 text-[15px] ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy";

export default function BusinessSettingsPage() {
  const { currentUser, refreshData } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!currentUser) return;
    setName(currentUser.name);
    setEmail(currentUser.email);
  }, [currentUser]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    mockStore.setCurrentUser({ ...currentUser, name, email });
    refreshData();
    setSaved(true);
    confetti({ particleCount: 40, spread: 40 });
    setTimeout(() => setSaved(false), 3000);
  };

  if (!currentUser) return null;

  return (
    <div className="text-ink space-y-8 pb-10 max-w-2xl">
      <div>
        <h1 className="font-display type-semicondensed text-[clamp(30px,3.6vw,44px)] leading-[1.04] font-semibold">
          Settings
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
          Your company name and the email we send invoices and payment receipts to
        </p>
      </div>

      <form onSubmit={handleSave} className="rounded-2xl bg-white border border-ink/10 p-6 space-y-5">
        <div>
          <label htmlFor="company-name" className="block text-[14px] font-medium text-ink-soft mb-1.5">
            Company name
          </label>
          <input
            id="company-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="billing-email" className="block text-[14px] font-medium text-ink-soft mb-1.5">
            Billing email
          </label>
          <input
            id="billing-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <button
            type="submit"
            className="inline-flex h-11 items-center rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep transition-colors cursor-pointer"
          >
            Save changes
          </button>
          <p role="status" className="text-[14px] font-medium text-paddy">
            {saved ? "Saved" : ""}
          </p>
        </div>
      </form>
    </div>
  );
}
