"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";
import { Search } from "lucide-react";

const shell = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12";

export default function ExploreSkillsPage() {
  const domains = [
    {
      name: "UI/UX & product design",
      skills: ["Figma", "User research", "Wireframing", "Design systems", "Prototyping", "WCAG accessibility"],
      desc: "Design screens people can use without help, and the component libraries that keep an app consistent as it grows.",
      avgBudget: "৳25,000–50,000",
    },
    {
      name: "Web & frontend engineering",
      skills: ["React / Next.js", "TypeScript", "Tailwind CSS", "REST APIs", "State management", "Performance"],
      desc: "Build fast, responsive websites and online shops with React and Next.js.",
      avgBudget: "৳30,000–60,000",
    },
    {
      name: "Data analytics & business intelligence",
      skills: ["SQL", "Python & Pandas", "Data visualization", "Spreadsheet modeling", "Power BI / Tableau"],
      desc: "Turn sales records and spreadsheets into dashboards and reports a business owner can act on.",
      avgBudget: "৳25,000–45,000",
    },
    {
      name: "Digital marketing & growth",
      skills: ["SEO strategy", "Social media ads", "Conversion rate optimization", "Copywriting", "Email automation"],
      desc: "Help local shops and online brands get more enquiries from search, Facebook ads and email.",
      avgBudget: "৳25,000–40,000",
    },
    {
      name: "Graphic & brand design",
      skills: ["Brand identity", "Social media creatives", "Packaging design", "Vector illustration", "Adobe / Figma"],
      desc: "Design logos, social posts, campaign material and packaging labels.",
      avgBudget: "৳25,000–35,000",
    },
    {
      name: "Video editing & motion graphics",
      skills: ["Product walkthroughs", "Shorts / Reels", "After Effects", "Color grading", "Audio sync"],
      desc: "Edit short videos for Reels and Shorts, product walkthroughs and simple explainer animations.",
      avgBudget: "৳25,000–40,000",
    },
  ];

  const [searchTerm, setSearchTerm] = useState("");

  const filtered = domains.filter(
    (d) =>
      d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.skills.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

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
              Explore skills
            </h1>
            <p
              data-reveal
              style={{ "--i": 1 } as React.CSSProperties}
              className="mt-6 text-[18px] leading-relaxed text-ink-soft max-w-[60ch] text-pretty"
            >
              Six areas where small businesses in Bangladesh regularly hire outside help. Each one has its own
              roadmap.
            </p>

            <div className="mt-8 relative max-w-md">
              <label htmlFor="skill-search" className="sr-only">
                Search skills
              </label>
              <Search
                className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2"
                aria-hidden
              />
              <input
                id="skill-search"
                type="text"
                placeholder="Search, e.g. Figma, Next.js, SEO"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-12 pl-11 pr-4 text-[16px] bg-white border border-ink/10 rounded-full text-ink placeholder:text-ink-muted focus:outline-none focus:border-paddy transition-colors"
              />
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((dom, i) => (
              <article
                key={dom.name}
                data-reveal
                style={{ "--i": i % 3 } as React.CSSProperties}
                className="glass-strong rounded-[28px] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div className="relative z-[2]">
                  <h2 className="font-display type-semicondensed text-[24px] leading-tight font-semibold">
                    {dom.name}
                  </h2>
                  <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{dom.desc}</p>

                  <div className="mt-5 pt-4 border-t border-ink/10">
                    <h3 className="text-[14px] text-ink-muted mb-2.5">What you&apos;ll learn</h3>
                    <ul className="flex flex-wrap gap-1.5">
                      {dom.skills.map((s) => (
                        <li
                          key={s}
                          className="bg-white text-ink-soft text-[13.5px] px-2.5 py-1 rounded-lg border border-ink/10"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="relative z-[2] mt-6 pt-4 border-t border-ink/10">
                  <div className="flex items-baseline justify-between gap-4 text-[15px]">
                    <span className="text-ink-muted">Typical project budget</span>
                    <span className="font-semibold text-ink tabular-nums">{dom.avgBudget}</span>
                  </div>
                  <Link
                    href={`/register?domain=${encodeURIComponent(dom.name)}`}
                    className="press mt-5 inline-flex h-11 w-full items-center justify-center rounded-full bg-paddy-wash text-[15px] font-semibold text-paddy-deep hover:bg-paddy hover:text-white transition-colors"
                  >
                    Start this roadmap
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="mt-10 text-[16px] text-ink-muted">
              Nothing matches &ldquo;{searchTerm}&rdquo;. Try a tool name like Figma or SQL.
            </p>
          )}

          <p className="mt-12 text-[14px] leading-relaxed text-ink-muted max-w-[65ch]">
            Budgets are typical ranges for small-business projects in Bangladesh, not a guarantee of what a
            project on DokkhoNagorik will pay.
          </p>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
