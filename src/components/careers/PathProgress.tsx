"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { chosenCareerId, getCareer, withCareer } from "@/lib/careers";
import { getPath, pathOfCareer, pathParts } from "@/lib/paths";
import { countTopics, getPublicRoadmap } from "@/lib/roadmaps";
import { useRoadmapProgress } from "@/components/roadmap/useRoadmapProgress";

const subscribeNoop = () => () => {};

function useSkillDone(slug: string) {
  const { statuses } = useRoadmapProgress(slug);
  const total = countTopics(getPublicRoadmap(slug)?.sections ?? []);
  const done = Object.values(statuses).filter((s) => s === "done").length;
  return { total, done, finished: total > 0 && done >= total };
}

/** One small chip per skill on the learner's own pages. */
function SkillChip({ slug, current }: { slug: string; current: boolean }) {
  const { total, done, finished } = useSkillDone(slug);
  return (
    <Link
      href={`/roadmaps/${slug}`}
      aria-current={current ? "step" : undefined}
      className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 text-[13.5px] font-medium ring-1 ring-inset hover:ring-paddy ${
        finished ? "bg-paddy text-white ring-paddy" : current ? "bg-paddy-wash ring-paddy" : "ring-ink/20"
      }`}
    >
      {finished && <Check className="h-3.5 w-3.5" aria-hidden />}
      {getPublicRoadmap(slug)?.title}
      {done > 0 && !finished && (
        <span className="tabular-nums text-ink-muted">
          {done}/{total}
        </span>
      )}
      {finished && <span className="sr-only">, done</span>}
    </Link>
  );
}

/** The learner's whole career path at a glance: which skills it is made of and where they are. */
export function PathStrip({ careerId, current }: { careerId?: string; current: string }) {
  const path = pathOfCareer(careerId);
  if (!path) return null;
  return (
    <section aria-labelledby="path-strip" className="mt-6 rounded-[20px] bg-white p-5 ring-1 ring-ink/10">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="path-strip" className="text-[16px] font-semibold">
          Your career path: {path.title}
        </h2>
        <Link href={`/careers/${path.id}`} className="text-[14px] font-semibold text-paddy underline underline-offset-4">
          See the full path
        </Link>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {path.craft.map((p) => (
          <SkillChip key={p.roadmap} slug={p.roadmap} current={p.roadmap === current} />
        ))}
      </div>
      <p className="mt-3 text-[13.5px] text-ink-muted">
        These are the core skills, in order. {path.widen.length + path.business.length} more help you offer more, find clients and grow.
      </p>
    </section>
  );
}

/** Topics done across the whole path, shown only once something is done. */
export function PathDone({ pathId }: { pathId: string }) {
  const parts = pathParts(getPath(pathId)!);
  return (
    <ul className="contents">
      {parts.map((p) => (
        <PathDot key={p.roadmap} slug={p.roadmap} />
      ))}
    </ul>
  );
}
function PathDot({ slug }: { slug: string }) {
  const { done, finished } = useSkillDone(slug);
  return (
    <li className={`h-1.5 flex-1 rounded-full ${finished ? "bg-paddy" : done ? "bg-paddy/45" : "bg-ink/10"}`}>
      <span className="sr-only">
        {getPublicRoadmap(slug)?.title}: {finished ? "done" : done ? "started" : "not started"}
      </span>
    </li>
  );
}

/** Start the path: a learner saves it as their career; anyone else signs up first. */
export function StartPath({ pathId }: { pathId: string }) {
  const { currentUser, refreshData } = useApp();
  const router = useRouter();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const path = getPath(pathId)!;
  const profile = isClient && currentUser ? mockStore.getLearnerProfile(currentUser.id) : null;
  const chosen = chosenCareerId(profile);
  const jobs = path.careers.map(getCareer).filter((c) => !!c);
  const following = !!chosen && path.careers.includes(chosen);
  const [job, setJob] = useState("");
  const button = "press inline-flex h-12 items-center gap-2 rounded-full bg-paddy px-6 text-[15.5px] font-semibold text-white hover:bg-paddy-deep cursor-pointer";

  if (!profile)
    return (
      <Link href={isClient && currentUser ? "/onboarding/learner" : "/register?role=learner"} className={button}>
        {isClient && currentUser ? "Take the survey to start" : "Start this career free"} <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    );
  if (following)
    return (
      <Link href="/learner/roadmap" className={button}>
        Continue this career <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    );

  const current = pathOfCareer(chosen);
  const start = () => {
    const career = getCareer(job || path.careers[0]);
    if (!career) return;
    mockStore.saveLearnerProfile(withCareer(profile, career));
    refreshData();
    router.push("/learner/roadmap");
  };
  return (
    <div className="flex flex-wrap items-end gap-3">
      {jobs.length > 1 && (
        <label className="text-[14px] font-medium">
          Where do you want to start?
          <select
            value={job || path.careers[0]}
            onChange={(e) => setJob(e.target.value)}
            className="mt-1.5 block h-12 w-full max-w-[300px] rounded-2xl bg-white px-4 text-[15px] ring-1 ring-inset ring-ink/20 focus:outline-none focus:ring-2 focus:ring-paddy"
          >
            {jobs.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </label>
      )}
      <button type="button" onClick={start} className={button}>
        {current ? "Switch to this career" : "Start this career"} <ArrowRight className="h-4 w-4" aria-hidden />
      </button>
      {current && <p className="w-full text-[13.5px] text-ink-muted">You&apos;re on {current.title} now. Your finished topics stay saved.</p>}
    </div>
  );
}
