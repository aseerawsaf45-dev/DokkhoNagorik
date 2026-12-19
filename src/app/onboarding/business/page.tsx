"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import type { BusinessProfile } from "@/types";

const inputClass =
  "h-12 w-full rounded-xl bg-white px-4 text-[15px] text-ink ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy";
const labelClass = "block text-[14px] font-medium text-ink mb-2";

export default function BusinessOnboardingPage() {
  const { currentUser } = useApp();
  if (!currentUser) return null;
  return <BusinessForm key={currentUser.id} />;
}

function BusinessForm() {
  const router = useRouter();
  const { currentUser, refreshData } = useApp();
  const saved = currentUser ? mockStore.getBusinessProfile(currentUser.id) : null;

  const [companyName, setCompanyName] = useState(saved?.companyName ?? "");
  const [industry, setIndustry] = useState(saved?.industry ?? "Retail & E-Commerce");
  const [size, setSize] = useState(saved?.size ?? "1-10 Employees");
  const [location, setLocation] = useState(saved?.location ?? "");
  const [website, setWebsite] = useState(saved?.website ?? "");
  const [description, setDescription] = useState(saved?.description ?? "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    const profile: BusinessProfile = {
      userId: currentUser.id,
      companyName: companyName.trim(),
      industry,
      size,
      location: location.trim(),
      website: website.trim() || undefined,
      description: description.trim(),
    };
    mockStore.saveBusinessProfile(profile);
    refreshData();
    router.push("/business");
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-center px-5 py-16 text-ink">
      <main id="main" className="glass-strong mx-auto w-full max-w-[560px] rounded-[28px] p-6 sm:p-10">
        <div className="relative z-[2]">
          <h1 className="font-display type-semicondensed text-[36px] leading-[1.05] font-semibold">
            Set up your business profile
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
            Earners read this before they apply. You fund each project into escrow when you accept someone.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="bz-name" className={labelClass}>
                Business name
              </label>
              <input
                id="bz-name"
                type="text"
                required
                autoComplete="organization"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-3">
              <div>
                <label htmlFor="bz-industry" className={labelClass}>
                  Industry
                </label>
                <select
                  id="bz-industry"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className={inputClass}
                >
                  <option value="Retail & E-Commerce">Retail and e-commerce</option>
                  <option value="Logistics & Supply Chain">Logistics and delivery</option>
                  <option value="Agro & Food Processing">Agro and food</option>
                  <option value="Financial Services">Financial services</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Education & Training">Education and training</option>
                  <option value="Fashion & Clothing">Fashion and clothing</option>
                  <option value="Restaurant & Catering">Restaurant and catering</option>
                  <option value="IT & Software">IT and software</option>
                  <option value="NGO & Non-profit">NGO and non-profit</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="bz-size" className={labelClass}>
                  Team size
                </label>
                <select id="bz-size" value={size} onChange={(e) => setSize(e.target.value)} className={inputClass}>
                  <option value="1-10 Employees">1–10 people</option>
                  <option value="10-50 Employees">10–50 people</option>
                  <option value="50+ Employees">More than 50 people</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="bz-location" className={labelClass}>
                Location
              </label>
              <input
                id="bz-location"
                type="text"
                required
                autoComplete="address-level2"
                placeholder="For example Mirpur, Dhaka"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="bz-website" className={labelClass}>
                Website or Facebook page <span className="font-normal text-ink-muted">(optional)</span>
              </label>
              <input
                id="bz-website"
                type="url"
                autoComplete="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="bz-description" className={labelClass}>
                What your business does
              </label>
              <textarea
                id="bz-description"
                rows={4}
                required
                minLength={30}
                placeholder="What you sell or do, and what kind of help you might hire for"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-xl bg-white px-4 py-3 text-[15px] leading-relaxed text-ink ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy"
              />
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
