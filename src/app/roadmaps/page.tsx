import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";
import { RoadmapCardProgress } from "@/components/roadmap/PublicRoadmapView";
import { ROADMAP_GROUPS, countTopics, publicRoadmaps, studyHours } from "@/lib/roadmaps";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Learn one digital skill at a time with a free, step-by-step roadmap: web, data, AI, video, motion graphics, photography, voice-over, design, writing, marketing, office work, CAD and AI tools.",
};

const skills = publicRoadmaps;
const groups = ROADMAP_GROUPS.filter((g) => skills.some((r) => r.group === g));

export default function RoadmapsIndexPage() {
  return (
    <div className="min-h-screen text-ink">
      <PublicNavbar />
      <main id="main" className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12 pt-32 lg:pt-40 pb-24 lg:pb-32">
        <div className="max-w-[760px]">
          <h1 className="font-display type-condensed text-[clamp(52px,8vw,104px)] leading-[0.9] font-semibold tracking-[-0.01em]">
            <span className="mask-line">
              <span style={{ "--i": 0 } as CSSProperties}>Learn one skill,</span>
            </span>
            <span className="mask-line">
              <span style={{ "--i": 1 } as CSSProperties}>step by step</span>
            </span>
          </h1>
          <p data-reveal style={{ "--i": 3 } as CSSProperties} className="mt-7 text-[19px] leading-[1.6] text-ink-soft max-w-[58ch] text-pretty">
            Pick one useful skill and finish it. Every topic links to free material, you mark topics done as you
            go, and stages end with a project for your portfolio. If you choose a career later, the skills you
            finished already count.
          </p>
          <nav aria-label="Other ways to start" className="mt-8 flex flex-wrap gap-2 text-[14.5px] font-medium">
            <Link href="/careers" className="rounded-full bg-ink px-4 py-2 text-field">
              Want a full career instead?
            </Link>
            <Link href="/register?role=learner" className="rounded-full px-4 py-2 text-paddy hover:underline underline-offset-4">
              Not sure? Take the 3-minute survey
            </Link>
          </nav>
        </div>

        {skills.length > 0 && (
          <>
            <h2 id="skills" className="mt-16 scroll-mt-28 font-display type-semicondensed text-[28px] font-semibold">
              {skills.length} skills
            </h2>
            <p className="mt-2 max-w-[60ch] text-[16px] text-ink-soft">
              Most take a few weeks. Frontend, backend, data and UI/UX go deeper and take months.
            </p>
            {groups.map((g) => (
              <section key={g} className="mt-10">
                <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-muted">{g}</h3>
                <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {skills
                    .filter((r) => r.group === g)
                    .map((r) => {
                      const total = countTopics(r.sections);
                      return (
                        <li key={r.slug}>
                          <Link
                            href={`/roadmaps/${r.slug}`}
                            className="group flex h-full flex-col rounded-[18px] bg-white/80 p-5 ring-1 ring-ink/10 transition-colors hover:bg-white hover:ring-paddy/40"
                          >
                            <span className="flex items-baseline justify-between gap-3">
                              <span className="text-[17px] font-semibold text-ink group-hover:text-paddy">{r.title}</span>
                              <span lang="bn" className="shrink-0 font-display text-[14px] text-paddy">
                                {r.bangla}
                              </span>
                            </span>
                            <span className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-ink-soft">{r.summary}</span>
                            {r.software && r.software.length > 0 && (
                              <span className="mt-3 flex flex-wrap gap-1.5">
                                {r.software.slice(0, 4).map((x) => (
                                  <span key={x.name} className="rounded-full bg-field px-2.5 py-1 text-[12.5px] text-ink-soft ring-1 ring-inset ring-ink/10">
                                    {x.name}
                                  </span>
                                ))}
                                {r.software.length > 4 && (
                                  <span className="px-1 py-1 text-[12.5px] text-ink-muted">+{r.software.length - 4} more</span>
                                )}
                              </span>
                            )}
                            <span className="mt-auto flex items-center gap-2 pt-3 text-[13px] text-ink-muted tabular-nums">
                              <span>about {studyHours(r.sections)} hours</span>
                              <span aria-hidden>·</span>
                              <RoadmapCardProgress slug={r.slug} total={total} />
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                </ul>
              </section>
            ))}
          </>
        )}

      </main>
      <PublicFooter />
    </div>
  );
}
