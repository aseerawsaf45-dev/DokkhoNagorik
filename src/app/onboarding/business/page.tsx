"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

const inputClass =
  "h-12 w-full rounded-xl bg-white px-4 text-[15px] text-ink ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy";
const labelClass = "block text-[14px] font-medium text-ink mb-2";

export default function BusinessOnboardingPage() {
  const router = useRouter();

  const [companyName, setCompanyName] = useState("Pallabi Fresh Grocers");
  const [industry, setIndustry] = useState("Retail & E-Commerce");
  const [size, setSize] = useState("10-50 Employees");
  const [website, setWebsite] = useState("");
  const [description, setDescription] = useState("Three grocery shops in Mirpur and Pallabi. We need help with our order app screens and weekly social posts.");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
