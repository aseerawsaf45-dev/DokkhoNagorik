"use client";

import { Fragment, useEffect, useEffectEvent, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Award, Check, ChevronLeft, ChevronRight, Clock, FileText, ListChecks, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { fieldOf } from "@/lib/field";
import {
  TRACK_LABEL,
  getAttempt,
  getAttempts,
  getCertificates,
  getQuestions,
  getSchedule,
  submitAttempt,
  trackFor,
  useEngagementVersion,
  type AssessmentWindow,
  type Certificate,
  type TrackKey,
} from "@/lib/engagement";
import type { BankQuestion } from "@/lib/questionBank";
import { AiQuiz } from "@/components/learner/AiQuiz";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const noopSubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

type Attempt = ReturnType<typeof getAttempts>[number];
type Session = { assessment: AssessmentWindow; practice: boolean; startedAt: number };
type Outcome = {
  assessment: AssessmentWindow;
  practice: boolean;
  timedOut: boolean;
  questions: BankQuestion[];
  answers: number[];
  correct: number;
  total: number;
  rating: number;
};

const shortDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
const longDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
const monthLabel = (month: string) => {
  const [y, m] = month.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
};
const fmtRating = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

/** "quiz-2026-W49-frontend" -> "Weekly quiz, 2026 week 49"; "exam-2026-12-a-frontend" -> "Monthly exam 1, December 2026" */
function titleFor(assessmentId: string) {
  const quiz = /^quiz-(\d{4})-W(\d{2})-/.exec(assessmentId);
  if (quiz) return `Weekly quiz, ${quiz[1]} week ${Number(quiz[2])}`;
  const exam = /^exam-(\d{4}-\d{2})-([ab])-/.exec(assessmentId);
  if (exam) return `Monthly exam ${exam[2] === "a" ? 1 : 2}, ${monthLabel(exam[1])}`;
  return assessmentId;
}

const monthOf = (examId: string) => examId.slice("exam-".length, "exam-".length + 7);

/** When the next monthly exam opens, looking into next month if this month's are done. */
function nextExamOpening(track: TrackKey): AssessmentWindow | null {
  const now = new Date();
  const upcoming = getSchedule(track, now).find((w) => w.kind === "monthly-exam" && w.status === "upcoming");
  if (upcoming) return upcoming;
  const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1, 12);
  return getSchedule(track, nextMonth).find((w) => w.kind === "monthly-exam") ?? null;
}

/** Assessments the learner can practise: anything in this period that is not open, plus last week's quiz. */
function practiceOptions(track: TrackKey, schedule: AssessmentWindow[]) {
  const lastWeek = new Date();
  lastWeek.setDate(lastWeek.getDate() - 7);
  const previousQuiz = getSchedule(track, lastWeek).find((w) => w.kind === "weekly-quiz");
  const list = schedule.filter((w) => w.status !== "open");
  if (previousQuiz && !list.some((w) => w.id === previousQuiz.id)) list.unshift({ ...previousQuiz, status: "closed" });
  return list;
}

/** Renders `code` spans written with backticks in question text. */
function Rich({ text }: { text: string }) {
  const parts = text.split("`");
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <code key={i} className="rounded-md bg-field px-1.5 py-0.5 font-mono text-[0.9em] text-ink">
            {p}
          </code>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        )
      )}
    </>
  );
}

const card = "rounded-[20px] bg-white ring-1 ring-ink/10";
const primaryBtn =
  "press inline-flex h-11 items-center justify-center gap-2 rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep cursor-pointer disabled:opacity-50";
const secondaryBtn =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[14.5px] font-semibold ring-1 ring-inset ring-ink/20 hover:ring-ink/40 hover:bg-field cursor-pointer disabled:opacity-50";
const ghostBtn =
  "inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-semibold text-paddy hover:bg-paddy-wash cursor-pointer";

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function AssessmentsPage() {
  const { currentUser } = useApp();
  useEngagementVersion();
  const isClient = useIsClient();
  const [session, setSession] = useState<Session | null>(null);
  const [outcome, setOutcome] = useState<Outcome | null>(null);

  if (!isClient || !currentUser) return <Skeleton />;

  const field = fieldOf(mockStore.getLearnerProfile(currentUser.id));
  const track = field.track;

  const start = (assessment: AssessmentWindow, practice: boolean) => {
    setOutcome(null);
    setSession({ assessment, practice, startedAt: Date.now() });
    window.scrollTo({ top: 0 });
  };
  const backToHub = () => {
    setSession(null);
    setOutcome(null);
    window.scrollTo({ top: 0 });
  };

  if (outcome) {
    return <Results outcome={outcome} userId={currentUser.id} onBack={backToHub} />;
  }
  if (session) {
    return (
      <Runner
        key={session.startedAt}
        {...session}
        userId={currentUser.id}
        onLeave={backToHub}
        onDone={(o) => {
          setSession(null);
          setOutcome(o);
          window.scrollTo({ top: 0 });
        }}
      />
    );
  }
  if (!track) return <NoQuizzesYet field={field.title} slug={field.slug} userId={currentUser.id} />;
  return <Hub userId={currentUser.id} track={track} slug={field.slug} onStart={start} />;
}

function NoQuizzesYet({ field, slug, userId }: { field: string; slug: string; userId: string }) {
  return (
    <div className="max-w-[720px] pb-12 text-ink">
      <p className="text-[14px] font-medium text-paddy">{field}</p>
      <h1 className="mt-2 font-display type-semicondensed text-[clamp(32px,4vw,44px)] leading-[1.04] font-semibold">Assessments</h1>
      <div className="mt-6 rounded-[20px] bg-white p-6 ring-1 ring-ink/10 sm:p-8">
        <h2 className="font-display type-semicondensed text-[22px] font-semibold">Graded exams for {field} are coming</h2>
        <p className="mt-3 text-[15.5px] leading-relaxed text-ink-soft">
          Weekly quizzes, monthly exams and certificates exist for Frontend, UI/UX, Backend, and Data and AI so far. For {field},
          practise with the AI quiz below, earn points by finishing roadmap topics and learning on more days, and prove your skill
          with stage projects in your portfolio.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href={`/roadmaps/${slug}`} className="press inline-flex h-11 items-center rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep">
            Open your roadmap
          </Link>
          <Link href="/learner/portfolio" className="inline-flex h-11 items-center rounded-full px-5 text-[14.5px] font-semibold ring-1 ring-inset ring-ink/25 hover:ring-ink">
            Add a project
          </Link>
        </div>
      </div>
      <AiQuiz userId={userId} roadmapSlug={slug} />
    </div>
  );
}

function Skeleton() {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Loading assessments">
      <div className="h-10 w-64 rounded-xl bg-ink/5" />
      <div className="h-5 w-96 max-w-full rounded-lg bg-ink/5" />
      <div className="mt-8 h-56 rounded-[20px] bg-ink/5" />
      <div className="h-40 rounded-[20px] bg-ink/5" />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Hub
// ---------------------------------------------------------------------------

function Hub({
  userId,
  track,
  slug,
  onStart,
}: {
  userId: string;
  track: TrackKey;
  slug: string;
  onStart: (a: AssessmentWindow, practice: boolean) => void;
}) {
  const schedule = getSchedule(track);
  const attempts = getAttempts(userId);
  const certificates = getCertificates(userId);
  const exams = schedule.filter((w) => w.kind === "monthly-exam");
  const openExam = exams.find((w) => w.status === "open");
  const nextExam = openExam ? null : nextExamOpening(track);
  const examScores = exams.map((w) => getAttempt(userId, w.id));
  const bothTaken = examScores.every(Boolean);
  const average = bothTaken
    ? Math.round((examScores.reduce((n, a) => n + (a?.rating ?? 0), 0) / examScores.length) * 10) / 10
    : null;
  const month = monthOf(exams[0].id);
  const thisMonthCert = certificates.find((c) => c.track === track && c.month === month);

  return (
    <div className="text-ink pb-12">
      <div className="max-w-[720px]">
        <p className="text-[14px] font-medium text-paddy">{TRACK_LABEL[track]} track</p>
        <h1 className="mt-2 font-display type-semicondensed text-[clamp(32px,4vw,44px)] leading-[1.04] font-semibold text-balance">
          Assessments
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
          One quiz each week and two exams each month, every one rated out of 10. Each can be taken once, inside its
          window.
        </p>
      </div>

      <section aria-labelledby="period-heading" className="mt-8">
        <h2 id="period-heading" className="font-display type-semicondensed text-[22px] font-semibold">
          This week and this month
        </h2>
        <ul className={`mt-4 divide-y divide-ink/10 ${card}`}>
          {schedule.map((w) => (
            <ScheduleRow key={w.id} w={w} attempt={getAttempt(userId, w.id)} onStart={() => onStart(w, false)} />
          ))}
        </ul>
        <p className="mt-3 flex flex-wrap items-center gap-x-2 text-[14px] text-ink-muted">
          <Clock className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden />
          <span>
            Exam windows run from the 1st to the 3rd and from the 15th to the 17th of each month.{" "}
            {openExam ? (
              <span className="text-ink-soft">
                {openExam.title.split(",")[0]} is open until {shortDate(openExam.closesAt)}.
              </span>
            ) : nextExam ? (
              <span className="text-ink-soft">The next exam opens on {longDate(nextExam.opensAt)}.</span>
            ) : null}
          </span>
        </p>
      </section>

      <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <section aria-labelledby="cert-heading" className={`${card} p-5 sm:p-6`}>
          <div className="flex items-center gap-2">
            <Award className="h-[18px] w-[18px] text-paddy" strokeWidth={1.75} aria-hidden />
            <h2 id="cert-heading" className="font-display type-semicondensed text-[20px] font-semibold">
              Certificates
            </h2>
          </div>
          <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">
            Average 7 or more across both of a month&apos;s exams to earn that month&apos;s certificate.
          </p>

          <div className="mt-5 rounded-2xl bg-field px-4 py-4">
            <p className="text-[14px] font-medium">{monthLabel(month)}</p>
            <dl className="mt-3 grid grid-cols-3 gap-3 text-[13.5px]">
              {exams.map((w, i) => (
                <div key={w.id}>
                  <dt className="text-ink-muted">Exam {i + 1}</dt>
                  <dd className="mt-0.5 font-semibold tabular-nums">
                    {examScores[i] ? `${fmtRating(examScores[i]!.rating)}/10` : "Not taken"}
                  </dd>
                </div>
              ))}
              <div>
                <dt className="text-ink-muted">Average</dt>
                <dd className="mt-0.5 font-semibold tabular-nums">{average !== null ? `${fmtRating(average)}/10` : "–"}</dd>
              </div>
            </dl>
            <p className="mt-3 text-[13.5px] text-ink-soft">
              {thisMonthCert
                ? "You earned this month's certificate."
                : average !== null
                  ? "Your average is below 7, so no certificate this month. Next month is a fresh start."
                  : "Take both exams to see whether you qualify."}
            </p>
          </div>

          {certificates.length > 0 ? (
            <ul className="mt-5 space-y-2">
              {certificates.map((c) => (
                <CertificateRow key={c.id} c={c} />
              ))}
            </ul>
          ) : (
            <p className="mt-5 text-[14px] text-ink-muted">No certificates yet.</p>
          )}
        </section>

        <section aria-labelledby="history-heading" className={`${card} p-5 sm:p-6`}>
          <div className="flex items-center gap-2">
            <ListChecks className="h-[18px] w-[18px] text-paddy" strokeWidth={1.75} aria-hidden />
            <h2 id="history-heading" className="font-display type-semicondensed text-[20px] font-semibold">
              History
            </h2>
          </div>
          {attempts.length > 0 ? (
            <HistoryTable attempts={attempts} />
          ) : (
            <p className="mt-3 text-[14.5px] text-ink-muted">
              Nothing taken yet. Your quiz and exam ratings will be listed here.
            </p>
          )}
        </section>
      </div>

      <PracticeSection options={practiceOptions(track, schedule)} onStart={(w) => onStart(w, true)} />
      <AiQuiz userId={userId} roadmapSlug={slug} />
    </div>
  );
}

function ScheduleRow({ w, attempt, onStart }: { w: AssessmentWindow; attempt: Attempt | null; onStart: () => void }) {
  const kind = w.kind === "weekly-quiz" ? "Weekly quiz" : "Monthly exam";
  let status: { text: string; tone: string };
  if (attempt) status = { text: `Taken ${shortDate(attempt.completedAt)}`, tone: "bg-paddy-wash text-paddy-deep" };
  else if (w.status === "open") status = { text: `Open until ${shortDate(w.closesAt)}`, tone: "bg-paddy-wash text-paddy-deep" };
  else if (w.status === "upcoming") status = { text: `Opens ${shortDate(w.opensAt)}`, tone: "bg-[#fbecc4] text-[#8a6410]" };
  else status = { text: `Closed ${shortDate(w.closesAt)}`, tone: "bg-field text-ink-muted" };

  return (
    <li className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
      <div className="min-w-0 flex-1">
        <p className="text-[13.5px] text-ink-muted">{kind}</p>
        <p className="mt-0.5 text-[16.5px] font-semibold">{w.title}</p>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13.5px] text-ink-soft">
          <span className={`rounded-full px-2.5 py-0.5 text-[13px] font-medium ${status.tone}`}>{status.text}</span>
          <span>
            {w.questionCount} questions, {w.minutes} minutes
          </span>
        </p>
      </div>
      <div className="shrink-0">
        {attempt ? (
          <p className="text-right">
            <span className="font-display type-condensed text-[34px] leading-none font-semibold tabular-nums">
              {fmtRating(attempt.rating)}
            </span>
            <span className="text-[15px] text-ink-muted">/10</span>
            <span className="block text-[13px] text-ink-muted tabular-nums">
              {attempt.correct} of {attempt.total} correct
            </span>
          </p>
        ) : w.status === "open" ? (
          <button type="button" onClick={onStart} className={primaryBtn}>
            Start {w.kind === "weekly-quiz" ? "quiz" : "exam"}
          </button>
        ) : (
          <p className="text-[14px] text-ink-muted">
            {w.status === "upcoming" ? `Opens ${longDate(w.opensAt)}` : "Not taken"}
          </p>
        )}
      </div>
    </li>
  );
}

function CertificateRow({ c }: { c: Certificate }) {
  return (
    <li className="flex items-center justify-between gap-3 rounded-2xl px-4 py-3 ring-1 ring-ink/10">
      <div className="min-w-0">
        <p className="text-[14.5px] font-semibold">
          {TRACK_LABEL[c.track]}, {monthLabel(c.month)}
        </p>
        <p className="text-[13px] text-ink-muted tabular-nums">Average {fmtRating(c.rating)}/10</p>
      </div>
      <Link href={`/learner/certificates/${encodeURIComponent(c.id)}`} className={ghostBtn}>
        View
        <ChevronRight className="h-4 w-4" strokeWidth={1.75} aria-hidden />
      </Link>
    </li>
  );
}

function HistoryTable({ attempts }: { attempts: Attempt[] }) {
  return (
    <div className="mt-4 -mx-2 overflow-x-auto">
      <table className="w-full min-w-[440px] text-left text-[14px]">
        <thead className="text-[13px] text-ink-muted">
          <tr>
            <th scope="col" className="px-2 pb-2 font-medium">Assessment</th>
            <th scope="col" className="px-2 pb-2 font-medium">Taken</th>
            <th scope="col" className="px-2 pb-2 text-right font-medium">Correct</th>
            <th scope="col" className="px-2 pb-2 text-right font-medium">Rating</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink/10">
          {attempts.map((a) => (
            <tr key={a.id}>
              <td className="px-2 py-2.5">
                {titleFor(a.assessmentId)}
                <span className="block text-[12.5px] text-ink-muted">{TRACK_LABEL[a.track]}</span>
              </td>
              <td className="px-2 py-2.5 text-ink-soft">{shortDate(a.completedAt)}</td>
              <td className="px-2 py-2.5 text-right tabular-nums text-ink-soft">
                {a.correct}/{a.total}
              </td>
              <td className="px-2 py-2.5 text-right font-semibold tabular-nums">{fmtRating(a.rating)}/10</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PracticeSection({ options, onStart }: { options: AssessmentWindow[]; onStart: (w: AssessmentWindow) => void }) {
  if (options.length === 0) return null;
  return (
    <section aria-labelledby="practice-heading" className="mt-10 rounded-[20px] border border-dashed border-ink/20 p-5 sm:p-6">
      <h2 id="practice-heading" className="font-display type-semicondensed text-[20px] font-semibold">
        Practice mode
      </h2>
      <p className="mt-1 max-w-[640px] text-[14.5px] leading-relaxed text-ink-soft">
        Practise: try the questions from an assessment that isn&apos;t open right now. The timer runs as normal,
        but nothing is recorded and no points are given.
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {options.map((w) => (
          <li key={w.id}>
            <button type="button" onClick={() => onStart(w)} className={`${secondaryBtn} h-10 text-[14px]`}>
              <FileText className="h-4 w-4" strokeWidth={1.75} aria-hidden />
              {w.title}
              <span className="text-ink-muted font-normal">
                ({w.status === "upcoming" ? "upcoming" : "closed"})
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Taking an assessment
// ---------------------------------------------------------------------------

const clock = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

function Runner({
  assessment,
  practice,
  startedAt,
  userId,
  onLeave,
  onDone,
}: Session & { userId: string; onLeave: () => void; onDone: (o: Outcome) => void }) {
  const questions = useMemo(() => getQuestions(assessment), [assessment]);
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [index, setIndex] = useState(0);
  const [now, setNow] = useState(startedAt);
  const [confirm, setConfirm] = useState<null | "submit" | "leave">(null);
  const endsAt = startedAt + assessment.minutes * 60_000;
  const remaining = Math.max(0, endsAt - now);
  const answered = answers.filter((a) => a !== null).length;
  const unanswered = questions.length - answered;
  const q = questions[index];

  const finish = (timedOut: boolean) => {
    const filled = answers.map((a) => a ?? -1);
    let correct: number;
    let rating: number;
    if (practice) {
      correct = questions.reduce((n, item, i) => n + (filled[i] === item.answer ? 1 : 0), 0);
      rating = Math.round((correct / Math.max(1, questions.length)) * 100) / 10;
    } else {
      // Never overwrite an attempt recorded elsewhere (another tab, for example).
      const existing = getAttempt(userId, assessment.id);
      const attempt = existing ?? submitAttempt(userId, assessment, filled);
      correct = attempt.correct;
      rating = attempt.rating;
      if (existing) filled.splice(0, filled.length, ...existing.answers);
    }
    onDone({ assessment, practice, timedOut, questions, answers: filled, correct, total: questions.length, rating });
  };

  const onTimeUp = useEffectEvent(() => finish(true));
  useEffect(() => {
    const id = window.setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t >= endsAt) {
        window.clearInterval(id);
        onTimeUp();
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [endsAt]);

  const choose = (option: number) => {
    setAnswers((prev) => prev.map((a, i) => (i === index ? option : a)));
    if (confirm === "submit") setConfirm(null);
  };

  const lowTime = remaining <= 60_000;
  // Announced once at each threshold, not every second.
  const timeAnnouncement =
    remaining <= 60_000 ? "One minute left" : remaining <= 5 * 60_000 ? "Five minutes left" : "";

  return (
    <div className="text-ink pb-12">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[14px] font-medium text-paddy">
            {practice ? "Practice mode, not recorded" : assessment.kind === "weekly-quiz" ? "Weekly quiz" : "Monthly exam"}
          </p>
          <h1 className="mt-1 font-display type-semicondensed text-[clamp(26px,3.2vw,36px)] leading-[1.08] font-semibold">
            {assessment.title}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => (practice ? onLeave() : setConfirm("leave"))}
          className={`${secondaryBtn} h-10 text-[14px]`}
        >
          {practice ? "Leave practice" : "Leave"}
        </button>
      </div>

      {/* Status bar: timer and progress */}
      <div className={`sticky top-14 lg:top-0 z-10 mt-6 ${card} px-5 py-4`}>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <p
            className={`flex items-center gap-2 text-[15px] font-semibold tabular-nums ${
              lowTime ? "rounded-full bg-[#fbecc4] px-3 py-1 text-[#8a6410]" : ""
            }`}
          >
            <Clock className="h-4 w-4" strokeWidth={1.75} aria-hidden />
            <span>
              {clock(remaining)} <span className="font-normal">left</span>
            </span>
          </p>
          <p className="text-[14px] text-ink-soft tabular-nums">
            {answered} of {questions.length} answered
          </p>
          <button type="button" onClick={() => setConfirm("submit")} className={`${primaryBtn} h-10 text-[14px]`}>
            Submit answers
          </button>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-field" aria-hidden>
          <div
            className="h-full rounded-full bg-paddy transition-transform duration-300 ease-out origin-left"
            style={{ transform: `scaleX(${answered / Math.max(1, questions.length)})` }}
          />
        </div>
        <p className="sr-only" aria-live="polite">
          {timeAnnouncement}
        </p>
      </div>

      {confirm && (
        <div role="alertdialog" aria-labelledby="confirm-title" aria-describedby="confirm-desc" className={`mt-4 ${card} bg-[#fbecc4]/40 p-5`}>
          <p id="confirm-title" className="text-[16px] font-semibold">
            {confirm === "leave"
              ? "Leave without submitting?"
              : unanswered > 0
                ? `${unanswered} ${unanswered === 1 ? "question is" : "questions are"} unanswered`
                : "Submit your answers?"}
          </p>
          <p id="confirm-desc" className="mt-1 text-[14.5px] text-ink-soft">
            {confirm === "leave"
              ? "Your answers will not be saved."
              : unanswered > 0
                ? `Unanswered questions count as wrong. ${practice ? "" : "You can't retake this assessment after submitting."}`
                : practice
                  ? "This is a practice run, so nothing is recorded."
                  : "You can't retake this assessment after submitting."}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {confirm === "leave" ? (
              <button type="button" onClick={onLeave} className={primaryBtn}>
                Leave
              </button>
            ) : (
              <button type="button" onClick={() => finish(false)} className={primaryBtn}>
                {unanswered > 0 ? "Submit anyway" : "Submit"}
              </button>
            )}
            <button type="button" onClick={() => setConfirm(null)} className={secondaryBtn}>
              Keep answering
            </button>
          </div>
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_240px]">
        <form
          className={`${card} p-5 sm:p-7`}
          onSubmit={(e) => {
            e.preventDefault();
            if (index < questions.length - 1) setIndex(index + 1);
            else setConfirm("submit");
          }}
        >
          <fieldset key={q.id}>
            <legend className="w-full">
              <span className="block text-[14px] text-ink-muted tabular-nums">
                Question {index + 1} of {questions.length}
              </span>
              <span className="mt-2 block text-[19px] leading-snug font-semibold text-pretty">
                <Rich text={q.question} />
              </span>
            </legend>
            <div className="mt-5 space-y-2.5">
              {q.options.map((opt, i) => {
                const checked = answers[index] === i;
                return (
                  <label
                    key={i}
                    className={`flex cursor-pointer items-start gap-3 rounded-2xl px-4 py-3.5 ring-1 ring-inset transition-colors has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-shapla ${
                      checked ? "bg-paddy-wash ring-paddy" : "ring-ink/15 hover:bg-field"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`q-${q.id}`}
                      value={i}
                      checked={checked}
                      onChange={() => choose(i)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden
                      className={`mt-px grid h-6 w-6 shrink-0 place-items-center rounded-full text-[12.5px] font-semibold ${
                        checked ? "bg-paddy text-white" : "ring-1 ring-ink/25 text-ink-soft"
                      }`}
                    >
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="text-[15.5px] leading-snug">
                      <Rich text={opt} />
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setIndex(index - 1)}
              disabled={index === 0}
              className={secondaryBtn}
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden />
              Previous
            </button>
            <button type="submit" className={index < questions.length - 1 ? secondaryBtn : primaryBtn}>
              {index < questions.length - 1 ? "Next" : "Review and submit"}
              {index < questions.length - 1 && <ChevronRight className="h-4 w-4" strokeWidth={1.75} aria-hidden />}
            </button>
          </div>
        </form>

        <nav aria-label="Questions" className={`${card} h-fit p-5`}>
          <p className="text-[14px] font-medium">Jump to a question</p>
          <ol className="mt-3 grid grid-cols-5 gap-2">
            {questions.map((item, i) => {
              const done = answers[i] !== null;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-current={i === index ? "step" : undefined}
                    aria-label={`Question ${i + 1}, ${done ? "answered" : "not answered"}`}
                    className={`grid h-9 w-full place-items-center rounded-xl text-[13.5px] font-semibold tabular-nums cursor-pointer ${
                      i === index
                        ? "bg-ink text-white"
                        : done
                          ? "bg-paddy-wash text-paddy-deep"
                          : "ring-1 ring-inset ring-ink/15 text-ink-soft hover:bg-field"
                    }`}
                  >
                    {i + 1}
                  </button>
                </li>
              );
            })}
          </ol>
          <p className="mt-4 text-[13px] leading-relaxed text-ink-muted">
            The test submits itself when the timer reaches zero. Unanswered questions count as wrong.
          </p>
        </nav>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Results
// ---------------------------------------------------------------------------

function Results({ outcome, userId, onBack }: { outcome: Outcome; userId: string; onBack: () => void }) {
  const { assessment, practice, timedOut, questions, answers, correct, total, rating } = outcome;
  const isExam = assessment.kind === "monthly-exam";
  const month = isExam ? monthOf(assessment.id) : null;
  const cert = month ? getCertificates(userId).find((c) => c.track === assessment.track && c.month === month) : null;
  const siblingExams = month
    ? getSchedule(assessment.track, new Date(assessment.opensAt)).filter((w) => w.kind === "monthly-exam")
    : [];
  const otherExam = siblingExams.find((w) => w.id !== assessment.id);
  const otherAttempt = otherExam ? getAttempt(userId, otherExam.id) : null;

  let note: string | null = null;
  if (!practice && isExam && month) {
    if (cert) note = null;
    else if (otherExam && !otherAttempt)
      note = `Take the other exam (${shortDate(otherExam.opensAt)} to ${shortDate(otherExam.closesAt)}) to complete ${monthLabel(month)}. You need an average of 7 or more across both for the certificate.`;
    else if (otherAttempt)
      note = `Your ${monthLabel(month)} average is ${fmtRating(Math.round(((rating + otherAttempt.rating) / 2) * 10) / 10)}/10, below the 7 needed for a certificate.`;
  }

  return (
    <div className="text-ink pb-12">
      <button type="button" onClick={onBack} className={`${ghostBtn} -ml-4`}>
        <ChevronLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden />
        Back to assessments
      </button>

      <section aria-labelledby="result-heading" aria-live="polite" className={`mt-4 ${card} p-6 sm:p-8`}>
        <p className="text-[14px] font-medium text-paddy">
          {practice ? "Practice result, not recorded" : "Result recorded"}
        </p>
        <h1 id="result-heading" className="mt-1 font-display type-semicondensed text-[clamp(24px,3vw,32px)] font-semibold">
          {assessment.title}
        </h1>
        <div className="mt-5 flex flex-wrap items-end gap-x-8 gap-y-3">
          <p>
            <span className="sr-only">Rating: </span>
            <span className="font-display type-condensed text-[72px] leading-[0.9] font-semibold tabular-nums">
              {fmtRating(rating)}
            </span>
            <span className="text-[22px] text-ink-muted">/10</span>
          </p>
          <p className="pb-2 text-[16px] text-ink-soft tabular-nums">
            {correct} of {total} correct
          </p>
        </div>
        {timedOut && (
          <p className="mt-4 rounded-xl bg-[#fbecc4] px-4 py-2.5 text-[14.5px] text-[#8a6410]">
            Time ran out, so your answers were submitted automatically.
          </p>
        )}
        {cert && !practice && (
          <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl bg-paddy-wash px-4 py-3.5">
            <Award className="h-[18px] w-[18px] text-paddy" strokeWidth={1.75} aria-hidden />
            <p className="flex-1 text-[15px] text-paddy-deep">
              You earned the {monthLabel(cert.month)} certificate with an average of {fmtRating(cert.rating)}/10.
            </p>
            <Link href={`/learner/certificates/${encodeURIComponent(cert.id)}`} className={primaryBtn}>
              View certificate
            </Link>
          </div>
        )}
        {note && <p className="mt-4 text-[14.5px] leading-relaxed text-ink-soft">{note}</p>}
      </section>

      <section aria-labelledby="review-heading" className="mt-8">
        <h2 id="review-heading" className="font-display type-semicondensed text-[22px] font-semibold">
          Answers
        </h2>
        <ol className="mt-4 space-y-3">
          {questions.map((q, i) => {
            const mine = answers[i];
            const right = mine === q.answer;
            return (
              <li key={q.id} className={`${card} p-5`}>
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${
                      right ? "bg-paddy text-white" : "bg-shapla-wash text-shapla"
                    }`}
                  >
                    {right ? (
                      <Check className="h-4 w-4" strokeWidth={2} aria-hidden />
                    ) : (
                      <X className="h-4 w-4" strokeWidth={2} aria-hidden />
                    )}
                    <span className="sr-only">{right ? "Correct" : "Wrong"}</span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] text-ink-muted tabular-nums">Question {i + 1}</p>
                    <p className="mt-0.5 text-[16px] leading-snug font-semibold">
                      <Rich text={q.question} />
                    </p>
                    <dl className="mt-3 space-y-1.5 text-[14.5px]">
                      {!right && (
                        <div className="flex flex-wrap gap-x-2">
                          <dt className="text-ink-muted">Your answer:</dt>
                          <dd className="text-ink-soft">{mine >= 0 ? <Rich text={q.options[mine]} /> : "Not answered"}</dd>
                        </div>
                      )}
                      <div className="flex flex-wrap gap-x-2">
                        <dt className="text-ink-muted">{right ? "Your answer:" : "Correct answer:"}</dt>
                        <dd className="font-medium text-paddy-deep">
                          <Rich text={q.options[q.answer]} />
                        </dd>
                      </div>
                    </dl>
                    <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">
                      <Rich text={q.explanation} />
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        <button type="button" onClick={onBack} className={`${secondaryBtn} mt-6`}>
          Back to assessments
        </button>
      </section>
    </div>
  );
}
