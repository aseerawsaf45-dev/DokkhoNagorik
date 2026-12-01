"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { Check } from "lucide-react";

export default function LearnerSettingsPage() {
  const { currentUser, refreshData } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("Bangladesh");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!currentUser) return;
    setName(currentUser.name);
    setEmail(currentUser.email);
    setCountry(currentUser.country);
  }, [currentUser]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    const updated = { ...currentUser, name, email, country };
    mockStore.setCurrentUser(updated);
    refreshData();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (!currentUser) return null;

  const fieldCls =
    "h-10 w-full rounded-[10px] border border-ink/15 bg-white px-3 text-[14.5px] text-ink focus:border-paddy focus:outline-none";
  const labelCls = "mb-1.5 block text-[14px] font-medium text-ink";

  return (
    <div className="max-w-3xl text-ink">
      <h1 className="font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] leading-[1.05] font-semibold">
        Settings
      </h1>
      <p className="mt-2 text-[15px] text-ink-soft">Your name, email and country</p>

      <section className="mt-8 rounded-2xl border border-ink/10 bg-white p-6">
        <form onSubmit={handleSave} className="flex flex-col gap-4">
          <div>
            <label htmlFor="set-name" className={labelCls}>Full name</label>
            <input
              id="set-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={fieldCls}
            />
          </div>

          <div>
            <label htmlFor="set-email" className={labelCls}>Email</label>
            <input
              id="set-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={fieldCls}
            />
          </div>

          <div>
            <label htmlFor="set-country" className={labelCls}>Country</label>
            <input
              id="set-country"
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className={fieldCls}
            />
          </div>

          <div className="mt-2 flex items-center gap-3">
            <button
              type="submit"
              className="inline-flex h-10 items-center rounded-[10px] bg-paddy px-4 text-[14px] font-medium text-white transition-colors hover:bg-paddy-deep"
            >
              Save changes
            </button>
            {saved && (
              <p role="status" className="inline-flex items-center gap-1.5 text-[14px] text-paddy-deep">
                <Check className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                Saved
              </p>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}
