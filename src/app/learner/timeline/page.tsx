"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Award, CalendarDays, Check, ClipboardCheck, FileText, FolderGit2, Hammer } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { logActivity, trackFor, TRACK_LABEL } from "@/lib/engagement";
import { publicRoadmaps } from "@/lib/roadmaps";
import { buildTimeline, chosenCareerId, getCareer, startedOn } from "@/lib/careers";
import { useRoadmapProgress } from "@/components/roadmap/useRoadmapProgress";
import type { LearnerProfile } from "@/types";

const subscribeNoop = () => () => {};
// Read the clock on the client only (server snapshot is 0), once per page load.
let clientNow = 0;
const readNow = () => (clientNow ||= Date.now());
const fmt = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });

export default function TimelinePage() {
  const { currentUser } = useApp();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const now = useSyncExternalStore(subscribeNoop, readNow, () => 0);

  if (!isClient || !currentUser) {
    return <div className="h-96 max-w-4xl rounded-[20px] bg-ink/5" aria-busy="true" aria-label="Loading timeline" />;
  }
  const profile = mockStore.getLearnerProfile(currentUser.id);
  if (!profile) {
    return (
      <div className="max-w-2xl text-ink">
        <h1 className="font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] font-semibold">Your timeline</h1>
        <p className="mt-4 text-[15px] text-ink-soft">Take the survey and choose a career to get your week-by-week plan.</p>
        <Link
          href="/onboarding/learner"
          className="press mt-5 inline-flex h-11 items-center rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep"
        >
          Take the survey
        </Link>
      </div>
    );
  }
  return <Timeline userId={currentUser.id} profile={profile} now={now} />;
}

function Timeline({ userId, profile, now }: { userId: string; profile: LearnerProfile; now: number }) {
  const career = getCareer(chosenCareerId(profile));
  const track = career?.track ?? trackFor(profile.targetDomain);
  const roadmap = publicRoadmaps.find((r) => r.slug === track)!;
  const { statuses, setStatus } = useRoadmapProgress(roadmap.slug);
  const { stages, totalWeeks } = buildTimeline(roadmap.sections, profile.hoursPerWeek);

  const start = startedOn(profile) ?? new Date(now);
  const weekDate = (w: number) => new Date(start.getTime() + (w - 1) * 7 * 86400000);

  const allTopics = stages.flatMap((s) => s.topics);
  const done = allTopics.filter((t) => statuses[t.id] === "done").length;
  const nextTopic = allTopics.find((t) => statuses[t.id] !== "done" && statuses[t.id] !== "skipped");
  const currentStage = stages.find((s) => s.topics.some((t) => t.id === nextTopic?.id))?.id;
  const elapsedWeeks = Math.floor((now - start.getTime()) / (7 * 86400000)) + 1;
  const expectedWeek = nextTopic?.week ?? totalWeeks;
  const pace =
    !nextTopic ? "Finished" : expectedWeek >= elapsedWeeks ? "On track" : `${elapsedWeeks - expectedWeek} week${elapsedWeeks - expectedWeek > 1 ? "s" : ""} behind`;

  const toggle = (id: string) => {
    setStatus(id, statuses[id] === "done" ? "todo" : "done");
    logActivity(userId);
  };

  return (
    <div className="max-w-4xl text-ink">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[14px] font-medium text-paddy">{career?.title ?? TRACK_LABEL[track]}</p>
          <h1 className="mt-1 font-display type-semicondensed text-[clamp(30px,3.6vw,44px)] leading-[1.05] font-semibold">
            Your timeline
          </h1>
          <p className="mt-2 max-w-xl text-[15px] text-ink-soft">
            {roadmap.title}, laid out week by week at {profile.hoursPerWeek} hours a week. Tick topics as you finish them.
          </p>
        </div>
        <Link href="/learner/careers" className="text-[14px] font-medium text-paddy hover:underline">
          Change career
        </Link>
      </div>

      {/* Summary */}
      <dl className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          ["Total", `${totalWeeks} weeks`],
          ["Finish by", fmt(weekDate(totalWeeks + 1))],
          ["Done", `${done} of ${allTopics.length} topics`],
          ["Pace", pace],
        ].map(([k, v]) => (
          <div key={k} className="rounded-2xl bg-white px-4 py-3 ring-1 ring-ink/10">
            <dt className="text-[12.5px] text-ink-muted">{k}</dt>
            <dd className={`mt-0.5 text-[16px] font-semibold ${k === "Pace" && v.includes("behind") ? "text-shapla" : ""}`}>{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-ink/10" role="progressbar" aria-valuemin={0} aria-valuemax={allTopics.length} aria-valuenow={done} aria-label="Topics done">
        <div className="h-full rounded-full bg-paddy transition-[width] duration-500" style={{ width: `${(done / Math.max(1, allTopics.length)) * 100}%` }} />
      </div>

      {/* Timeline */}
      <ol className="relative mt-10 pb-6">
        <span aria-hidden className="absolute left-[19px] top-2 bottom-2 w-0 border-l-2 border-dashed border-shapla/50" />
        {stages.map((s, n) => {
          const stageDone = s.topics.every((t) => statuses[t.id] === "done" || statuses[t.id] === "skipped");
          const isCurrent = s.id === currentStage;
          return (
            <li key={s.id} className="relative pl-14 pb-10">
              <span
                aria-hidden
                className={`absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full font-display text-[16px] font-semibold ${
                  stageDone ? "bg-paddy text-white" : isCurrent ? "bg-haldi text-ink ring-4 ring-haldi/30" : "bg-white text-ink ring-1 ring-ink/15"
                }`}
              >
                {stageDone ? <Check className="h-5 w-5" /> : n + 1}
              </span>
              <p className="flex items-center gap-1.5 text-[13px] font-medium text-ink-muted">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden />
                Week {s.startWeek}
                {s.endWeek > s.startWeek ? `–${s.endWeek}` : ""} · {fmt(weekDate(s.startWeek))} to {fmt(weekDate(s.endWeek + 1))}
                {isCurrent && <span className="ml-1 rounded-full bg-haldi/40 px-2 py-0.5 text-[11.5px] font-semibold text-ink">You are here</span>}
              </p>
              <h2 className="mt-1 font-display type-semicondensed text-[24px] leading-tight font-semibold">{s.title}</h2>
              <p className="mt-1 text-[14.5px] leading-relaxed text-ink-soft max-w-[62ch]">{s.summary}</p>

              <ul className="mt-4 overflow-hidden rounded-2xl bg-white ring-1 ring-ink/10 divide-y divide-ink/[0.07]">
                {s.topics.map((t) => {
                  const isDone = statuses[t.id] === "done";
                  const isNext = t.id === nextTopic?.id;
                  return (
                    <li key={t.id}>
                      <label className={`flex cursor-pointer items-center gap-3 px-4 py-3 hover:bg-field/60 ${isNext ? "bg-haldi/10" : ""}`}>
                        <input
                          type="checkbox"
                          checked={isDone}
                          onChange={() => toggle(t.id)}
                          className="h-4.5 w-4.5 shrink-0 accent-[#1c6b48]"
                        />
                        <span className={`flex-1 text-[14.5px] ${isDone ? "text-ink-muted line-through" : "text-ink"}`}>{t.title}</span>
                        {isNext && <span className="text-[12px] font-semibold text-paddy">Up next</span>}
                        <span className="w-16 text-right text-[12.5px] tabular-nums text-ink-muted">Week {t.week}</span>
                        <span className="w-12 text-right text-[12.5px] tabular-nums text-ink-muted">{t.hours}h</span>
                      </label>
                    </li>
                  );
                })}
              </ul>

              <ul className="mt-3 flex flex-wrap gap-2 text-[13px]">
                {s.project && (
                  <li className="inline-flex items-center gap-1.5 rounded-full bg-paddy-wash px-3 py-1.5 font-medium text-paddy-deep">
                    <Hammer className="h-3.5 w-3.5" aria-hidden /> Project, week {s.project.startWeek}: {s.project.title}
                  </li>
                )}
                <li>
                  <Link
                    href="/learner/assessment"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-medium ring-1 ring-ink/10 hover:ring-paddy"
                  >
                    <ClipboardCheck className="h-3.5 w-3.5 text-paddy" aria-hidden /> Skill check, week {s.endWeek}
                  </Link>
                </li>
              </ul>
            </li>
          );
        })}

        {/* Finish line */}
        <li className="relative pl-14">
          <span aria-hidden className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full bg-ink text-haldi">
            <Award className="h-5 w-5" />
          </span>
          <p className="text-[13px] font-medium text-ink-muted">Week {totalWeeks + 1} · {fmt(weekDate(totalWeeks + 1))}</p>
          <h2 className="mt-1 font-display type-semicondensed text-[24px] leading-tight font-semibold">Show your proof</h2>
          <p className="mt-1 text-[14.5px] text-ink-soft">Everything you built becomes something employers and clients can check.</p>
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { icon: Award, label: "Certificate with a validation link", href: "/learner/assessments" },
              { icon: FolderGit2, label: "Portfolio of your stage projects", href: "/learner/portfolio" },
              { icon: FileText, label: "ATS-friendly CV to download", href: "/learner/settings" },
            ].map((x) => (
              <li key={x.label}>
                <Link href={x.href} className="flex h-full items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-ink/10 hover:ring-paddy">
                  <x.icon className="mt-0.5 h-5 w-5 shrink-0 text-paddy" aria-hidden />
                  <span className="text-[14px] font-medium">{x.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </li>
      </ol>
    </div>
  );
}
