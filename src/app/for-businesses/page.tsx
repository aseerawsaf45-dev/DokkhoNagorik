"use client";

import React from "react";
import Link from "next/link";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";

const shell = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12";

const points = [
  {
    title: "Case studies you can check",
    body: "Open the prototypes, live pages and GitHub code behind each case study instead of reading a CV.",
  },
  {
    title: "Milestone escrow in taka",
    body: "You fund the project before work starts. Each milestone is released only when you approve the delivery.",
  },
  {
    title: "One person or a small team",
    body: "Hire a single specialist for a short job, or a team covering design, development and content for a full build.",
  },
];

export default function ForBusinessesPage() {
  return (
    <div className="relative min-h-screen flex flex-col text-ink">
      <PublicNavbar />
      <main id="main" className="flex-1 pt-28 lg:pt-36 pb-20 lg:pb-28">
        <div className={shell}>
          <div className="max-w-[820px]">
            <h1
              data-reveal
              className="font-display type-condensed text-[clamp(48px,7vw,96px)] leading-[0.92] font-semibold tracking-[-0.01em] text-balance"
            >
              Get project work done without the guesswork
            </h1>
            <p
              data-reveal
              style={{ "--i": 1 } as React.CSSProperties}
              className="mt-6 text-[18px] leading-relaxed text-ink-soft max-w-[60ch] text-pretty"
            >
              Hire people whose skills have been checked through reviewed practice work, and pay them through
              milestone escrow in BDT. Typical small-business projects here run from ৳25,000 to ৳60,000.
            </p>
          </div>

          <ul className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-10 border-t border-ink/10 pt-10">
            {points.map((p, n) => (
              <li key={p.title} data-reveal style={{ "--i": n } as React.CSSProperties}>
                <h2 className="font-display type-semicondensed text-[24px] leading-tight font-semibold">
                  {p.title}
                </h2>
                <p className="mt-3 text-[16px] leading-relaxed text-ink-soft max-w-[40ch]">{p.body}</p>
              </li>
            ))}
          </ul>

          <div className="mt-20 rounded-[28px] bg-ink text-field p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-[56ch]">
              <h2 className="font-display type-semicondensed text-[clamp(28px,3.4vw,40px)] leading-tight font-semibold">
                Post a project
              </h2>
              <p className="mt-3 text-[17px] leading-relaxed text-field/75">
                Write down the deliverables, set a budget in taka, and review the people who apply with the
                case studies behind them.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/business/post-project"
                className="press inline-flex h-12 items-center rounded-full bg-paddy px-6 text-[15px] font-semibold text-white hover:bg-paddy-deep"
              >
                Post a project
              </Link>
              <Link
                href="/business"
                className="glass-dark glass-button inline-flex h-12 items-center rounded-full px-6 text-[15px] font-semibold text-field"
              >
                Business dashboard
              </Link>
            </div>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
