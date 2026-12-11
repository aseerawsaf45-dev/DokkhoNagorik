"use client";

// Skills that sit next to the one you are learning, built from the roadmaps and careers on the site.

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { fieldOf } from "@/lib/field";
import { CAREERS, payLine } from "@/lib/careers";
import { getPublicRoadmap, relatedRoadmaps, studyHours, type PublicRoadmap } from "@/lib/roadmaps";

const subscribeNoop = () => () => {};

/** Roadmaps that careers in your field say to add, then roadmaps that share your interests or shelf. */
function nextSkills(slug: string): PublicRoadmap[] {
  const main = getPublicRoadmap(slug);
  if (!main) return [];
  const fromCareers = CAREERS.filter((c) => c.roadmap === slug).flatMap((c) => c.alsoLearn ?? []);
  const list = [...fromCareers.map((s) => getPublicRoadmap(s)), ...relatedRoadmaps(main, 6)].filter(
    (r): r is PublicRoadmap => Boolean(r) && r!.slug !== slug
  );
  return list.filter((r, i) => list.findIndex((x) => x.slug === r.slug) === i).slice(0, 6);
}

export default function RelatedSkillsPage() {
  const { currentUser } = useApp();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  if (!isClient || !currentUser) return <div className="h-96 max-w-5xl rounded-[20px] bg-ink/5" aria-busy="true" />;

  const field = fieldOf(mockStore.getLearnerProfile(currentUser.id));
  const skills = nextSkills(field.slug);

  return (
    <div className="max-w-5xl text-ink">
      <p className="text-[14px] font-medium text-paddy">Based on {field.title}</p>
      <h1 className="mt-1 font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] leading-[1.05] font-semibold">
        Skills to add next
      </h1>
      <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
        Skills that pair well with {field.title.toLowerCase()}. Adding one lets you offer more to the same clients, or opens
        a new kind of work.
      </p>

      <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {skills.map((r) => {
          const careers = CAREERS.filter((c) => c.roadmap === r.slug);
          return (
            <li key={r.slug} className="flex flex-col rounded-[20px] bg-white p-6 ring-1 ring-ink/10">
              <p lang="bn" className="font-display text-[14px] text-paddy">
                {r.bangla}
              </p>
              <h2 className="font-display type-semicondensed text-[22px] font-semibold leading-tight">{r.title}</h2>
              <p className="mt-1 text-[13.5px] text-ink-muted">
                {r.group} · about {studyHours(r.sections)} hours
              </p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-ink-soft">{r.summary}</p>

              {r.software && r.software.length > 0 && (
                <div className="mt-4">
                  <p className="text-[13px] font-medium text-ink-muted">Software you&apos;ll learn</p>
                  <ul className="mt-1.5 flex flex-wrap gap-1.5">
                    {r.software.map((x) => (
                      <li key={x.name} className="rounded-full bg-field px-2.5 py-1 text-[12.5px] text-ink-soft ring-1 ring-inset ring-ink/10">
                        {x.name}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {careers.length > 0 && (
                <div className="mt-4">
                  <p className="text-[13px] font-medium text-ink-muted">Leads to</p>
                  <ul className="mt-1.5 space-y-1">
                    {careers.map((c) => {
                      const pay = payLine(c.pay);
                      return (
                        <li key={c.id} className="text-[14px]">
                          <span className="font-medium">{c.title}</span>
                          {pay && <span className="text-ink-muted">: {pay}</span>}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              <Link
                href={`/roadmaps/${r.slug}`}
                className="mt-auto inline-flex w-fit items-center gap-1.5 pt-5 text-[14.5px] font-semibold text-paddy hover:underline underline-offset-4"
              >
                Open the roadmap <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 pb-10 text-[13px] text-ink-muted">
        Pay figures and their sources are on the{" "}
        <Link href="/learner/careers" className="underline underline-offset-2">
          Careers
        </Link>{" "}
        page.
      </p>
    </div>
  );
}
