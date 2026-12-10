import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";
import { PublicRoadmapView } from "@/components/roadmap/PublicRoadmapView";
import { ROADMAP_SH, deeperOnRoadmapSh } from "@/lib/roadmaps/external";
import { countTopics, getPublicRoadmap, publicRoadmaps, relatedRoadmaps, studyHours, weeksAt } from "@/lib/roadmaps";

export function generateStaticParams() {
  return publicRoadmaps.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = getPublicRoadmap(slug);
  if (!r) return {};
  return { title: `${r.title} roadmap`, description: r.summary };
}

export default function RoadmapPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <div className="min-h-screen text-ink">
      <PublicNavbar />
      <main id="main" className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12 pt-28 lg:pt-36 pb-24">
        <Suspense fallback={<div className="min-h-[80vh]" aria-busy="true" />}>
          <RoadmapContent params={params} />
        </Suspense>
      </main>
      <PublicFooter />
    </div>
  );
}

async function RoadmapContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const roadmap = getPublicRoadmap(slug);
  if (!roadmap) notFound();
  const related = relatedRoadmaps(roadmap);
  const deeper = deeperOnRoadmapSh[roadmap.slug] ?? [];

  return (
    <>
        <nav aria-label="Breadcrumb" className="text-[14px] text-ink-muted">
          <Link href="/roadmaps" className="hover:text-ink underline-offset-4 hover:underline">
            Roadmaps
          </Link>
          <span aria-hidden> / </span>
          <span aria-current="page" className="text-ink">
            {roadmap.title}
          </span>
        </nav>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-10">
          <div className="lg:col-span-8">
            <p lang="bn" className="font-display text-[20px] text-paddy">
              {roadmap.bangla}
            </p>
            <h1 className="font-display type-condensed text-[clamp(48px,7vw,96px)] leading-[0.9] font-semibold mt-2">
              <span className="mask-line">
                <span>{roadmap.title}</span>
              </span>
            </h1>
            <p data-reveal className="mt-6 text-[18px] leading-[1.6] text-ink-soft max-w-[60ch]">{roadmap.summary}</p>
          </div>
          <dl data-reveal className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-4 lg:gap-3 lg:border-l lg:border-ink/10 lg:pl-8">
            {[
              [`${studyHours(roadmap.sections)} hours`, `of study, about ${weeksAt(studyHours(roadmap.sections))} weeks at 10 a week`],
              [`${countTopics(roadmap.sections)} topics`, `in ${roadmap.sections.length} stages`],
              [
                `${roadmap.sections.filter((x) => x.project).length} project${roadmap.sections.filter((x) => x.project).length === 1 ? "" : "s"}`,
                "to build for your portfolio",
              ],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-[20px] lg:text-[22px] font-semibold leading-tight">{v}</dd>
                <dd className="text-[13.5px] text-ink-muted">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {(roadmap.prerequisites || roadmap.outcomes?.length || roadmap.tools?.length) && (
          <div data-reveal className="glass-strong mb-10 grid grid-cols-1 gap-8 rounded-[28px] p-6 sm:p-8 lg:grid-cols-3">
            {roadmap.outcomes && roadmap.outcomes.length > 0 && (
              <div className="relative z-[2] lg:col-span-2">
                <h2 className="text-[15px] font-semibold">By the end you can</h2>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {roadmap.outcomes.map((o) => (
                    <li key={o} className="flex gap-2.5 text-[15.5px] leading-relaxed text-ink-soft">
                      <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-paddy" />
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="relative z-[2] space-y-6">
              {roadmap.prerequisites && (
                <div>
                  <h2 className="text-[15px] font-semibold">Before you start</h2>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-ink-soft">{roadmap.prerequisites}</p>
                </div>
              )}
              {roadmap.tools && roadmap.tools.length > 0 && (
                <div>
                  <h2 className="text-[15px] font-semibold">Tools you&apos;ll use</h2>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {roadmap.tools.map((t) => (
                      <li key={t} className="rounded-full bg-white/70 px-3 py-1.5 text-[14px] text-ink">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        <PublicRoadmapView roadmap={roadmap} />

        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="font-display type-semicondensed text-[28px] font-semibold">Related roadmaps</h2>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/roadmaps/${r.slug}`}
                    className="group flex h-full flex-col rounded-[18px] bg-white/80 p-5 ring-1 ring-ink/10 hover:bg-white hover:ring-paddy/40"
                  >
                    <span className="text-[12.5px] text-ink-muted">{r.kind === "skill" ? "Skill roadmap" : "Career roadmap"}</span>
                    <span className="mt-1 text-[17px] font-semibold group-hover:text-paddy">{r.title}</span>
                    <span className="mt-1 line-clamp-2 text-[13.5px] leading-relaxed text-ink-soft">{r.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {deeper.length > 0 && (
          <p className="mt-10 text-[15px] text-ink-soft">
            Want to go deeper after this? roadmap.sh has a longer community roadmap:{" "}
            {deeper.map((d, i) => (
              <span key={d.slug}>
                {i > 0 && " and "}
                <a
                  href={`${ROADMAP_SH}/${d.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="font-semibold text-paddy underline underline-offset-4"
                >
                  {d.title}
                  <span className="sr-only"> (opens roadmap.sh in a new tab)</span>
                </a>
              </span>
            ))}
            .{" "}
            <Link href="/roadmaps#more-h" className="underline underline-offset-4">See all of them</Link>
          </p>
        )}
    </>
  );
}
