"use client";

import React from "react";
import Link from "next/link";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";

const shell = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12";

export default function HowItWorksPage() {
  const learnerFlow = [
    {
      title: "Answer the career survey",
      desc: "Tell us your education, the fields you're interested in, your goal and how many hours a week you can study. It takes a few minutes and it's free.",
    },
    {
      title: "Choose a career",
      desc: "Careers are ranked by a scoring method that shows its reasons, with pay figures from public rate guides and their sources. The AI career adviser explains your top matches and suggests your first steps.",
    },
    {
      title: "Follow your roadmap",
      desc: "Your career becomes a week-by-week timeline at your pace. Every topic links to free learning resources, and the AI assistant answers your questions along the way.",
    },
    {
      title: "Prove what you learned",
      desc: "Every skill has practice quizzes for each stage. Frontend, UI/UX, backend, and data and AI also have monthly exams: average 7 or more and you get a certificate with a public link anyone can check.",
    },
    {
      title: "Show your work",
      desc: "Add projects to your portfolio and get an ATS-friendly CV built from it all, with a public page you can send to employers and clients.",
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
              From not knowing where to start to work you can show, in five steps.
            </p>
          </div>

          <div className="mt-16 max-w-[860px]">
            {/* Learner track */}
            <section aria-labelledby="learner-title" className="glass-strong rounded-[28px] p-6 sm:p-10">
              <div className="relative z-[2]">
                <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-ink/10">
                  <h2
                    id="learner-title"
                    className="font-display type-semicondensed text-[clamp(26px,3vw,36px)] leading-tight font-semibold"
                  >
                    Your path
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

          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-ink/10 pt-8">
            <p className="text-[17px] text-ink-soft">It's free, and the survey takes about three minutes.</p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/register"
                className="press inline-flex h-12 items-center rounded-full bg-paddy px-6 text-[15px] font-semibold text-white hover:bg-paddy-deep"
              >
                Create account
              </Link>
              <Link
                href="/careers"
                className="glass glass-button inline-flex h-12 items-center rounded-full px-6 text-[15px] font-semibold text-ink"
              >
                See careers
              </Link>
            </div>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
