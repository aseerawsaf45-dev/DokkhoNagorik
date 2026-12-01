"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { RoadmapSection, RoadmapTopic, TopicStatus } from "@/lib/roadmaps";

type Props = {
  topic: RoadmapTopic;
  section: RoadmapSection;
  status: TopicStatus;
  onSetStatus: (s: TopicStatus) => void;
  onSaveNote?: (note: string) => void;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
};

const options: { value: TopicStatus; label: string }[] = [
  { value: "todo", label: "Not started" },
  { value: "doing", label: "In progress" },
  { value: "done", label: "Done" },
  { value: "skipped", label: "Skip" },
];

export function TopicDrawer({ topic, section, status, onSetStatus, onSaveNote, onClose, onPrev, onNext }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  // Focus management and Escape to close; restore focus to the opener afterwards.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], textarea, [tabindex]:not([tabindex="-1"])'
        );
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

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-ink/25 backdrop-blur-[2px] settle-in" onClick={onClose} aria-hidden />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="topic-title"
        className="glass-strong absolute inset-y-0 right-0 sm:inset-y-3 sm:right-3 w-full max-w-[520px] sm:rounded-[28px] flex flex-col drawer-in"
      >
        <div className="relative z-[2] flex items-center justify-between gap-4 border-b border-ink/10 px-6 py-4">
          <p className="text-[14px] text-ink-muted truncate">{section.title}</p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close topic"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full hover:bg-ink/5 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative z-[2] flex-1 overflow-y-auto px-6 py-7">
          <h2 id="topic-title" className="font-display type-semicondensed text-[34px] leading-[1.05] font-semibold text-balance">
            {topic.title}
          </h2>
          <p className="mt-2 text-[14px] text-ink-muted">
            {[topic.duration, topic.optional ? "Optional" : null].filter(Boolean).join(", ")}
          </p>

          <div role="group" aria-label="Your progress on this topic" className="mt-6 grid grid-cols-4 gap-1 rounded-full bg-white/60 p-1 shadow-[inset_0_1px_2px_rgb(18_38_30/0.08)]">
            {options.map((o) => {
              const active = o.value === status;
              return (
                <button
                  key={o.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSetStatus(o.value)}
                  className={`press h-10 rounded-full text-[13.5px] font-semibold cursor-pointer ${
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

          {topic.resources && topic.resources.length > 0 && (
            <div className="mt-8">
              <h3 className="text-[15px] font-semibold">Free resources</h3>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {topic.resources.map((r) => (
                  <li key={r.url}>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-3.5"
                    >
                      <span>
                        <span className="block text-[15.5px] font-medium group-hover:text-paddy">{r.title}</span>
                        <span className="block text-[13px] text-ink-muted mt-0.5">{r.kind}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted group-hover:text-paddy" aria-hidden />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {onSaveNote && <NoteEditor key={topic.id} initial={topic.notes ?? ""} onSave={onSaveNote} />}
        </div>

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
      </div>
    </div>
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
        className="mt-3 w-full rounded-xl bg-white px-4 py-3 text-[15px] ring-1 ring-inset ring-line focus:outline-none focus:ring-2 focus:ring-paddy"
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
