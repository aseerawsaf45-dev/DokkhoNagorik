"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { domainRates, taka } from "./data";

export function EarningsEstimator() {
  const [domain, setDomain] = useState(domainRates[1].key);
  const [hours, setHours] = useState(20);
  const sliderId = useId();
  const rate = domainRates.find((d) => d.key === domain)!.rate;
  const monthly = Math.round((hours * 4.33 * rate) / 100) * 100;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
      <div className="lg:col-span-7 space-y-10">
        <fieldset>
          <legend className="text-[15px] text-field/75 mb-4">Your field</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {domainRates.map((d) => {
              const checked = d.key === domain;
              return (
                <label
                  key={d.key}
                  className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 cursor-pointer transition-colors ring-1 ring-inset has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-shapla has-[:focus-visible]:outline-offset-2 ${
                    checked ? "bg-field text-ink ring-field" : "ring-field/20 text-field hover:ring-field/45"
                  }`}
                >
                  <input
                    type="radio"
                    name="domain"
                    value={d.key}
                    checked={checked}
                    onChange={() => setDomain(d.key)}
                    className="sr-only"
                  />
                  <span className="text-[15px] font-medium">{d.name}</span>
                  <span className={`text-[13px] tabular-nums ${checked ? "text-ink-muted" : "text-field/55"}`}>
                    {taka(d.rate)}/hr
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div>
          <div className="flex items-baseline justify-between mb-3">
            <label htmlFor={sliderId} className="text-[15px] text-field/75">
              Hours a week
            </label>
            <span className="font-display text-[22px] font-semibold tabular-nums">{hours}</span>
          </div>
          <input
            id={sliderId}
            type="range"
            min={5}
            max={40}
            step={5}
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            className="range-paddy"
          />
          <div className="flex justify-between text-[13px] text-field/55 mt-2">
            <span>Alongside study</span>
            <span>Full time</span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 lg:border-l lg:border-field/15 lg:pl-16 flex flex-col justify-between gap-8">
        <div aria-live="polite">
          <p className="text-[15px] text-field/75">Roughly, per month</p>
          <p className="font-display type-condensed text-[clamp(64px,9vw,112px)] leading-[0.9] font-semibold tabular-nums mt-3 text-haldi">
            {taka(monthly)}
          </p>
          <p className="text-[15px] leading-relaxed text-field/70 mt-5 max-w-[36ch]">
            {hours} hours a week at {taka(rate)} an hour, over 4.33 weeks. Before tax, and only while you
            have approved work. Withdrawals to bKash, Nagad or your bank are free.
          </p>
        </div>
        <Link
          href="/register?role=learner"
          className="inline-flex h-12 w-fit items-center rounded-full bg-field px-6 text-[15px] font-semibold text-ink hover:bg-white transition-colors"
        >
          Take the free skill check
        </Link>
      </div>
    </div>
  );
}
