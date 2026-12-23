"use client";

import { Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Circle, ImagePlus, Loader2, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { logActivity } from "@/lib/engagement";
import { fieldOf } from "@/lib/field";
import { MAX_IMAGE, MAX_IMAGES, MAX_WORK, MIN_WORK, readJourney, saveTask, stageKey, stageProofs, type SavedTask, type TaskFeedback } from "@/lib/journey";
import { mockStore } from "@/lib/mockStore";
import { customPart, isCustom } from "@/lib/roadmaps/custom";
import { getPublicRoadmap, type PublicRoadmap, type RoadmapSection } from "@/lib/roadmaps";

const subscribeNoop = () => () => {};
const card = "rounded-[20px] bg-white ring-1 ring-ink/10";
const h1 = "font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] leading-[1.05] font-semibold";
const h2 = "font-display type-semicondensed text-[22px] leading-tight font-semibold";
const primary = "press inline-flex h-11 items-center justify-center gap-2 rounded-full bg-paddy px-5 text-[15px] font-semibold text-white hover:bg-paddy-deep disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed";

const Loading = () => <div className="h-96 max-w-5xl rounded-[20px] bg-ink/5" aria-busy="true" aria-label="Loading" />;

export default function PracticePage() {
  return (
    <Suspense fallback={<Loading />}>
      <Practice />
    </Suspense>
  );
}

function Practice() {
  const { currentUser } = useApp();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const stage = useSearchParams().get("stage");
  if (!isClient || !currentUser) return <Loading />;
  const roadmap = getPublicRoadmap(fieldOf(mockStore.getLearnerProfile(currentUser.id)).slug)!;
  const section = roadmap.sections.find((s) => s.id === stage && s.project);
  if (section) return <TaskDesk key={`${currentUser.id}-${section.id}`} userId={currentUser.id} roadmap={roadmap} section={section} />;
  return <TaskList userId={currentUser.id} roadmap={roadmap} />;
}

function TaskList({ userId, roadmap }: { userId: string; roadmap: PublicRoadmap }) {
  const proofs = stageProofs(userId, roadmap);
  const proven = proofs.filter((p) => p.quiz && p.task).length;
  const mark = (done: boolean, label: string) => (
    <span className={`inline-flex items-center gap-1 ${done ? "font-medium text-paddy-deep" : "text-ink-muted"}`}>
      {done ? <Check className="h-3.5 w-3.5" aria-hidden /> : <Circle className="h-3.5 w-3.5" aria-hidden />}
      {label} {done ? "passed" : "not passed yet"}
    </span>
  );
  return (
    <div className="max-w-5xl pb-16 text-ink">
      <p className="text-[14px] font-medium text-paddy">{roadmap.title}</p>
      <h1 className={`${h1} mt-1`}>Real tasks</h1>
      <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
        Each stage of your roadmap ends with something to make. Show your work and the AI checks it against the brief. Pass the task and the stage quiz to prove the stage.
      </p>
      <p className="mt-2 text-[14px] text-ink-muted tabular-nums">
        {proven} of {proofs.length} stages proven
      </p>
      <ol className={`${card} mt-6 divide-y divide-ink/10 overflow-hidden`}>
        {proofs.map((p, i) => (
          <li key={p.key} className="p-5">
            <p className="text-[13.5px] text-ink-muted">
              Stage {i + 1}: {p.section.title}
            </p>
            <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <h2 className="text-[17px] font-semibold">{p.section.project?.title ?? "No task for this stage"}</h2>
                <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[13.5px]">
                  {p.section.project && mark(p.task, "Task")}
                  {mark(p.quiz, "Quiz")}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                {!p.quiz && (
                  <Link href={`/learner/assessments?stage=${p.section.id}#ai-quiz-title`} className="inline-flex h-11 items-center rounded-full px-4 text-[14px] font-semibold ring-1 ring-inset ring-ink/20 hover:ring-ink/40">
                    Take the quiz
                  </Link>
                )}
                {p.section.project && (
                  <Link href={`/learner/practice?stage=${p.section.id}`} className={p.task ? "inline-flex h-11 items-center rounded-full px-4 text-[14px] font-semibold ring-1 ring-inset ring-ink/20 hover:ring-ink/40" : primary}>
                    {p.task ? "See your work" : "Open the task"}
                  </Link>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

type Picture = { name: string; mime: string; data: string };

/** Makes a picture small enough to send: at most 1,400 px, as a JPG. */
async function shrink(file: File): Promise<Picture> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1400 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff"; // see-through pictures would turn black
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const data = canvas.toDataURL("image/jpeg", 0.82).split(",")[1] ?? "";
  if (!data || data.length > MAX_IMAGE) throw new Error("Too large");
  return { name: file.name, mime: "image/jpeg", data };
}

function TaskDesk({ userId, roadmap, section }: { userId: string; roadmap: PublicRoadmap; section: RoadmapSection }) {
  const project = section.project!;
  const key = stageKey(roadmap.slug, section.id);
  const [t, setT] = useState<SavedTask>(() => readJourney(userId).tasks[key] ?? { text: "", tries: 0 });
  const [pictures, setPictures] = useState<Picture[]>([]);
  const [lang, setLang] = useState<"bn" | "en">(t.feedback?.lang ?? "bn");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const result = useRef<HTMLElement>(null);
  const alive = useRef(true);
  const latest = useRef(t);

  useEffect(() => {
    alive.current = true;
    window.scrollTo(0, 0);
    return () => {
      alive.current = false;
    };
  }, []);

  const save = (next: SavedTask) => {
    latest.current = next;
    setT(next);
    saveTask(userId, key, next);
  };

  const add = async (files: FileList | null) => {
    if (!files?.length) return;
    setError("");
    const room = MAX_IMAGES - pictures.length;
    if (files.length > room) setError(`You can add up to ${MAX_IMAGES} pictures.`);
    const done = await Promise.allSettled([...files].slice(0, room).map(shrink));
    if (!alive.current) return;
    if (done.some((d) => d.status === "rejected")) setError("One of the pictures couldn't be opened. Try a JPG or PNG.");
    setPictures((p) => [...p, ...done.flatMap((d) => (d.status === "fulfilled" ? [d.value] : []))].slice(0, MAX_IMAGES));
  };

  const review = async () => {
    if (busy) return;
    const text = t.text.trim();
    if (text.length < MIN_WORK && !pictures.length) {
      setError("Paste your work or add a picture of it first.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/task-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...customPart(roadmap.slug), roadmap: roadmap.slug, section: section.id, text, images: pictures.map(({ mime, data }) => ({ mime, data })), lang }),
      });
      const d = (await res.json()) as { status: string; message?: string; feedback?: TaskFeedback };
      if (!alive.current) return;
      if (d.status !== "ok" || !d.feedback) {
        setError(d.message ?? "The AI couldn't review this right now. Try again.");
        return;
      }
      const now = latest.current; // the learner may have kept typing
      save({ ...now, feedback: d.feedback, tries: now.tries + 1, passed: now.passed || d.feedback.passed });
      logActivity(userId);
      setTimeout(() => result.current?.focus(), 50);
    } catch {
      if (alive.current) setError("Couldn't connect. Your text is saved. Check your internet and try again.");
    } finally {
      if (alive.current) setBusy(false);
    }
  };

  const f = t.feedback;
  const quizDone = stageProofs(userId, roadmap).find((p) => p.key === key)?.quiz;

  return (
    <div className="max-w-5xl pb-16 text-ink">
      <Link href="/learner/practice" className="inline-flex min-h-10 items-center gap-1.5 text-[14px] font-medium text-paddy hover:underline">
        <ArrowLeft className="h-4 w-4" aria-hidden /> All tasks
      </Link>
      <p className="mt-2 text-[14px] text-ink-muted">
        {roadmap.title}, stage {roadmap.sections.indexOf(section) + 1}: {section.title}
      </p>
      <h1 className={`${h1} mt-1`}>{project.title}</h1>
      <p className="mt-3 max-w-[68ch] text-[16px] leading-relaxed text-ink-soft">{project.brief}</p>

      <div className="mt-6 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <aside className="lg:order-last">
          <section className={`${card} p-5`} aria-labelledby="deliver-h">
            <h2 id="deliver-h" className="text-[15px] font-semibold">
              What to hand in
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14.5px] leading-snug text-ink-soft marker:text-paddy">
              {project.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <p className="mt-3 text-[13.5px] text-ink-muted">Usually takes {project.duration}.</p>
            <Link href={isCustom(roadmap.slug) ? "/learner/roadmap" : `/roadmaps/${roadmap.slug}`} className="mt-2 inline-flex min-h-10 items-center text-[14px] font-medium text-paddy hover:underline">
              Lessons for this stage
            </Link>
          </section>
        </aside>

        <div className="min-w-0 space-y-5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void review();
            }}
            className={`${card} p-5`}
          >
            <label htmlFor="work" className="text-[15px] font-semibold">
              Your work
            </label>
            <p className="mt-1 text-[14px] text-ink-muted">
              Paste the work itself, not a description. For designs, videos and files, add screenshots. The AI can&apos;t open links.
            </p>
            <textarea
              id="work"
              rows={10}
              value={t.text}
              maxLength={MAX_WORK}
              onChange={(e) => save({ ...t, text: e.target.value })}
              className="mt-3 w-full resize-y rounded-xl bg-white p-4 text-[16px] leading-relaxed ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy"
            />
            {pictures.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-3" aria-label="Pictures added">
                {pictures.map((p, i) => (
                  <li key={i} className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element -- the learner's own picture, in memory only */}
                    <img src={`data:${p.mime};base64,${p.data}`} alt={p.name} className="h-24 w-24 rounded-xl object-cover ring-1 ring-ink/15" />
                    <button
                      type="button"
                      onClick={() => setPictures((x) => x.filter((_, k) => k !== i))}
                      aria-label={`Remove ${p.name}`}
                      className="absolute -right-2 -top-2 grid h-7 w-7 cursor-pointer place-items-center rounded-full bg-ink text-field before:absolute before:-inset-2"
                    >
                      <X className="h-4 w-4" aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {pictures.length < MAX_IMAGES && (
              <label className="mt-3 inline-flex h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-[14px] font-medium ring-1 ring-inset ring-ink/20 hover:ring-ink/40 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-paddy">
                <ImagePlus className="h-4 w-4" aria-hidden /> Add pictures (up to {MAX_IMAGES})
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="sr-only"
                  onChange={(e) => {
                    void add(e.target.files);
                    e.target.value = "";
                  }}
                />
              </label>
            )}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-4">
              <div role="group" aria-label="Language of the review" className="flex rounded-full bg-field p-1">
                {(["bn", "en"] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    lang={l}
                    aria-pressed={lang === l}
                    onClick={() => setLang(l)}
                    className={`h-9 cursor-pointer rounded-full px-4 text-[14px] font-medium ${lang === l ? "bg-ink text-field" : "text-ink-soft hover:text-ink"}`}
                  >
                    {l === "bn" ? "বাংলায় বুঝাও" : "In English"}
                  </button>
                ))}
              </div>
              <button type="submit" disabled={busy} className={primary}>
                {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
                {busy ? "Reviewing…" : f ? "Review again" : "Review my work"}
              </button>
            </div>
            {error && (
              <p role="alert" className="mt-3 text-[14px] font-medium text-red-600">
                {error}
              </p>
            )}
            <p className="mt-3 text-[13px] text-ink-muted">Your work goes to Google&apos;s AI for the review. Your text is saved with your account. Pictures aren&apos;t saved, so add them again if you come back.</p>
          </form>

          {f && (
            <section ref={result} tabIndex={-1} aria-labelledby="review-h" className={`${card} scroll-mt-20 space-y-6 p-5 outline-none! sm:p-6`}>
              <div>
                <h2 id="review-h" className={h2}>
                  {f.passed ? "Task passed" : `${f.items.filter((x) => x.met).length} of ${f.items.length} parts done`}{" "}
                  <span lang="bn" className="text-[17px] font-medium text-paddy">
                    {f.passed ? "কাজটি পাস হয়েছে" : "আর একটু বাকি"}
                  </span>
                </h2>
                {!f.passed && t.passed && <p className="mt-1 text-[13.5px] text-ink-muted">You passed this task earlier. That still counts.</p>}
                {f.good && (
                  <p lang={f.lang} className="mt-2 text-[15.5px] leading-relaxed text-ink-soft">
                    {f.good}
                  </p>
                )}
              </div>
              <ul className="space-y-2.5">
                {f.items.map((x) => (
                  <li key={x.text} className="flex gap-2.5 text-[14.5px] leading-snug">
                    {x.met ? <Check className="mt-0.5 h-4 w-4 shrink-0 text-paddy" aria-label="Done" /> : <Circle className="mt-0.5 h-4 w-4 shrink-0 text-shapla" aria-label="Missing" />}
                    <span>
                      {x.text}
                      {x.note && (
                        <span lang={f.lang} className="mt-0.5 block text-ink-soft">
                          {x.note}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              {f.improve.length > 0 && (
                <div>
                  <h3 className="text-[15px] font-semibold">Make it better</h3>
                  <ul lang={f.lang} className="mt-2 list-disc space-y-1.5 pl-5 text-[14.5px] leading-relaxed text-ink-soft marker:text-paddy">
                    {f.improve.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              )}
              <p className="text-[13px] text-ink-muted">Reviewed by AI, which can make mistakes.</p>
            </section>
          )}
          {t.passed && (
            <div className="flex flex-wrap gap-3">
              <Link href={quizDone ? "/learner/practice" : `/learner/assessments?stage=${section.id}#ai-quiz-title`} className={primary}>
                {quizDone ? "See your stages" : "Take the stage quiz"} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/learner/portfolio" className="inline-flex h-11 items-center rounded-full px-4 text-[14px] font-semibold ring-1 ring-inset ring-ink/20 hover:ring-ink/40">
                Add it to your portfolio
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
