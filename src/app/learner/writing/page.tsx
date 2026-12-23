"use client";

import { Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Circle, Copy, Loader2, PenLine } from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  getWritingTask,
  MAX_TEXT,
  MIN_TEXT,
  OWN,
  readWriting,
  VERDICT_TEXT,
  WRITING_STAGES,
  WRITING_TASKS,
  writeWriting,
  type SavedWriting,
  type WritingFeedback,
  type WritingState,
} from "@/lib/writing";

const subscribeNoop = () => () => {};
const card = "rounded-[20px] bg-white ring-1 ring-ink/10";
const h1 = "font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] leading-[1.05] font-semibold";
const h2 = "font-display type-semicondensed text-[22px] leading-tight font-semibold";
const primary = "press inline-flex h-11 items-center justify-center gap-2 rounded-full bg-paddy px-5 text-[15px] font-semibold text-white hover:bg-paddy-deep disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed";
const quiet = "press inline-flex h-10 items-center justify-center gap-2 rounded-full px-4 text-[14px] font-medium ring-1 ring-inset ring-ink/20 hover:ring-ink/40 cursor-pointer";
const countWords = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

const Loading = () => <div className="h-96 max-w-5xl rounded-[20px] bg-ink/5" aria-busy="true" aria-label="Loading" />;

export default function WritingPage() {
  return (
    <Suspense fallback={<Loading />}>
      <Writing />
    </Suspense>
  );
}

function Writing() {
  const { currentUser } = useApp();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const id = useSearchParams().get("task") ?? "";
  if (!isClient || !currentUser) return <Loading />;
  if (id === OWN || getWritingTask(id)) return <Desk key={`${currentUser.id}-${id}`} userId={currentUser.id} id={id} />;
  return <TaskList saved={readWriting(currentUser.id)} />;
}

function TaskList({ saved }: { saved: WritingState }) {
  const ready = WRITING_TASKS.filter((t) => saved[t.id]?.ready).length;
  return (
    <div className="max-w-5xl pb-16 text-ink">
      <h1 className={h1}>Writing practice</h1>
      <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
        Learn to write to clients and employers in English. Read a short example, write your own, and see what to fix, in Bangla or English.
      </p>
      <p className="mt-2 text-[14px] text-ink-muted tabular-nums">
        {ready} of {WRITING_TASKS.length} ready to send
      </p>

      <Link href={`/learner/writing?task=${OWN}`} className="group mt-6 flex items-center gap-4 rounded-[20px] bg-paddy-wash p-5 ring-1 ring-paddy/20 hover:ring-paddy/50">
        <PenLine className="h-5 w-5 shrink-0 text-paddy" aria-hidden />
        <span className="flex-1">
          <span className="block text-[16px] font-semibold">Check a message you need to send</span>
          <span className="mt-0.5 block text-[14px] text-ink-soft">Paste your own email or reply and fix it before it goes out.</span>
        </span>
        <ArrowRight className="h-5 w-5 shrink-0 text-paddy transition-transform group-hover:translate-x-1" aria-hidden />
      </Link>

      {WRITING_STAGES.map((s, n) => (
        <section key={s.id} aria-labelledby={`stage-${s.id}`} className="mt-10">
          <h2 id={`stage-${s.id}`} className={h2}>
            {n + 1}. {s.title}{" "}
            <span lang="bn" className="text-[17px] font-medium text-paddy">
              {s.bn}
            </span>
          </h2>
          <p className="mt-1 text-[14.5px] text-ink-soft">{s.line}</p>
          <ul className={`${card} mt-4 divide-y divide-ink/10 overflow-hidden`}>
            {s.tasks.map((t) => {
              const w = saved[t.id];
              return (
                <li key={t.id}>
                  <Link href={`/learner/writing?task=${t.id}`} className="flex min-h-16 items-center gap-4 px-5 py-3 hover:bg-field">
                    {w?.ready ? <Check className="h-5 w-5 shrink-0 text-paddy" aria-hidden /> : <Circle className="h-5 w-5 shrink-0 text-ink/25" aria-hidden />}
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15.5px] font-medium">{t.title}</span>
                      <span lang="bn" className="block text-[14px] text-ink-muted">
                        {t.bn}
                      </span>
                    </span>
                    <span className="shrink-0 text-[13px] text-ink-muted">{w?.ready ? "Ready" : w?.text ? "Started" : ""}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Desk({ userId, id }: { userId: string; id: string }) {
  const task = getWritingTask(id);
  const [w, setW] = useState<SavedWriting>(() => readWriting(userId)[id] ?? { text: "", tries: 0 });
  const [lang, setLang] = useState<"bn" | "en">(w.feedback?.lang ?? "bn");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [rewriting, setRewriting] = useState(false);
  const result = useRef<HTMLElement>(null);
  const alive = useRef(true);
  const latest = useRef(w);

  const save = (next: SavedWriting) => {
    latest.current = next;
    setW(next);
    writeWriting(userId, { ...readWriting(userId), [id]: next });
  };

  useEffect(() => {
    alive.current = true;
    window.scrollTo(0, 0);
    return () => {
      alive.current = false;
    };
  }, []);

  const at = WRITING_TASKS.findIndex((t) => t.id === id);
  const next = task ? WRITING_TASKS[at + 1] : undefined;
  const words = countWords(w.text);

  const check = async () => {
    const text = w.text.trim();
    if (busy || rewriting) return;
    if (text.length < MIN_TEXT) {
      setError("Write a few sentences first.");
      return;
    }
    setBusy(true);
    setError("");
    const post = (rewrite: boolean) =>
      fetch("/api/writing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: id, text, lang, about: w.about, rewrite }),
      }).then((r) => r.json() as Promise<{ status: string; message?: string; feedback?: WritingFeedback; improved?: string }>);
    setRewriting(true);
    const better = post(true).then((d) => (d.status === "ok" ? d.improved : undefined), () => undefined);
    void better.then(() => alive.current && setRewriting(false));
    try {
      const d = await post(false);
      if (!alive.current) return;
      if (d.status !== "ok" || !d.feedback) {
        setError(d.message ?? "The AI couldn't check this right now. Try again.");
        return;
      }
      const now = latest.current; // the learner may have kept typing
      save({ ...now, checked: text, feedback: d.feedback, tries: now.tries + 1, ready: now.ready || d.feedback.verdict === "ready" });
      setTimeout(() => result.current?.focus(), 50);
      void better.then((improved) => {
        const cur = latest.current;
        if (improved && alive.current && cur.feedback && cur.checked === text) save({ ...cur, feedback: { ...cur.feedback, improved } });
      });
    } catch {
      if (alive.current) setError("Couldn't connect. Your text is saved. Check your internet and try again.");
    } finally {
      if (alive.current) setBusy(false);
    }
  };

  return (
    <div className="max-w-5xl pb-16 text-ink">
      <Link href="/learner/writing" className="inline-flex min-h-10 items-center gap-1.5 text-[14px] font-medium text-paddy hover:underline">
        <ArrowLeft className="h-4 w-4" aria-hidden /> All writing tasks
      </Link>
      <h1 className={`${h1} mt-2`}>{task?.title ?? "Check a message you need to send"}</h1>
      {task && (
        <p lang="bn" className="mt-1 text-[17px] text-paddy">
          {task.bn}
        </p>
      )}
      <p className="mt-3 max-w-[68ch] text-[16px] leading-relaxed text-ink-soft">
        {task?.situation ?? "Paste an email, proposal or reply you wrote. Leave out passwords, bank details and private information about other people."}
      </p>

      {task?.incoming && (
            <figure className={`${card} mt-5 p-5`}>
              <figcaption className="text-[13.5px] font-medium text-ink-muted">{task.incoming.from}</figcaption>
              <blockquote className="mt-2 text-[15.5px] leading-relaxed">{task.incoming.text}</blockquote>
            </figure>
          )}

      <div className="mt-6 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void check();
            }}
            className={`${card} p-5`}
          >
            {!task && (
              <div className="mb-4">
                <label htmlFor="about" className="text-[15px] font-semibold">
                  Who is it for, and what do you want?
                </label>
                <input
                  id="about"
                  value={w.about ?? ""}
                  maxLength={300}
                  onChange={(e) => save({ ...w, about: e.target.value })}
                  placeholder="A client in the UK. I want to move our call to Friday."
                  className="mt-2 h-11 w-full rounded-xl bg-white px-4 text-[15px] ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy"
                />
              </div>
            )}
            <label htmlFor="text" className="text-[15px] font-semibold">
              Your message
            </label>
            <p className="mt-1 text-[14px] text-ink-muted">
              Write in English. If you get stuck, write that part in Bangla and you&apos;ll see how to say it.
            </p>
            <textarea
              id="text"
              rows={11}
              value={w.text}
              maxLength={MAX_TEXT}
              onChange={(e) => save({ ...w, text: e.target.value })}
              className="mt-3 w-full resize-y rounded-xl bg-white p-4 text-[16px] leading-relaxed ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy"
            />
            <p className="mt-1 text-[13px] text-ink-muted tabular-nums">
              {words} {words === 1 ? "word" : "words"}
              {task ? `. Aim for ${task.words[0]} to ${task.words[1]}.` : ""}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div role="group" aria-label="Language of the feedback" className="flex rounded-full bg-field p-1">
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
              <button type="submit" disabled={busy || rewriting} className={primary}>
                {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
                {busy ? "Checking…" : w.feedback ? "Check again" : "Check my writing"}
              </button>
            </div>
            {error && (
              <p role="alert" className="mt-3 text-[14px] font-medium text-red-600">
                {error}
              </p>
            )}
          </form>

          {w.feedback && <Result ref={result} f={w.feedback} changed={w.checked !== w.text.trim()} rewriting={rewriting} />}
          {w.ready && next && (
            <Link href={`/learner/writing?task=${next.id}`} className={primary}>
              Next: {next.title} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          )}
        </div>

        {task && (
          <aside className="order-first space-y-5 lg:order-last">
            <section className={`${card} p-5`} aria-labelledby="shape-h">
              <h2 id="shape-h" className="text-[15px] font-semibold">
                Put it in this order
              </h2>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[14.5px] leading-snug text-ink-soft marker:text-paddy">
                {task.shape.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
            </section>
            <section className={`${card} p-5`} aria-labelledby="phrases-h">
              <h2 id="phrases-h" className="text-[15px] font-semibold">
                Useful phrases
              </h2>
              <ul className="mt-3 space-y-2 text-[14.5px] leading-snug text-ink-soft">
                {task.phrases.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </section>
            <details className={`${card} group p-5`}>
              <summary className="cursor-pointer text-[15px] font-semibold">See a good example</summary>
              <p className="mt-3 whitespace-pre-line text-[14.5px] leading-relaxed text-ink-soft">{task.example}</p>
            </details>
          </aside>
        )}
      </div>
    </div>
  );
}

function Result({ f, changed, rewriting, ref }: { f: WritingFeedback; changed: boolean; rewriting: boolean; ref: React.Ref<HTMLElement> }) {
  const [copied, setCopied] = useState(false);
  const v = VERDICT_TEXT[f.verdict];
  const missing = f.points.filter((p) => !p.met);
  return (
    <section ref={ref} tabIndex={-1} aria-labelledby="result-h" className={`${card} scroll-mt-20 space-y-6 p-5 outline-none! sm:p-6`}>
      <div>
        <h2 id="result-h" className={h2}>
          {v.title}{" "}
          <span lang="bn" className="text-[17px] font-medium text-paddy">
            {v.bn}
          </span>
        </h2>
        {changed && <p className="mt-1 text-[13.5px] text-ink-muted">You&apos;ve changed your message since this check.</p>}
        {f.good && (
          <p lang={f.lang} className="mt-2 text-[15.5px] leading-relaxed text-ink-soft">
            {f.good}
          </p>
        )}
      </div>

      <div>
        <h3 className="text-[15px] font-semibold">
          {missing.length ? `Does it do the job? ${f.points.length - missing.length} of ${f.points.length}` : "It does everything it should"}
        </h3>
        <ul className="mt-3 space-y-2.5">
          {f.points.map((p) => (
            <li key={p.text} className="flex gap-2.5 text-[14.5px] leading-snug">
              {p.met ? <Check className="mt-0.5 h-4 w-4 shrink-0 text-paddy" aria-label="Done" /> : <Circle className="mt-0.5 h-4 w-4 shrink-0 text-shapla" aria-label="Missing" />}
              <span>
                {p.text}
                {p.note && (
                  <span lang={f.lang} className="mt-0.5 block text-ink-soft">
                    {p.note}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {f.fixes.length > 0 && (
        <div>
          <h3 className="text-[15px] font-semibold">Fix these</h3>
          <ul className="mt-3 divide-y divide-ink/10">
            {f.fixes.map((x, i) => (
              <li key={i} className="py-3 text-[15px] leading-relaxed first:pt-0 last:pb-0">
                <p>
                  <del className="text-ink-muted decoration-shapla">{x.wrong}</del>
                </p>
                <p className="font-medium text-paddy-deep">{x.better}</p>
                <p lang={f.lang} className="mt-0.5 text-[14px] text-ink-soft">
                  {x.why}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {f.next && (
        <div>
          <h3 className="text-[15px] font-semibold">Practise next</h3>
          <p lang={f.lang} className="mt-1 text-[14.5px] leading-relaxed text-ink-soft">
            {f.next}
          </p>
        </div>
      )}

      {!f.improved && (
        <p aria-live="polite" className="flex items-center gap-2 text-[14.5px] text-ink-muted">
          {rewriting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Writing a better version of your message…
            </>
          ) : (
            "A better version couldn't be written this time. Your corrections are above."
          )}
        </p>
      )}
      {f.improved && <details>
        <summary className="cursor-pointer text-[15px] font-semibold">See your message written better</summary>
        <p className="mt-2 text-[13.5px] text-ink-muted">Try fixing yours first. Fill in anything in [brackets] yourself, and check that you agree with every promise in it.</p>
        <p className="mt-3 whitespace-pre-line rounded-xl bg-field p-4 text-[15px] leading-relaxed">{f.improved}</p>
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard?.writeText(f.improved ?? "").then(() => setCopied(true), () => {});
          }}
          className={`${quiet} mt-3`}
        >
          <Copy className="h-4 w-4" aria-hidden /> <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </details>}
      <p className="text-[13px] text-ink-muted">Checked by AI, which can make mistakes. Read your message once more before you send it.</p>
    </section>
  );
}
