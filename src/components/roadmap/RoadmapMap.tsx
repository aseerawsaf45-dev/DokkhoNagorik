"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { Check, CircleDot, Hammer } from "lucide-react";
import { topicLevel, type RoadmapSection, type RoadmapTopic, type TopicStatus } from "@/lib/roadmaps";
import { LEVEL_TEXT, ProjectDrawer, TopicDrawer } from "./TopicDrawer";

type Props = {
  sections: RoadmapSection[];
  statuses: Record<string, TopicStatus>;
  onSetStatus: (topicId: string, status: TopicStatus) => void;
  onSaveNote?: (topicId: string, note: string) => void;
  finish?: { label: string; href: string };
  /** Public roadmap slug, for reading topics aloud. */
  roadmapSlug?: string;
};

const statusText: Record<TopicStatus, string> = {
  todo: "not started",
  doing: "in progress",
  done: "done",
  skipped: "skipped",
};

function topicClasses(status: TopicStatus, optional?: boolean) {
  const base =
    "group relative flex w-full items-center gap-2.5 rounded-xl px-3.5 text-left text-[14.5px] leading-[1.2] font-medium transition-colors cursor-pointer";
  const border = optional ? "border border-dashed" : "border";
  switch (status) {
    case "done":
      return `${base} ${border} border-paddy bg-paddy text-white hover:bg-paddy-deep`;
    case "doing":
      return `${base} ${border} border-haldi bg-[#fbecc4] text-ink hover:bg-[#f8e2a6]`;
    case "skipped":
      return `${base} ${border} border-line bg-transparent text-ink-muted line-through decoration-ink-muted/60 hover:bg-white/60`;
    default:
      return `${base} ${border} ${optional ? "border-ink/30" : "border-white/70"} bg-white/55 backdrop-blur-xl backdrop-saturate-150 text-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_6px_18px_-10px_rgb(18_38_30/0.35)] hover:bg-white/80 hover:border-paddy`;
  }
}

function StatusGlyph({ status }: { status: TopicStatus }) {
  if (status === "done") return <Check className="h-4 w-4 shrink-0" strokeWidth={3} aria-hidden />;
  if (status === "doing") return <CircleDot className="h-4 w-4 shrink-0 text-[#8a6410]" aria-hidden />;
  return null;
}

function sectionHours(s: RoadmapSection) {
  return s.topics.reduce((n, t) => {
    const m = t.duration?.match(/^(\d+(?:\.\d+)?) hours?$/);
    return n + (m ? parseFloat(m[1]) : 0);
  }, 0);
}

export function RoadmapMap({ sections, statuses, onSetStatus, onSaveNote, finish, roadmapSlug }: Props) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [projectFor, setProjectFor] = useState<string | null>(null);
  const projectSection = sections.find((s) => s.id === projectFor && s.project);
  const flat = sections.flatMap((s) => s.topics.map((t) => ({ topic: t, section: s })));
  const openIndex = flat.findIndex((f) => f.topic.id === openId);
  const open = openIndex >= 0 ? flat[openIndex] : null;

  const statusOf = (t: RoadmapTopic) => statuses[t.id] ?? "todo";

  const onTopicClick = (e: MouseEvent, t: RoadmapTopic) => {
    if (e.shiftKey) {
      onSetStatus(t.id, statusOf(t) === "doing" ? "todo" : "doing");
      return;
    }
    setOpenId(t.id);
  };
  const onTopicContext = (e: MouseEvent, t: RoadmapTopic) => {
    e.preventDefault();
    onSetStatus(t.id, statusOf(t) === "done" ? "todo" : "done");
  };

  const renderTopic = (t: RoadmapTopic, compact = false) => {
    const st = statusOf(t);
    const level = topicLevel(t);
    return (
      <button
        key={st}
        type="button"
        onClick={(e) => onTopicClick(e, t)}
        onContextMenu={(e) => onTopicContext(e, t)}
        aria-haspopup="dialog"
        aria-label={`${t.title}, ${LEVEL_TEXT[level].toLowerCase()}, ${statusText[st]}`}
        className={`press ${topicClasses(st, level === "optional")} ${compact ? "min-h-[48px] py-2.5" : "h-[52px]"} ${st !== "todo" ? "pop" : ""}`}
      >
        <StatusGlyph status={st} />
        {st === "todo" && level === "core" && <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-paddy" />}
        <span className="line-clamp-2">{t.title}</span>
      </button>
    );
  };

  const renderProject = (s: RoadmapSection, compact = false) =>
    s.project ? (
      <button
        type="button"
        onClick={() => setProjectFor(s.id)}
        aria-haspopup="dialog"
        className={`press relative z-10 flex w-full items-center gap-3 rounded-2xl border border-dashed border-shapla/50 bg-white/70 px-4 text-left transition-colors hover:bg-white cursor-pointer ${
          compact ? "py-3" : "py-3.5"
        }`}
      >
        <Hammer className="h-4 w-4 shrink-0 text-shapla" strokeWidth={1.75} aria-hidden />
        <span className="min-w-0">
          <span className="block text-[12.5px] text-ink-muted">Stage project, {s.project.duration}</span>
          <span className="block truncate text-[14.5px] font-semibold text-ink">{s.project.title}</span>
        </span>
      </button>
    ) : null;

  const renderSection = (s: RoadmapSection, index: number) => {
    const done = s.topics.filter((t) => statusOf(t) === "done").length;
    const complete = done === s.topics.length;
    const hours = sectionHours(s);
    return (
      <div
        className={`relative z-10 rounded-2xl px-5 py-4 transition-colors duration-500 ${
          complete
            ? "bg-paddy text-white"
            : "bg-ink text-field"
        }`}
      >
        <p className={`text-[12.5px] ${complete ? "text-white/75" : "text-field/60"}`}>Stage {index + 1}</p>
        <h2 className="font-display type-semicondensed text-[21px] leading-tight font-semibold">{s.title}</h2>
        <p className={`text-[13px] mt-1 tabular-nums ${complete ? "text-white/80" : "text-field/65"}`}>
          {done} of {s.topics.length} done{hours > 0 && `, about ${Math.round(hours)} hours`}
        </p>
      </div>
    );
  };

  return (
    <>
      {/* Wide screens: a central spine with topics branching left and right */}
      <div className="relative hidden lg:block">
        <div aria-hidden className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 stitch-y text-shapla/70" />
        <div aria-hidden data-spine className="spine-progress absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] rounded-full bg-paddy" />

        <div className="glass-strong relative z-10 mx-auto w-fit rounded-full px-5 py-2 text-[14px] font-semibold text-paddy ring-1 ring-inset ring-paddy">
          Start here
        </div>

        {sections.map((s, i) => {
          // Like a mind map: must-learn topics branch left, extras branch right.
          // A stage with only one kind is split down the middle so both sides carry topics.
          const core = s.topics.filter((t) => topicLevel(t) === "core");
          const extra = s.topics.filter((t) => topicLevel(t) !== "core");
          const half = Math.ceil(s.topics.length / 2);
          const [leftTopics, rightTopics] =
            core.length && extra.length ? [core, extra] : [s.topics.slice(0, half), s.topics.slice(half)];
          const list = (topics: RoadmapTopic[], right: boolean) =>
            topics.length === 0 ? null : (
              <div className={`relative ${right ? "pl-14" : "pr-14"}`}>
                <div aria-hidden className={`absolute top-1/2 w-8 stitch-x text-shapla/70 ${right ? "left-0" : "right-0"}`} />
                <div aria-hidden className={`absolute top-[26px] bottom-[26px] stitch-y text-shapla/70 ${right ? "left-8" : "right-8"}`} />
                <ul className={`space-y-2.5 max-w-[340px] w-full ${right ? "mr-auto" : "ml-auto"}`}>
                  {topics.map((t) => (
                    <li key={t.id} className="relative">
                      <span aria-hidden className={`absolute top-1/2 w-6 stitch-x text-shapla/70 ${right ? "-left-6" : "-right-6"}`} />
                      {renderTopic(t)}
                    </li>
                  ))}
                </ul>
              </div>
            );
          return (
            <section key={s.id} aria-label={s.title} data-reveal className="grid grid-cols-[1fr_300px_1fr] items-center py-10">
              <div>{list(leftTopics, false)}</div>
              <div className="flex flex-col gap-3">
                {renderSection(s, i)}
                {renderProject(s)}
              </div>
              <div>{list(rightTopics, true)}</div>
            </section>
          );
        })}

        {finish && (
          <Link
            href={finish.href}
            className="press relative z-10 mx-auto flex w-fit items-center rounded-full bg-paddy px-6 py-3 text-[15px] font-semibold text-white hover:bg-paddy-deep transition-colors"
          >
            {finish.label}
          </Link>
        )}
      </div>

      {/* Narrow screens: one spine on the left */}
      <div className="relative lg:hidden">
        <div aria-hidden className="absolute left-[11px] top-3 bottom-3 stitch-y text-shapla/70" />
        <div aria-hidden data-spine className="spine-progress absolute left-[11px] top-3 bottom-3 w-[2px] rounded-full bg-paddy" />
        <div className="glass-strong relative z-10 ml-0 w-fit rounded-full px-4 py-1.5 text-[14px] font-semibold text-paddy ring-1 ring-inset ring-paddy">
          Start here
        </div>
        {sections.map((s, i) => (
          <section key={s.id} aria-label={s.title} data-reveal className="relative pl-8 pt-8">
            {renderSection(s, i)}
            <ul className="mt-3 space-y-2">
              {s.topics.map((t) => (
                <li key={t.id} className="relative">
                  <span aria-hidden className="absolute -left-[21px] top-1/2 w-5 stitch-x text-shapla/70" />
                  {renderTopic(t, true)}
                </li>
              ))}
            </ul>
            {s.project && <div className="mt-3">{renderProject(s, true)}</div>}
          </section>
        ))}
        {finish && (
          <div className="pl-8 pt-8">
            <Link
              href={finish.href}
              className="relative z-10 inline-flex items-center rounded-full bg-paddy px-5 py-3 text-[15px] font-semibold text-white"
            >
              {finish.label}
            </Link>
          </div>
        )}
      </div>

      {projectSection?.project && (
        <ProjectDrawer project={projectSection.project} section={projectSection} onClose={() => setProjectFor(null)} />
      )}

      {open && (
        <TopicDrawer
          key="topic-drawer"
          topic={open.topic}
          roadmapSlug={roadmapSlug}
          section={open.section}
          status={statusOf(open.topic)}
          onSetStatus={(st) => onSetStatus(open.topic.id, st)}
          onSaveNote={onSaveNote ? (n) => onSaveNote(open.topic.id, n) : undefined}
          onClose={() => setOpenId(null)}
          onPrev={openIndex > 0 ? () => setOpenId(flat[openIndex - 1].topic.id) : undefined}
          onNext={openIndex < flat.length - 1 ? () => setOpenId(flat[openIndex + 1].topic.id) : undefined}
        />
      )}
    </>
  );
}

export function RoadmapLegend() {
  const items: { label: string; cls: string }[] = [
    { label: "Not started", cls: "bg-white border border-ink/15" },
    { label: "In progress", cls: "bg-[#fbecc4] border border-haldi" },
    { label: "Done", cls: "bg-paddy border border-paddy" },
    { label: "Optional", cls: "bg-white border border-dashed border-ink/40" },
    { label: "Stage project", cls: "bg-white border border-dashed border-shapla/60" },
  ];
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[13.5px] text-ink-soft">
      <li className="flex items-center gap-2">
        <span aria-hidden className="grid h-3.5 w-5 place-items-center rounded border border-ink/15 bg-white">
          <span className="h-1.5 w-1.5 rounded-full bg-paddy" />
        </span>
        Core topic
      </li>
      {items.map((i) => (
        <li key={i.label} className="flex items-center gap-2">
          <span aria-hidden className={`h-3.5 w-5 rounded ${i.cls}`} />
          {i.label}
        </li>
      ))}
    </ul>
  );
}

export function RoadmapProgress({
  total,
  statuses,
  onReset,
}: {
  total: number;
  statuses: Record<string, TopicStatus>;
  onReset?: () => void;
}) {
  const values = Object.values(statuses);
  const done = values.filter((v) => v === "done").length;
  const doing = values.filter((v) => v === "doing").length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="text-[15px] text-ink-soft" aria-live="polite">
          <span className="font-display text-[22px] font-semibold text-ink tabular-nums">{pct}%</span>{" "}
          <span className="tabular-nums">
            {done} of {total} topics done{doing > 0 && `, ${doing} in progress`}
          </span>
        </p>
        {onReset && done + doing > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="text-[14px] font-medium text-ink-muted underline underline-offset-4 hover:text-ink cursor-pointer"
          >
            Reset progress
          </button>
        )}
      </div>
      <div className="relative mt-3 h-2 rounded-full overflow-hidden" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Roadmap progress">
        <div aria-hidden className="absolute inset-x-0 top-1/2 -translate-y-1/2 stitch-x text-ink/20" />
        <div className="absolute inset-y-0 left-0 rounded-full bg-paddy transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
