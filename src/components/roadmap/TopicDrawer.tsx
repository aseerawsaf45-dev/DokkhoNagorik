"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  topicLevel,
  type RoadmapResource,
  type RoadmapSection,
  type RoadmapTopic,
  type StageProject,
  type TopicLevel,
  type TopicStatus,
} from "@/lib/roadmaps";
import Link from "next/link";
import { topicSpeech } from "@/lib/speech";
import { speakingTasksFor } from "@/lib/speaking";
import { writingTasksFor } from "@/lib/writing";
import { ListenButton } from "./ListenButton";
import { ExplainTopic } from "./ExplainTopic";

type Shared = {
  section: RoadmapSection;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
};

type TopicProps = Shared & {
  topic: RoadmapTopic;
  /** Public roadmap the topic belongs to, so the server can read it aloud. */
  roadmapSlug?: string;
  status: TopicStatus;
  onSetStatus: (s: TopicStatus) => void;
  onSaveNote?: (note: string) => void;
};

type ProjectProps = Shared & { project: StageProject };

const options: { value: TopicStatus; label: string }[] = [
  { value: "todo", label: "Not started" },
  { value: "doing", label: "In progress" },
  { value: "done", label: "Done" },
  { value: "skipped", label: "Skip" },
];

export const LEVEL_TEXT: Record<TopicLevel, string> = {
  core: "Core topic",
  recommended: "Recommended",
  optional: "Optional",
};

/** Side panel shell: focus trap, Escape to close, focus restored to the opener. */
function DrawerShell({
  eyebrow,
  children,
  onClose,
  onPrev,
  onNext,
}: {
  eyebrow: string;
  children: ReactNode;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>('button, a[href], textarea, [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      opener?.focus?.();
    };
  }, []);

  // Rendered at the top of the page (a portal): inside an animated section a fixed panel is
  // positioned and layered relative to that section, so the top bar would cover it.
  return createPortal(
    <div className="fixed inset-0 z-[60]">
      <div className="absolute inset-0 bg-ink/25 backdrop-blur-[2px] settle-in" onClick={onClose} aria-hidden />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="topic-title"
        className="glass-strong absolute inset-y-0 right-0 sm:inset-y-3 sm:right-3 w-full max-w-[560px] sm:rounded-[28px] flex flex-col drawer-in bg-field"
      >
        <div className="relative z-[2] flex items-center justify-between gap-4 border-b border-ink/10 px-6 py-4">
          <p className="text-[14px] text-ink-muted truncate">{eyebrow}</p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full hover:bg-ink/5 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative z-[2] flex-1 overflow-y-auto px-6 py-7">{children}</div>

        {(onPrev || onNext) && (
          <div className="relative z-[2] flex items-center justify-between border-t border-ink/10 px-6 py-4">
            <button
              type="button"
              onClick={onPrev}
              disabled={!onPrev}
              className="inline-flex h-10 items-center gap-1 rounded-full px-3 text-[14px] font-medium text-ink-soft hover:bg-ink/5 disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden /> Previous topic
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={!onNext}
              className="inline-flex h-10 items-center gap-1 rounded-full px-3 text-[14px] font-medium text-ink-soft hover:bg-ink/5 disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
            >
              Next topic <ChevronRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

function Checklist({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-8">
      <h3 className="text-[15px] font-semibold">{title}</h3>
      <ul className="mt-3 space-y-2.5">
        {items.map((c) => (
          <li key={c} className="flex gap-2.5 text-[15.5px] leading-relaxed text-ink-soft">
            <Check className="mt-1 h-4 w-4 shrink-0 text-paddy" strokeWidth={2.25} aria-hidden />
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Resources({ items }: { items: RoadmapResource[] }) {
  return (
    <div className="mt-8">
      <h3 className="text-[15px] font-semibold">Free resources</h3>
      <ul className="mt-3 divide-y divide-ink/10 border-y border-ink/10">
        {items.map((r) => (
          <li key={r.url + r.title}>
            <a href={r.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-3.5">
              <span>
                <span className="block text-[15.5px] font-medium group-hover:text-paddy">{r.title}</span>
                <span className="mt-0.5 block text-[13px] text-ink-muted">
                  {r.kind}
                  {r.bangla && ", in Bangla"}
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted group-hover:text-paddy" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TopicDrawer({ topic, roadmapSlug, section, status, onSetStatus, onSaveNote, onClose, onPrev, onNext }: TopicProps) {
  const level = topicLevel(topic);
  const writing = writingTasksFor(topic.id);
  const speaking = speakingTasksFor(topic.id);
  return (
    <DrawerShell eyebrow={section.title} onClose={onClose} onPrev={onPrev} onNext={onNext}>
      <h2 id="topic-title" className="font-display type-semicondensed text-[34px] leading-[1.05] font-semibold text-balance">
        {topic.title}
      </h2>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[14px] text-ink-muted">{[LEVEL_TEXT[level], topic.duration].filter(Boolean).join(", ")}</p>
        {!roadmapSlug && <ListenButton
          text={topicSpeech(topic)}
          src={roadmapSlug ? `/api/listen?roadmap=${encodeURIComponent(roadmapSlug)}&topic=${encodeURIComponent(topic.id)}` : undefined}
        />}
      </div>

      <div
        role="group"
        aria-label="Your progress on this topic"
        className="mt-6 grid grid-cols-4 gap-1 rounded-full bg-white/60 p-1 shadow-[inset_0_1px_2px_rgb(18_38_30/0.08)]"
      >
        {options.map((o) => {
          const active = o.value === status;
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={active}
              onClick={() => onSetStatus(o.value)}
              className={`press h-10 rounded-full whitespace-nowrap text-[12px] sm:text-[13.5px] font-semibold cursor-pointer ${
                active
                  ? o.value === "done"
                    ? "bg-paddy text-white"
                    : o.value === "doing"
                    ? "bg-haldi text-ink"
                    : "bg-ink text-field"
                  : "text-ink-soft hover:bg-white/70"
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>

      <p className="mt-7 text-[17px] leading-[1.65] text-ink-soft">{topic.summary}</p>

      {roadmapSlug && <ExplainTopic key={topic.id} roadmapSlug={roadmapSlug} topicId={topic.id} lesson={topicSpeech(topic)} lessonVoice={topic.voice} />}

      {topic.concepts && topic.concepts.length > 0 && (
        <div className="mt-8">
          <h3 className="text-[15px] font-semibold">Key concepts</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {topic.concepts.map((c) => (
              <li key={c} className="rounded-full bg-white/70 px-3 py-1.5 text-[14px] text-ink">
                {c}
              </li>
            ))}
          </ul>
        </div>
      )}

      {topic.checks && topic.checks.length > 0 && <Checklist title="You're ready when you can" items={topic.checks} />}

      {writing.length > 0 && (
        <div className="mt-8">
          <h3 className="text-[15px] font-semibold">Write it yourself</h3>
          <p className="mt-1 text-[14px] text-ink-soft">Write a real message and AI shows you what to fix.</p>
          <ul className="mt-3 space-y-2">
            {writing.map((t) => (
              <li key={t.id}>
                <Link href={`/learner/writing?task=${t.id}`} className="flex min-h-11 items-center justify-between gap-3 rounded-2xl bg-paddy-wash px-4 py-2.5 text-[15px] font-medium text-paddy-deep hover:ring-1 hover:ring-paddy/40">
                  {t.title}
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {speaking.length > 0 && (
        <div className="mt-8">
          <h3 className="text-[15px] font-semibold">Say it yourself</h3>
          <p className="mt-1 text-[14px] text-ink-soft">Record a short answer to a client and AI shows you what to fix.</p>
          <ul className="mt-3 space-y-2">
            {speaking.map((t) => (
              <li key={t.id}>
                <Link href={`/learner/speaking?task=${t.id}`} className="flex min-h-11 items-center justify-between gap-3 rounded-2xl bg-paddy-wash px-4 py-2.5 text-[15px] font-medium text-paddy-deep hover:ring-1 hover:ring-paddy/40">
                  {t.title}
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {topic.resources && topic.resources.length > 0 && <Resources items={topic.resources} />}

      {onSaveNote && <NoteEditor key={topic.id} initial={topic.notes ?? ""} onSave={onSaveNote} />}
    </DrawerShell>
  );
}

export function ProjectDrawer({ project, section, onClose }: ProjectProps) {
  return (
    <DrawerShell eyebrow={`${section.title}, stage project`} onClose={onClose}>
      <h2 id="topic-title" className="font-display type-semicondensed text-[34px] leading-[1.05] font-semibold text-balance">
        {project.title}
      </h2>
      <p className="mt-2 text-[14px] text-ink-muted">Hands-on project, about {project.duration}</p>
      <p className="mt-7 text-[17px] leading-[1.65] text-ink-soft">{project.brief}</p>
      <Checklist title="What to hand in" items={project.deliverables} />
      <p className="mt-8 rounded-2xl bg-white/60 px-4 py-3.5 text-[14.5px] leading-relaxed text-ink-soft">
        Build it after the topics in this stage. Publish it as a case study from your portfolio when it&apos;s done, so
        employers and clients can see the work.
      </p>
    </DrawerShell>
  );
}

function NoteEditor({ initial, onSave }: { initial: string; onSave: (note: string) => void }) {
  const [draft, setDraft] = useState(initial);
  const [saved, setSaved] = useState(false);
  return (
    <div className="mt-8">
      <label htmlFor="topic-note" className="text-[15px] font-semibold">
        Your notes
      </label>
      <p className="text-[13.5px] text-ink-muted mt-1">Links to your work, what clicked, what to revisit.</p>
      <textarea
        id="topic-note"
        rows={4}
        value={draft}
        onChange={(e) => {
          setDraft(e.target.value);
          setSaved(false);
        }}
        className="mt-3 w-full rounded-xl bg-white px-4 py-3 text-[15px] ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy"
      />
      <div className="mt-3 flex items-center gap-3">
        <button
          type="button"
          onClick={() => {
            onSave(draft);
            setSaved(true);
          }}
          className="h-10 rounded-full bg-ink px-5 text-[14px] font-semibold text-field cursor-pointer"
        >
          Save note
        </button>
        {saved && (
          <span className="text-[14px] text-paddy" role="status">
            Note saved
          </span>
        )}
      </div>
    </div>
  );
}
