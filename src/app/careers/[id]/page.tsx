import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";
import { RoadmapCardProgress } from "@/components/roadmap/PublicRoadmapView";
import { StartPath } from "@/components/careers/PathProgress";
import { payLine, PAY_CHECKED } from "@/lib/careers";
import { BD_SOURCE, CAREER_PATHS, UPWORK_SOURCE, getPath, partTotals, pathJobs, type PathPart } from "@/lib/paths";
import { countTopics, getPublicRoadmap, studyHours, weeksAt } from "@/lib/roadmaps";

export function generateStaticParams() {
  return CAREER_PATHS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const p = getPath((await params).id);
  return p ? { title: `${p.title} career`, description: p.line } : {};
}

export default function CareerPathPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <div className="min-h-screen text-ink">
      <PublicNavbar />
      <main id="main" className="mx-auto w-full max-w-[1120px] px-5 pb-24 pt-28 sm:px-8 lg:px-12 lg:pt-36">
        <Suspense fallback={<div className="min-h-[80vh]" aria-busy="true" />}>
          <Content params={params} />
        </Suspense>
      </main>
      <PublicFooter />
    </div>
  );
}

function Parts({ parts, from }: { parts: PathPart[]; from: number }) {
  return (
    <ol start={from} className="mt-4 divide-y divide-ink/10 rounded-[20px] bg-white ring-1 ring-ink/10">
      {parts.map((x, i) => {
        const r = getPublicRoadmap(x.roadmap);
        if (!r) return null;
        return (
          <li key={x.roadmap}>
            <Link href={`/roadmaps/${r.slug}`} className="group grid grid-cols-[2rem_1fr] gap-x-2 p-5 sm:grid-cols-[2.5rem_1fr_auto] sm:items-center">
              <span className="font-display text-[20px] font-semibold tabular-nums text-paddy">{from + i}</span>
              <span>
                <span className="text-[17px] font-semibold group-hover:text-paddy">{r.title}</span>{" "}
                <span lang="bn" className="text-[14px] text-ink-muted">
                  {r.bangla}
                </span>
                <span className="mt-0.5 block text-[15px] text-ink-soft">{x.why}</span>
              </span>
              <span className="col-start-2 mt-1.5 text-[13.5px] tabular-nums text-ink-muted sm:col-start-3 sm:mt-0 sm:text-right">
                <span className="block">about {studyHours(r.sections)} hours</span>
                <RoadmapCardProgress slug={r.slug} total={countTopics(r.sections)} />
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

const h2 = "font-display type-semicondensed text-[28px] font-semibold";

async function Content({ params }: { params: Promise<{ id: string }> }) {
  const p = getPath((await params).id);
  if (!p) notFound();
  const craft = partTotals(p.craft);
  const jobs = pathJobs(p);
  const n1 = p.craft.length;
  const n2 = n1 + p.widen.length;

  return (
    <>
      <nav aria-label="Breadcrumb" className="text-[14px] text-ink-muted">
        <Link href="/careers" className="underline-offset-4 hover:text-ink hover:underline">
          Careers
        </Link>
        <span aria-hidden> / </span>
        <span aria-current="page" className="text-ink">
          {p.title}
        </span>
      </nav>
      <p lang="bn" className="mt-8 font-display text-[20px] text-paddy">
        {p.bn}
      </p>
      <h1 className="mt-2 font-display type-condensed text-[clamp(42px,6.4vw,84px)] font-semibold leading-[0.95] text-balance">{p.title}</h1>
      <p className="mt-5 max-w-[60ch] text-[18px] leading-[1.6] text-ink-soft">{p.line}</p>
      <p className="mt-3 text-[15.5px]">
        Core skills: about {craft.hours} study hours, or {weeksAt(craft.hours, 10)} weeks at 10 hours a week, plus practice projects.
      </p>
      <div className="mt-7">
        <StartPath pathId={p.id} />
      </div>

      <section aria-labelledby="craft" className="mt-14">
        <h2 id="craft" className={h2}>
          Learn the craft
        </h2>
        <p className="mt-1 text-[15.5px] text-ink-soft">Start here and go in order. Each skill is also useful on its own.</p>
        <Parts parts={p.craft} from={1} />
      </section>
      <section aria-labelledby="widen" className="mt-12">
        <h2 id="widen" className={h2}>
          Offer more
        </h2>
        <p className="mt-1 text-[15.5px] text-ink-soft">Add the ones your clients ask for. You don&apos;t need all of them.</p>
        <Parts parts={p.widen} from={n1 + 1} />
      </section>
      <section aria-labelledby="business" className="mt-12">
        <h2 id="business" className={h2}>
          Find work and grow
        </h2>
        <p className="mt-1 text-[15.5px] text-ink-soft">Begin while you&apos;re still learning the craft, with small, honest offers.</p>
        <Parts parts={p.business} from={n2 + 1} />
      </section>

      <section aria-labelledby="demand" className="mt-14 grid gap-4 md:grid-cols-2">
        <div className="rounded-[20px] bg-white p-6 ring-1 ring-ink/10">
          <h2 id="demand" className="text-[18px] font-semibold">
            Is there demand?
          </h2>
          {p.demand && (
            <ul className="mt-3 space-y-1.5 text-[15.5px]">
              {p.demand.map((d) => (
                <li key={d.skill} className="flex justify-between gap-4">
                  <span>{d.skill}</span>
                  <span className="font-semibold tabular-nums text-paddy">+{d.growth}%</span>
                </li>
              ))}
            </ul>
          )}
          {p.topTen && (
            <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
              In Upwork&apos;s top ten for its category: {p.topTen.map((t, i) => (i ? t.charAt(0).toLowerCase() + t.slice(1) : t)).join(", ").replace("sEO", "SEO").replace("cMS", "CMS")}.
            </p>
          )}
          <p className="mt-3 text-[13px] leading-relaxed text-ink-muted">
            <a href={UPWORK_SOURCE.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
              {UPWORK_SOURCE.name}
            </a>
            . {p.demand ? UPWORK_SOURCE.note : "Rankings on work from US clients in 2025."}
          </p>
        </div>
        {p.caution && (
          <div className="rounded-[20px] bg-haldi/20 p-6 ring-1 ring-haldi/50">
            <h2 className="text-[18px] font-semibold">What is getting harder</h2>
            <p className="mt-3 text-[15.5px] leading-relaxed">{p.caution}</p>
            <p className="mt-3 text-[13px] text-ink-muted">
              {p.cautionSourced ? (
                <a href={BD_SOURCE.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                  {BD_SOURCE.name}
                </a>
              ) : (
                "Our advice, not a published figure."
              )}
            </p>
          </div>
        )}
      </section>

      <section aria-labelledby="jobs" className="mt-14">
        <h2 id="jobs" className={h2}>
          Work this leads to
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {jobs.map((c) => (
            <li key={c.id} className="rounded-[18px] bg-white p-5 ring-1 ring-ink/10">
              <p className="text-[17px] font-semibold">{c.title}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{c.why}</p>
              <p className="mt-2 text-[14px]">{payLine(c.pay) ?? "No reliable public pay figure yet"}</p>
              {c.pay.sources.length > 0 && (
                <p className="mt-0.5 text-[12.5px] text-ink-muted">
                  {c.pay.sources.map((x, i) => (
                    <span key={x.url}>
                      {i > 0 && ", "}
                      <a href={x.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                        {x.name}
                      </a>
                    </span>
                  ))}
                </p>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[13.5px] leading-relaxed text-ink-muted">
          Pay checked {PAY_CHECKED}, mostly international rates. Beginners in Bangladesh usually start lower. This path prepares you to earn, but no course can promise work or income.
        </p>
      </section>
    </>
  );
}
