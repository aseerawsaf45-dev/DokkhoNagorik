import type { Metadata } from "next";
import Link from "next/link";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";
import { PathDone } from "@/components/careers/PathProgress";
import { BD_SOURCE, CAREER_PATHS, PATH_GROUPS, UPWORK_SOURCE, partTotals, pathParts } from "@/lib/paths";
import { publicRoadmaps } from "@/lib/roadmaps";

export const metadata: Metadata = {
  title: "Careers",
  description: "Digital careers for Bangladesh, each with every skill it needs in order: the craft, the extras, finding clients and growing into a business.",
};

export default function CareersIndexPage() {
  return (
    <div className="min-h-screen text-ink">
      <PublicNavbar />
      <main id="main" className="mx-auto w-full max-w-[1320px] px-5 pb-24 pt-32 sm:px-8 lg:px-12 lg:pt-40">
        <h1 className="font-display type-condensed text-[clamp(48px,8vw,104px)] font-semibold leading-[0.9]">Career or skill?</h1>
        <p lang="bn" className="mt-3 font-display text-[20px] text-paddy">
          পুরো ক্যারিয়ার, নাকি একটা স্কিল?
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <section aria-labelledby="want-career" className="rounded-[24px] bg-paddy-wash p-6 ring-1 ring-paddy/30 sm:p-8">
            <h2 id="want-career" className="font-display type-semicondensed text-[28px] font-semibold">
              Choose a career
            </h2>
            <p className="mt-2 text-[16px] leading-relaxed text-ink-soft">
              For a career change or your own business. You learn every skill the work needs, how to find clients and how to grow. It takes months, and it prepares you to earn.
            </p>
            <a href="#careers" className="press mt-5 inline-flex h-11 items-center rounded-full bg-paddy px-5 text-[15px] font-semibold text-white hover:bg-paddy-deep">
              See {CAREER_PATHS.length} careers
            </a>
          </section>
          <section aria-labelledby="want-skill" className="rounded-[24px] bg-white p-6 ring-1 ring-ink/10 sm:p-8">
            <h2 id="want-skill" className="font-display type-semicondensed text-[28px] font-semibold">
              Learn one skill
            </h2>
            <p className="mt-2 text-[16px] leading-relaxed text-ink-soft">
              For your job, your studies or yourself. Most take a few weeks. If you choose a career later, every skill you finished already counts.
            </p>
            <Link href="/roadmaps" className="press mt-5 inline-flex h-11 items-center rounded-full px-5 text-[15px] font-semibold ring-1 ring-inset ring-ink/25 hover:ring-ink">
              See {publicRoadmaps.length} skills
            </Link>
          </section>
        </div>
        <p className="mt-5 text-[15.5px] text-ink-soft">
          Not sure?{" "}
          <Link href="/learner/coach" className="font-semibold text-paddy underline underline-offset-4">
            Talk it through with the AI career coach
          </Link>
          .
        </p>

        <div id="careers" className="scroll-mt-28">
          {PATH_GROUPS.map((g) => (
            <section key={g} aria-labelledby={`g-${g}`} className="mt-14">
              <h2 id={`g-${g}`} className="font-display type-semicondensed text-[28px] font-semibold">
                {g}
              </h2>
              <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {CAREER_PATHS.filter((p) => p.group === g).map((p) => {
                  const best = p.demand?.[0];
                  return (
                    <li key={p.id}>
                      <Link href={`/careers/${p.id}`} className="group flex h-full flex-col rounded-[22px] bg-white p-6 ring-1 ring-ink/10 hover:ring-paddy/50">
                        <span lang="bn" className="font-display text-[14.5px] text-paddy">
                          {p.bn}
                        </span>
                        <span className="mt-1 font-display type-semicondensed text-[24px] font-semibold leading-tight group-hover:text-paddy">{p.title}</span>
                        <span className="mt-2 text-[15px] leading-relaxed text-ink-soft">{p.line}</span>
                        {best && (
                          <span className="mt-3 text-[13.5px] font-medium">
                            {best.skill}: +{best.growth}% on Upwork in 2025
                          </span>
                        )}
                        <span className="mt-auto pt-5 text-[13.5px] tabular-nums text-ink-muted">
                          {pathParts(p).length} skills, core part about {partTotals(p.craft).hours} hours
                        </span>
                        <span className="mt-2 flex gap-1">
                          <PathDone pathId={p.id} />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>

        <p className="mt-14 max-w-[75ch] text-[14px] leading-relaxed text-ink-muted">
          Demand figures:{" "}
          <a href={UPWORK_SOURCE.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
            {UPWORK_SOURCE.name}
          </a>
          . {UPWORK_SOURCE.note} Bangladesh trends:{" "}
          <a href={BD_SOURCE.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
            {BD_SOURCE.name}
          </a>
          . Growth shows where demand is moving. It doesn&apos;t promise anyone work or income.
        </p>
      </main>
      <PublicFooter />
    </div>
  );
}
