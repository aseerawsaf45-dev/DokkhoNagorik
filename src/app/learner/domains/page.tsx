"use client";

import React, { useState } from "react";
import { Check, Plus } from "lucide-react";

export default function DomainExpansionPage() {
  const [addedDomains, setAddedDomains] = useState<string[]>([]);

  const expansions = [
    {
      domain: "Frontend development (Next.js and Tailwind)",
      whyRelevant: "As a UI/UX designer, knowing how the frontend is built lets you ship your own design systems and working prototypes.",
      transferableSkills: ["Figma tokens", "Design systems", "Component states", "Responsive layout"],
      newSkillsRequired: ["React and Next.js", "TypeScript", "Tailwind CSS", "Git and GitHub"],
      careerOpportunities: "Design engineer, UI engineer, product developer",
      avgSalaryBDT: "৳50,000–120,000 a month"
    },
    {
      domain: "Product strategy and research",
      whyRelevant: "Connects your interface work to business numbers: retention, funnels and what users say in interviews.",
      transferableSkills: ["User flows", "Wireframing", "Usability testing"],
      newSkillsRequired: ["A/B testing", "Cohort analytics", "Funnel analysis", "Jobs to be done"],
      careerOpportunities: "Lead product designer, growth product manager",
      avgSalaryBDT: "৳60,000–150,000 a month"
    },
    {
      domain: "Design systems and tokens",
      whyRelevant: "Larger teams need people who keep several brands consistent across mobile and desktop apps.",
      transferableSkills: ["Auto Layout", "Component variants", "Colour contrast"],
      newSkillsRequired: ["Design tokens (Style Dictionary)", "Accessibility audits", "Component documentation"],
      careerOpportunities: "Design systems lead, design ops lead",
      avgSalaryBDT: "৳70,000–140,000 a month"
    }
  ];

  const handleAddDomain = (domainName: string) => {
    if (!addedDomains.includes(domainName)) {
      setAddedDomains([...addedDomains, domainName]);
    }
  };

  return (
    <div className="max-w-5xl text-ink">
      <div>
        <p className="text-[14px] font-medium text-paddy">Based on UI/UX design</p>
        <h1 className="mt-1 font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] leading-[1.05] font-semibold">
          Related domains
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
          Fields next to the one you are learning, where most of your current skills still count. Pay ranges are rough
          estimates for full-time roles in Bangladesh.
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-4">
        {expansions.map((item, idx) => {
          const isAdded = addedDomains.includes(item.domain);
          return (
            <section key={idx} className="rounded-2xl bg-white border border-ink/10 p-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b border-ink/10 pb-4">
                <div>
                  <h2 className="font-display type-semicondensed text-[20px] font-semibold leading-tight">
                    {item.domain}
                  </h2>
                  <p className="mt-1 text-[14px] text-ink-soft">Roles: {item.careerOpportunities}</p>
                </div>
                <p className="shrink-0 text-[14px] font-medium text-ink tabular-nums">{item.avgSalaryBDT}</p>
              </div>

              <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-soft">{item.whyRelevant}</p>

              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-[13.5px] font-medium text-ink-muted">Skills you already have</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {item.transferableSkills.map((s) => (
                      <span key={s} className="rounded-full bg-paddy-wash px-2.5 py-0.5 text-[13px] text-paddy-deep">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[13.5px] font-medium text-ink-muted">Skills to learn</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {item.newSkillsRequired.map((s) => (
                      <span key={s} className="rounded-full border border-ink/15 px-2.5 py-0.5 text-[13px] text-ink-soft">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-ink/10 pt-4">
                <span className="text-[14px] text-ink-muted">Adds 3 sections to your roadmap</span>
                <button
                  type="button"
                  onClick={() => handleAddDomain(item.domain)}
                  className={`inline-flex h-10 items-center gap-2 self-start rounded-[10px] px-4 text-[14px] font-medium transition-colors ${
                    isAdded
                      ? "bg-paddy-wash text-paddy-deep"
                      : "text-ink ring-1 ring-inset ring-ink/20 hover:ring-ink/40"
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                      Added to roadmap
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                      Add to roadmap
                    </>
                  )}
                </button>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
