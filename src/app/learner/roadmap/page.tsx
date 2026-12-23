"use client";

import { useMemo, useState } from "react";
import { PathStrip } from "@/components/careers/PathProgress";
import { chosenCareerId } from "@/lib/careers";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { logActivity } from "@/lib/engagement";
import type { RoadmapSection, TopicStatus } from "@/lib/roadmaps";
import { RoadmapLegend, RoadmapMap, RoadmapProgress } from "@/components/roadmap/RoadmapMap";
import { useRoadmapProgress } from "@/components/roadmap/useRoadmapProgress";
import { PublicRoadmapView } from "@/components/roadmap/PublicRoadmapView";
import { SoftwareLadder } from "@/components/roadmap/SoftwareLadder";
import { choseField, fieldOf } from "@/lib/field";
import { getPublicRoadmap } from "@/lib/roadmaps";
import { isCustom } from "@/lib/roadmaps/custom";

export default function MyRoadmapPage() {
  const { currentUser, refreshData } = useApp();
  const [version, setVersion] = useState(0);
  const local = useRoadmapProgress(`learner:${currentUser?.id ?? "anon"}`);

  // The store reads localStorage, so this runs only once a user is known (client side).
  const roadmap = useMemo(
    () => (currentUser && !choseField(mockStore.getLearnerProfile(currentUser.id)) ? mockStore.getRoadmap(currentUser.id) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [currentUser, version]
  );

  const { sections, phaseOf } = useMemo(() => {
    const phaseOf: Record<string, string> = {};
    const sections: RoadmapSection[] = (roadmap?.phases ?? []).map((p) => ({
      id: p.id,
      title: p.title.replace(/^Phase \d+:\s*/, ""),
      summary: p.description,
      topics: p.tasks.map((t) => {
        phaseOf[t.id] = p.id;
        return {
          id: t.id,
          title: t.title,
          summary: t.description,
          duration: t.duration,
          notes: t.notes,
          resources: t.resourceUrls?.map((r) => ({ title: r.title, url: r.url, kind: "Article" as const })),
        };
      }),
    }));
    return { sections, phaseOf };
  }, [roadmap]);

  const statuses = useMemo(() => {
    const s: Record<string, TopicStatus> = {};
    roadmap?.phases.forEach((p) =>
      p.tasks.forEach((t) => {
        s[t.id] = t.completed ? "done" : local.statuses[t.id] ?? "todo";
      })
    );
    return s;
  }, [roadmap, local.statuses]);

  if (!currentUser) return null;
  // Real accounts follow the public roadmap for the skill they chose.
  if (!roadmap) return <FieldRoadmap userId={currentUser.id} />;

  const bump = () => {
    setVersion((v) => v + 1);
    refreshData();
  };

  const setStatus = (topicId: string, status: TopicStatus) => {
    const phaseId = phaseOf[topicId];
    const wasDone = statuses[topicId] === "done";
    if (status === "done" || wasDone) {
      mockStore.updateRoadmapTask(currentUser.id, phaseId, topicId, status === "done");
    }
    local.setStatus(topicId, status === "done" ? "todo" : status);
    logActivity(currentUser.id);
    bump();
  };

  const saveNote = (topicId: string, note: string) => {
    mockStore.updateRoadmapTask(currentUser.id, phaseOf[topicId], topicId, statuses[topicId] === "done", note);
    logActivity(currentUser.id);
    bump();
  };

  const togglePause = () => {
    mockStore.togglePauseRoadmap(currentUser.id);
    bump();
  };

  const total = sections.reduce((n, s) => n + s.topics.length, 0);
  const shownStatuses = Object.fromEntries(Object.entries(statuses).filter(([, v]) => v !== "todo"));

  return (
    <div className="text-ink">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-[680px]">
          <p className="text-[14px] text-paddy font-medium">
            {roadmap.domain}
            {roadmap.isPaused && <span className="text-[#8a6410]"> (paused)</span>}
          </p>
          <h1 className="font-display type-semicondensed text-[clamp(32px,4vw,48px)] leading-[1.02] font-semibold mt-2 text-balance">
            {roadmap.title}
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{roadmap.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={togglePause}
            className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14.5px] font-semibold ring-1 ring-inset ring-ink/25 hover:ring-ink cursor-pointer"
          >
            {roadmap.isPaused ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
            {roadmap.isPaused ? "Resume roadmap" : "Pause roadmap"}
          </button>
          <Link
            href="/roadmaps"
            className="inline-flex h-11 items-center rounded-full px-5 text-[14.5px] font-semibold text-paddy hover:bg-paddy-wash"
          >
            Browse other skills
          </Link>
        </div>
      </div>

      <PathStrip careerId={chosenCareerId(mockStore.getLearnerProfile(currentUser.id))} current="" />

      <div className="mt-8 rounded-2xl bg-white px-5 py-4 ring-1 ring-line">
        <RoadmapProgress total={total} statuses={shownStatuses} />
      </div>

      <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <RoadmapLegend />
        <p className="text-[13.5px] text-ink-muted">
          <span className="pointer-coarse:hidden">Click a topic for resources and notes. Right-click to mark it done.</span>
          <span className="hidden pointer-coarse:inline">Tap a topic for resources and notes, and to mark your progress.</span>
        </p>
      </div>

      <div className="mt-10 pb-10">
        <RoadmapMap
          sections={sections}
          statuses={statuses}
          onSetStatus={setStatus}
          onSaveNote={saveNote}
          finish={{ label: "Add your work to your portfolio", href: "/learner/portfolio" }}
        />
      </div>
    </div>
  );
}

function FieldRoadmap({ userId }: { userId: string }) {
  const profile = mockStore.getLearnerProfile(userId);
  const roadmap = getPublicRoadmap(fieldOf(profile).slug)!;
  return (
    <div className="max-w-6xl text-ink">
      <p className="text-[14px] font-medium text-paddy">My roadmap</p>
      <h1 className="mt-1 font-display type-semicondensed text-[clamp(30px,3.6vw,44px)] leading-[1.05] font-semibold">
        {roadmap.title}
      </h1>
      <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-ink-soft">{roadmap.summary}</p>
      {isCustom(roadmap.slug) && (
        <p className="mt-3 max-w-2xl rounded-2xl bg-paddy-wash px-4 py-3 text-[14.5px] leading-relaxed">
          AI made this roadmap for your goal. Links that start with &quot;Search YouTube&quot; open search results we haven&apos;t checked.
        </p>
      )}
      <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[14px]">
        {!profile && (
          <Link href="/onboarding/learner" className="font-semibold text-paddy underline underline-offset-4">
            Take the survey to choose your skill
          </Link>
        )}
        <Link href="/roadmaps" className="font-semibold text-paddy underline underline-offset-4">
          Browse other skills
        </Link>
      </p>
      <PathStrip careerId={chosenCareerId(profile)} current={roadmap.slug} />
      <div className="mt-8">
        {roadmap.software && roadmap.software.length > 0 && <SoftwareLadder software={roadmap.software} />}
        <PublicRoadmapView roadmap={roadmap} />
      </div>
    </div>
  );
}
