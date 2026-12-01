import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";
import { RoadmapCardProgress } from "@/components/roadmap/PublicRoadmapView";
import { countTopics, publicRoadmaps, studyHours, weeksAt } from "@/lib/roadmaps";

export const metadata: Metadata = {
  title: "Skill roadmaps",
  description:
    "Free, interactive roadmaps for frontend, UI/UX, backend and data careers, built from what funded Bangladeshi projects actually ask for.",
};

export default function RoadmapsIndexPage() {
  return (
    <div className="min-h-screen text-ink">
      <PublicNavbar />
      <main id="main" className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12 pt-32 lg:pt-40 pb-24 lg:pb-32">
        <div className="max-w-[760px]">
          <h1 className="font-display type-condensed text-[clamp(52px,8vw,104px)] leading-[0.9] font-semibold tracking-[-0.01em]">
            <span className="mask-line">
              <span style={{ "--i": 0 } as CSSProperties}>Roadmaps that end</span>
            </span>
            <span className="mask-line">
              <span style={{ "--i": 1 } as CSSProperties}>in paid work</span>
            </span>
          </h1>
          <p data-reveal style={{ "--i": 3 } as CSSProperties} className="mt-7 text-[19px] leading-[1.6] text-ink-soft max-w-[58ch] text-pretty">
            Each roadmap covers the skills small businesses most often hire for in that field. Every topic
            links to free material, you track progress topic by topic, and each one ends with a practice
            brief reviewed by a working designer or engineer.
          </p>
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-4">
          {publicRoadmaps.map((r, n) => {
            const total = countTopics(r.sections);
            const hours = studyHours(r.sections);
            return (
              <li key={r.slug} data-reveal style={{ "--i": n } as CSSProperties} className="glass-strong rounded-[28px]">
                <Link
                  href={`/roadmaps/${r.slug}`}
                  className="relative z-[2] group grid grid-cols-12 gap-x-6 gap-y-3 p-7 sm:p-9 items-baseline rounded-[28px] transition-colors hover:bg-white/30"
                >
                  <div className="col-span-12 lg:col-span-5">
                    <p lang="bn" className="font-display text-[17px] text-paddy">
                      {r.bangla}
                    </p>
                    <h2 className="font-display type-semicondensed text-[clamp(30px,3.4vw,44px)] leading-[1.02] font-semibold mt-1 group-hover:text-paddy transition-colors">
                      {r.title}
                    </h2>
                  </div>
                  <p className="col-span-12 lg:col-span-4 text-[16px] leading-relaxed text-ink-soft">{r.summary}</p>
                  <dl className="col-span-12 lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-x-6 gap-y-1.5 text-[14.5px]">
                    <div className="flex gap-1.5">
                      <dt className="sr-only">Length</dt>
                      <dd className="text-ink-soft tabular-nums">
                          {hours} hours of study, about {weeksAt(hours)} weeks at 10 hours a week
                        </dd>
                    </div>
                    <div className="flex gap-1.5">
                      <dt className="sr-only">Your progress</dt>
                      <dd>
                        <RoadmapCardProgress slug={r.slug} total={total} />
                      </dd>
                    </div>
                    <div className="flex gap-1.5">
                      <dt className="sr-only">Final step</dt>
                      <dd className="text-ink-soft">Ends with a reviewed practice brief</dd>
                    </div>
                  </dl>
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
      <PublicFooter />
    </div>
  );
}
