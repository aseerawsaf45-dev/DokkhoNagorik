import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";
import { RoadmapCardProgress } from "@/components/roadmap/PublicRoadmapView";
import { countTopics, publicRoadmaps, studyHours, weeksAt } from "@/lib/roadmaps";
import { ExternalLink } from "lucide-react";
import { ROADMAP_SH, externalRoadmapCount, externalRoadmapGroups } from "@/lib/roadmaps/external";

export const metadata: Metadata = {
  title: "Roadmaps",
  description:
    "Free, interactive roadmaps: full career paths for frontend, UI/UX, backend and data, plus short skill roadmaps for design, video, marketing, writing, spreadsheets, coding basics, English and AI tools.",
};

const roles = publicRoadmaps.filter((r) => (r.kind ?? "role") === "role");
const skills = publicRoadmaps.filter((r) => r.kind === "skill");
const groups = [...new Set(skills.map((r) => r.group ?? "More skills"))];

export default function RoadmapsIndexPage() {
  return (
    <div className="min-h-screen text-ink">
      <PublicNavbar />
      <main id="main" className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12 pt-32 lg:pt-40 pb-24 lg:pb-32">
        <div className="max-w-[760px]">
          <h1 className="font-display type-condensed text-[clamp(52px,8vw,104px)] leading-[0.9] font-semibold tracking-[-0.01em]">
            <span className="mask-line">
              <span style={{ "--i": 0 } as CSSProperties}>Know what to learn</span>
            </span>
            <span className="mask-line">
              <span style={{ "--i": 1 } as CSSProperties}>and in what order</span>
            </span>
          </h1>
          <p data-reveal style={{ "--i": 3 } as CSSProperties} className="mt-7 text-[19px] leading-[1.6] text-ink-soft max-w-[58ch] text-pretty">
            Career roadmaps take you from zero to job-ready in one field. Skill roadmaps are shorter: one skill
            you can add to any path. Every topic links to free material, you mark topics done as you go, and
            stages end with a project for your portfolio.
          </p>
          <nav aria-label="Roadmap types" className="mt-8 flex flex-wrap gap-2 text-[14.5px] font-medium">
            <a href="#careers" className="rounded-full bg-ink px-4 py-2 text-field">
              Career roadmaps <span className="tabular-nums opacity-70">{roles.length}</span>
            </a>
            <a href="#skills" className="rounded-full bg-white/70 px-4 py-2 text-ink ring-1 ring-inset ring-ink/10 hover:bg-white">
              Skill roadmaps <span className="tabular-nums text-ink-muted">{skills.length}</span>
            </a>
            <Link href="/register?role=learner" className="rounded-full px-4 py-2 text-paddy hover:underline underline-offset-4">
              Not sure? Take the 3-minute survey
            </Link>
          </nav>
        </div>

        <h2 id="careers" className="mt-16 scroll-mt-28 font-display type-semicondensed text-[28px] font-semibold">
          Career roadmaps
        </h2>
        <ul className="mt-6 grid grid-cols-1 gap-4">
          {roles.map((r, n) => {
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
                      <dd className="text-ink-soft">Each stage ends with a practice project</dd>
                    </div>
                  </dl>
                </Link>
              </li>
            );
          })}
        </ul>

        {skills.length > 0 && (
          <>
            <h2 id="skills" className="mt-20 scroll-mt-28 font-display type-semicondensed text-[28px] font-semibold">
              Skill roadmaps
            </h2>
            <p className="mt-2 max-w-[60ch] text-[16px] text-ink-soft">
              Short paths, a few weeks each. Good next to a career roadmap, or on their own for freelance work.
            </p>
            {groups.map((g) => (
              <section key={g} className="mt-10">
                <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-muted">{g}</h3>
                <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {skills
                    .filter((r) => (r.group ?? "More skills") === g)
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

        <section aria-labelledby="more-h" className="mt-24 rounded-[28px] bg-white/70 p-6 ring-1 ring-ink/10 sm:p-10">
          <h2 id="more-h" className="font-display type-semicondensed text-[28px] font-semibold">
            {externalRoadmapCount} more roadmaps on roadmap.sh
          </h2>
          <p className="mt-2 max-w-[66ch] text-[16px] text-ink-soft">
            For tech skills we don&apos;t cover yet, these free community roadmaps from roadmap.sh are a good next stop.
            They open on roadmap.sh in a new tab. Progress you make there is saved there, not here.
          </p>
          {externalRoadmapGroups.map((g) => (
            <div key={g.group} className="mt-8">
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-muted">{g.group}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((r) => (
                  <li key={r.slug}>
                    <a
                      href={`${ROADMAP_SH}/${r.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      referrerPolicy="no-referrer"
                      className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-4 text-[14.5px] font-medium text-ink ring-1 ring-ink/10 transition-colors hover:text-paddy hover:ring-paddy/40"
                    >
                      {r.title}
                      <ExternalLink className="h-3.5 w-3.5 text-ink-muted" aria-hidden />
                      <span className="sr-only">(opens roadmap.sh in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="mt-8 text-[13.5px] text-ink-muted">
            roadmap.sh is an independent project and not part of DokkhoNagorik.
          </p>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
