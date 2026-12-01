import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";
import { PublicRoadmapView } from "@/components/roadmap/PublicRoadmapView";
import { countTopics, getPublicRoadmap, publicRoadmaps, studyHours, weeksAt } from "@/lib/roadmaps";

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
              ["1 practice brief", "reviewed before it goes on your profile"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-[20px] lg:text-[22px] font-semibold leading-tight">{v}</dd>
                <dd className="text-[13.5px] text-ink-muted">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <PublicRoadmapView roadmap={roadmap} />
    </>
  );
}
