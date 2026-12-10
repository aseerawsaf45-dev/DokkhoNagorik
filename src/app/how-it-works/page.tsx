"use client";

import React from "react";
import Link from "next/link";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";

const shell = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12";

export default function HowItWorksPage() {
  const learnerFlow = [
    {
      title: "Take the skill check",
      desc: "Tell us your education, the fields you're interested in and how many hours a week you can study. The check is free and takes about 40 minutes, and it sets your starting point.",
    },
    {
      title: "Follow your roadmap",
      desc: "You get a roadmap in five phases: foundations, tools, practical skills, portfolio, then your first paid work. Topics you already know can be skipped.",
    },
    {
      title: "Complete practice briefs",
      desc: "Each brief is modelled on a real client request and comes with the criteria it will be judged on. A reviewer gives feedback within 72 hours.",
    },
    {
      title: "Publish case studies",
      desc: "Approved briefs turn into case studies with the problem, your approach, the result and the files, ready for a business to look at.",
    },
    {
      title: "Start earning",
      desc: "Once your readiness score clears the bar, you switch your account to earner mode. Same login, and your roadmap and case studies come with you.",
    },
  ];

  const businessFlow = [
    {
      title: "Describe the project and budget",
      desc: "List the deliverables, deadline and milestone amounts in taka. Say whether you want one person or a small team.",
    },
    {
      title: "Review the evidence",
      desc: "Each applicant shows a match score with the reasons behind it, and you can filter by the case studies they have completed.",
    },
    {
      title: "Release milestones from escrow",
      desc: "You fund the project into escrow before work starts. For each milestone you review the work, ask for changes if needed, then approve the payment.",
    },
  ];

  return (
    <div className="relative min-h-screen flex flex-col text-ink">
      <PublicNavbar />
      <main id="main" className="flex-1 pt-28 lg:pt-36 pb-20 lg:pb-28">
        <div className={shell}>
          <div className="max-w-[760px]">
            <h1
              data-reveal
              className="font-display type-condensed text-[clamp(48px,7vw,96px)] leading-[0.92] font-semibold tracking-[-0.01em] text-balance"
            >
              How DokkhoNagorik works
            </h1>
            <p
              data-reveal
              style={{ "--i": 1 } as React.CSSProperties}
              className="mt-6 text-[18px] leading-relaxed text-ink-soft max-w-[60ch] text-pretty"
            >
              Learners build skills with a roadmap and prove them with reviewed work. Businesses hire from
              that pool and pay through escrow, one milestone at a time.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Learner track */}
            <section aria-labelledby="learner-title" className="glass-strong rounded-[28px] p-6 sm:p-10">
              <div className="relative z-[2]">
                <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-ink/10">
                  <h2
                    id="learner-title"
                    className="font-display type-semicondensed text-[clamp(26px,3vw,36px)] leading-tight font-semibold"
                  >
                    For learners
                  </h2>
                  <span className="text-[14px] text-ink-muted">5 steps</span>
                </div>

                <ol className="mt-6 space-y-7">
                  {learnerFlow.map((item, i) => (
                    <li
                      key={item.title}
                      data-reveal
                      style={{ "--i": i } as React.CSSProperties}
                      className="flex items-start gap-4"
                    >
                      <span
                        aria-hidden
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-paddy-wash font-display text-[16px] font-semibold text-paddy tabular-nums"
                      >
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-display type-semicondensed text-[20px] leading-snug font-semibold">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-[16px] leading-relaxed text-ink-soft">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* Business track */}
            <section aria-labelledby="business-title" className="glass-strong rounded-[28px] p-6 sm:p-10">
              <div className="relative z-[2]">
                <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-ink/10">
                  <h2
                    id="business-title"
                    className="font-display type-semicondensed text-[clamp(26px,3vw,36px)] leading-tight font-semibold"
                  >
                    For businesses
                  </h2>
                  <span className="text-[14px] text-ink-muted">3 steps</span>
                </div>

                <ol className="mt-6 space-y-7">
                  {businessFlow.map((item, i) => (
                    <li
                      key={item.title}
                      data-reveal
                      style={{ "--i": i } as React.CSSProperties}
                      className="flex items-start gap-4"
                    >
                      <span
                        aria-hidden
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink font-display text-[16px] font-semibold text-field"
                      >
                        {String.fromCharCode(65 + i)}
                      </span>
                      <div>
                        <h3 className="font-display type-semicondensed text-[20px] leading-snug font-semibold">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-[16px] leading-relaxed text-ink-soft">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <p className="mt-8 pt-5 border-t border-ink/10 text-[15px] leading-relaxed text-ink-muted">
                  In the live service, earners would be paid when a milestone is approved, to bKash, Nagad or a
                  bank account. In this prototype the escrow and payouts are simulated, so you can try the whole
                  flow without real money.
                </p>
              </div>
            </section>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-ink/10 pt-8">
            <p className="text-[17px] text-ink-soft">Start with the free skill check, or post your first project.</p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/register"
                className="press inline-flex h-12 items-center rounded-full bg-paddy px-6 text-[15px] font-semibold text-white hover:bg-paddy-deep"
              >
                Create account
              </Link>
              <Link
                href="/for-businesses"
                className="glass glass-button inline-flex h-12 items-center rounded-full px-6 text-[15px] font-semibold text-ink"
              >
                For businesses
              </Link>
            </div>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
