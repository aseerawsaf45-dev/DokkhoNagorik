"use client";

import { handleFor } from "@/lib/handle";
import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { fieldOf } from "@/lib/field";
import {
  getActivityDays,
  getBadges,
  getLeaderboard,
  getProfileCompletion,
  getSchedule,
  getStreak,
  trackFor,
  TRACK_LABEL,
  useEngagementVersion,
  type AssessmentWindow,
  getLevel,
} from "@/lib/engagement";
import { Award, Check, ChevronRight, Flame, Footprints, Medal, Rocket, Star, UserCheck, ClipboardCheck, Zap, type LucideIcon } from "lucide-react";

const card = "rounded-[20px] bg-white ring-1 ring-ink/10";
const subscribeNoop = () => () => {};

const BADGE_ICON: Record<string, LucideIcon> = {
  "first-step": Footprints,
  "rapid-learner": Rocket,
  beast: Zap,
  "streak-7": Flame,
  "streak-30": Flame,
  "quiz-4": ClipboardCheck,
  perfect: Star,
  certified: Award,
  complete: UserCheck,
};

function dayKey(n: number) {
  // Same date format as the engagement store (UTC ISO date).
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

function formatDay(key: string) {
  return new Date(`${key}T00:00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}

function formatWhen(a: AssessmentWindow) {
  const opt: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" };
  if (a.status === "open") return `Open now, closes ${new Date(a.closesAt).toLocaleDateString("en-GB", opt)}`;
  return `Opens ${new Date(a.opensAt).toLocaleDateString("en-GB", opt)}`;
}

function SmallCard({
  label,
  value,
  context,
  href,
  cta,
}: {
  label: string;
  value: React.ReactNode;
  context: React.ReactNode;
  href: string;
  cta: string;
}) {
  return (
    <section className={`${card} flex flex-col p-5`}>
      <h2 className="text-[14px] text-ink-muted">{label}</h2>
      <p className="mt-2 font-display type-semicondensed text-[22px] leading-tight font-semibold text-ink">{value}</p>
      <p className="mt-1 text-[13.5px] text-ink-soft">{context}</p>
      <Link href={href} className="mt-auto inline-flex items-center gap-1 pt-3 text-[14px] font-medium text-paddy hover:underline">
        {cta}
        <ChevronRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
      </Link>
    </section>
  );
}

export default function LearnerOverviewPage() {
  const { currentUser, refreshData } = useApp();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  useEngagementVersion();

  if (!isClient || !currentUser) {
    return (
      <div className="max-w-5xl" aria-busy="true" aria-label="Loading overview">
        <div className="h-10 w-48 rounded-lg bg-ink/5" />
        <div className={`${card} mt-8 h-56`} />
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`${card} h-36`} />
          ))}
        </div>
      </div>
    );
  }

  const roadmap = mockStore.getRoadmap(currentUser.id);
  const profile = mockStore.getLearnerProfile(currentUser.id);
  const portfolioCount = mockStore.getPortfolioProjects(currentUser.id).length;
  const resources = mockStore.getResources();
  const field = fieldOf(profile);
  const track = field.track;

  const totalTasks = roadmap?.phases.reduce((acc, p) => acc + p.tasks.length, 0) || 1;
  const completedTasks = roadmap?.phases.reduce((acc, p) => acc + p.tasks.filter((t) => t.completed).length, 0) || 0;
  const progressPercent = Math.round((completedTasks / totalTasks) * 100);

  const streak = getStreak(currentUser.id);
  const active = new Set(getActivityDays(currentUser.id));
  const days = Array.from({ length: 84 }, (_, i) => dayKey(83 - i));
  const activeInWindow = days.filter((d) => active.has(d)).length;

  const badges = getBadges(currentUser.id);
  const level = getLevel(currentUser.id);
  const handle = handleFor(currentUser);
  const earnedCount = badges.filter((b) => b.earned).length;

  const schedule = track ? getSchedule(track) : [];
  const nextAssessment =
    schedule.find((a) => a.status === "open") ??
    schedule.filter((a) => a.status === "upcoming").sort((a, b) => a.opensAt.localeCompare(b.opensAt))[0];

  const board = getLeaderboard(currentUser);
  const position = board.findIndex((r) => r.isYou) + 1;
  const you = board[position - 1];

  const completion = getProfileCompletion(currentUser.id);
  const nextItem = completion.items.find((i) => !i.done);

  return (
    <div className="max-w-5xl text-ink">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[14px] font-medium text-paddy">{track ? TRACK_LABEL[track] : field.title}</p>
          <h1 className="mt-1 font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] leading-[1.05] font-semibold">
            Overview
          </h1>
          <p className="mt-2 text-[15px] text-ink-soft">Your streak, roadmap and next steps in one place</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/learner/coach"
            className="inline-flex h-11 items-center rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep"
          >
            Talk to the career coach
          </Link>
          <Link
            href="/learner/plan"
            className="inline-flex h-11 items-center rounded-full px-5 text-[14.5px] font-semibold text-ink ring-1 ring-inset ring-ink/25 hover:ring-ink"
          >
            Your plan
          </Link>
        </div>
      </div>

      {/* Main: streak and activity */}
      <section aria-labelledby="streak-title" className={`${card} mt-8 p-5 sm:p-6`}>
        <div className="flex flex-col gap-6 md:flex-row md:items-start">
          <div className="md:w-56 md:shrink-0">
            <h2 id="streak-title" className="text-[14px] text-ink-muted">
              Current streak
            </h2>
            <p className="mt-2 font-display type-semicondensed text-[44px] leading-none font-semibold text-ink tabular-nums">
              {streak.current} <span className="text-[20px] font-medium text-ink-soft">{streak.current === 1 ? "day" : "days"}</span>
            </p>
            <p className="mt-2 text-[14px] text-ink-soft">
              Longest <span className="tabular-nums">{streak.longest}</span> {streak.longest === 1 ? "day" : "days"}
            </p>
            {streak.activeToday ? (
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-paddy-wash px-3 py-1 text-[13.5px] font-medium text-paddy-deep">
                <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
                Active today
              </p>
            ) : (
              <p className="mt-3 inline-flex rounded-full bg-[#fbecc4] px-3 py-1 text-[13.5px] font-medium text-[#8a6410]">
                Do one thing today to keep it
              </p>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-[14px] text-ink-muted">Last 12 weeks</h3>
            <div
              className="mt-3 grid grid-flow-col grid-rows-7 gap-1 w-fit max-w-full"
              aria-hidden
            >
              {days.map((d) => {
                const on = active.has(d);
                return (
                  <span
                    key={d}
                    title={`${formatDay(d)}: ${on ? "active" : "no activity"}`}
                    className={`h-3.5 w-3.5 rounded-[3px] sm:h-4 sm:w-4 ${on ? "bg-paddy" : "bg-ink/[0.07]"}`}
                  />
                );
              })}
            </div>
            <p className="mt-3 text-[13.5px] text-ink-soft">
              Active on <span className="tabular-nums">{activeInWindow}</span> of the last 84 days. Finishing a topic,
              saving a note, a practice submission or a quiz each count.
            </p>
          </div>
        </div>
      </section>

      {/* Compact cards */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SmallCard
          label="Next assessment"
          value={nextAssessment ? nextAssessment.title : "None scheduled"}
          context={
            nextAssessment
              ? `${formatWhen(nextAssessment)}. ${nextAssessment.questionCount} questions, ${nextAssessment.minutes} minutes.`
              : track
                ? "The next quiz opens on Monday."
                : `Quizzes for ${field.title} are not written yet.`
          }
          href="/learner/assessments"
          cta="Assessments"
        />
        <SmallCard
          label="Your rank"
          value={
            <span className="tabular-nums">
              {position} of {board.length}
            </span>
          }
          context={you ? `${you.points.toLocaleString("en-IN")} points across all tracks` : "Earn points by learning"}
          href="/learner/ranking"
          cta="Ranking"
        />
        <SmallCard
          label="Profile completion"
          value={<span className="tabular-nums">{completion.percent}%</span>}
          context={nextItem ? `Next: ${nextItem.label}` : "Your profile is complete"}
          href="/learner/settings"
          cta="Settings"
        />
      </div>

      {/* Level */}
      <section aria-labelledby="level-title" className="mt-4 rounded-[20px] bg-ink p-5 text-field">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-haldi font-display text-[26px] font-semibold text-ink">
              {level.level}
            </span>
            <div>
              <h2 id="level-title" className="font-display text-[20px] font-semibold leading-tight">
                Level {level.level} · {level.name}{" "}
                <span lang="bn" className="text-haldi">
                  {level.bn}
                </span>
              </h2>
              <p className="mt-0.5 text-[13.5px] text-field/70 tabular-nums">
                {level.points.toLocaleString("en-IN")} points
                {level.nextAt ? ` · ${(level.nextAt - level.points).toLocaleString("en-IN")} more to reach level ${level.level + 1}` : " · top level"}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href={`/u/${handle}`}
              className="inline-flex h-10 items-center rounded-full px-4 text-[14px] font-semibold ring-1 ring-inset ring-field/30 hover:ring-field"
            >
              Public profile
            </Link>
            <Link
              href={`/u/${handle}/cv`}
              className="inline-flex h-10 items-center rounded-full bg-haldi px-4 text-[14px] font-semibold text-ink hover:bg-haldi/90"
            >
              My CV
            </Link>
          </div>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-field/15" aria-hidden>
          <div className="h-full rounded-full bg-haldi" style={{ width: `${Math.round(level.progress * 100)}%` }} />
        </div>
        <p className="mt-2 text-[12.5px] text-field/60">
          Points: 3 per finished topic, 5 per active day, and up to 100 per quiz or 200 per exam.
        </p>
      </section>

      {/* Badges */}
      <section aria-labelledby="badges-title" className={`${card} mt-4 p-5`}>
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="badges-title" className="text-[15px] font-semibold text-ink">
            Badges
          </h2>
          <p className="text-[13.5px] text-ink-muted tabular-nums">
            {earnedCount} of {badges.length} earned
          </p>
        </div>
        <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {badges.map((b) => {
            const Icon = BADGE_ICON[b.id] ?? Medal;
            return (
              <li
                key={b.id}
                title={b.description}
                className={`flex items-start gap-2 rounded-[12px] px-3 py-2.5 ring-1 ring-inset ${
                  b.earned ? "bg-paddy-wash ring-paddy/30" : "bg-white ring-ink/10"
                }`}
              >
                <Icon
                  className={`mt-0.5 h-4 w-4 shrink-0 ${b.earned ? "text-paddy-deep" : "text-ink-muted"}`}
                  strokeWidth={1.5}
                  aria-hidden
                />
                <span className="min-w-0">
                  <span className={`block text-[13.5px] font-medium ${b.earned ? "text-ink" : "text-ink-soft"}`}>{b.label}</span>
                  <span className="block text-[12.5px] text-ink-muted">{b.earned ? "Earned" : "Not yet"}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6 pb-10">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <section className={`${card} p-6`}>
            <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-4">
              <div>
                <h2 className="font-display type-semicondensed text-[20px] font-semibold leading-tight">{roadmap?.title}</h2>
                <p className="mt-1 text-[14px] text-ink-muted">
                  <span className="tabular-nums">{progressPercent}%</span> done, {completedTasks} of {totalTasks} topics
                </p>
              </div>
              <Link
                href="/learner/roadmap"
                className="inline-flex shrink-0 items-center gap-1 text-[14px] font-medium text-paddy hover:underline"
              >
                Full roadmap
                <ChevronRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
              </Link>
            </div>

            {roadmap?.phases.map((phase) => {
              if (phase.status !== "in_progress") return null;
              const done = phase.tasks.filter((t) => t.completed).length;
              return (
                <div key={phase.id} className="mt-4">
                  <div className="flex items-center justify-between text-[14px]">
                    <span className="font-medium text-ink">{phase.title}</span>
                    <span className="text-ink-muted tabular-nums">
                      {done} of {phase.tasks.length} done
                    </span>
                  </div>

                  <ul className="mt-3 flex flex-col divide-y divide-ink/10 rounded-[12px] border border-ink/10">
                    {phase.tasks.map((task) => (
                      <li key={task.id} className="flex items-center justify-between gap-3 px-3 py-2.5">
                        <div className="flex items-center gap-3 min-w-0">
                          <button
                            type="button"
                            aria-label={task.completed ? `Mark ${task.title} not done` : `Mark ${task.title} done`}
                            aria-pressed={task.completed}
                            onClick={() => {
                              mockStore.updateRoadmapTask(currentUser.id, phase.id, task.id, !task.completed);
                              refreshData();
                            }}
                            className={`relative flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition-colors before:absolute before:-inset-3 ${
                              task.completed ? "bg-paddy text-white" : "border border-ink/25 hover:border-ink/50"
                            }`}
                          >
                            {task.completed && <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />}
                          </button>
                          <span className={`text-[14px] truncate ${task.completed ? "line-through text-ink-muted" : "text-ink"}`}>
                            {task.title}
                          </span>
                        </div>
                        <span className="text-[13px] text-ink-muted tabular-nums shrink-0">{task.duration}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </section>

          <section className={`${card} p-6`}>
            <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-4">
              <div>
                <h2 className="font-display type-semicondensed text-[20px] font-semibold leading-tight">
                  Practice project in progress
                </h2>
                <p className="mt-1 text-[14px] text-ink-muted">Built against a real client brief</p>
              </div>
              <Link
                href="/learner/practice"
                className="inline-flex shrink-0 items-center gap-1 text-[14px] font-medium text-paddy hover:underline"
              >
                All projects
                <ChevronRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
              </Link>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="inline-flex rounded-full bg-[#fbecc4] px-2.5 py-0.5 text-[12.5px] font-medium text-[#8a6410]">
                  In progress
                </span>
                <h3 className="mt-2 text-[15px] font-medium text-ink">Local artisan checkout flow</h3>
                <p className="mt-1 max-w-lg text-[14px] leading-relaxed text-ink-soft">
                  A 3-step mobile checkout for a Bangladeshi handicrafts shop, with bKash and Nagad payment options.
                </p>
              </div>
              <Link
                href="/learner/practice"
                className="inline-flex h-10 shrink-0 items-center justify-center rounded-full px-4 text-[14px] font-medium text-ink ring-1 ring-inset ring-ink/20 transition-colors hover:ring-ink/40"
              >
                Continue project
              </Link>
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-6">
          <section className={`${card} p-5`}>
            <h2 className="font-display type-semicondensed text-[18px] font-semibold leading-tight">
              Next step: apply as an earner
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">
              You have {portfolioCount} published {portfolioCount === 1 ? "case study" : "case studies"}. An earner
              profile lets you apply for escrow-funded projects from businesses.
            </p>
            <Link
              href="/learner/become-earner"
              className="press mt-4 inline-flex h-11 w-full items-center justify-center rounded-full bg-paddy text-[14.5px] font-semibold text-white hover:bg-paddy-deep"
            >
              Check readiness
            </Link>
          </section>

          <section className={`${card} p-5`}>
            <div className="flex items-center justify-between border-b border-ink/10 pb-3">
              <h2 className="text-[15px] font-medium text-ink">Guides</h2>
              <Link href="/learner/resources" className="text-[14px] text-paddy hover:underline">
                View all
              </Link>
            </div>

            <ul className="mt-3 flex flex-col gap-3">
              {resources.slice(0, 4).map((r) => (
                <li key={r.id}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="group block">
                    <span className="block text-[14px] text-ink line-clamp-1 group-hover:text-paddy">{r.title}</span>
                    <span className="text-[13px] text-ink-muted">
                      {r.category}, {r.estimatedTime}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
