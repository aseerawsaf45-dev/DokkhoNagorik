"use client";

import type { PublicRoadmap } from "@/lib/roadmaps";
import { countTopics } from "@/lib/roadmaps";
import { RoadmapLegend, RoadmapMap, RoadmapProgress } from "./RoadmapMap";
import { useRoadmapProgress } from "./useRoadmapProgress";

export function PublicRoadmapView({ roadmap }: { roadmap: PublicRoadmap }) {
  const { statuses, setStatus, reset } = useRoadmapProgress(roadmap.slug);
  const total = countTopics(roadmap.sections);

  return (
    <>
      <div className="glass-strong !bg-field sticky top-[84px] z-30 rounded-[22px] px-5 sm:px-7 py-4">
        <div className="relative z-[2]">
          <RoadmapProgress total={total} statuses={statuses} onReset={reset} />
        </div>
      </div>
      <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <RoadmapLegend />
        <p className="text-[13.5px] text-ink-muted">
          <span className="pointer-coarse:hidden">Click a topic for resources. Right-click to mark it done, shift-click for in progress.</span>
          <span className="hidden pointer-coarse:inline">Tap a topic for its resources and to mark your progress.</span>
        </p>
      </div>
      <div className="mt-10">
        <RoadmapMap
          roadmapSlug={roadmap.slug}
          sections={roadmap.sections}
          statuses={statuses}
          onSetStatus={setStatus}
          finish={{ label: "Browse open briefs", href: "/earner/find-projects" }}
        />
      </div>
      <p className="mt-10 text-[13.5px] text-ink-muted text-center">
        Progress is saved in this browser. Create an account to keep it across devices.
      </p>
    </>
  );
}

export function RoadmapCardProgress({ slug, total }: { slug: string; total: number }) {
  const { statuses } = useRoadmapProgress(slug);
  const done = Object.values(statuses).filter((s) => s === "done").length;
  if (!done) return <span className="text-ink-muted">{total} topics</span>;
  return (
    <span className="text-paddy font-medium tabular-nums">
      {done} of {total} done
    </span>
  );
}
