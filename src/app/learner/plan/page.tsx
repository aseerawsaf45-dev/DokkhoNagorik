"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, ClipboardCheck, FolderGit2, Flame, Map } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { getPlan, getStreak, TRACK_LABEL, useEngagementVersion } from "@/lib/engagement";
import { publicRoadmaps, studyHours, weeksAt } from "@/lib/roadmaps";
import { chosenCareerId, startedOn } from "@/lib/careers";
import { AiCareerPlan } from "@/components/learner/AiCareerPlan";

const card = "rounded-[20px] bg-white ring-1 ring-ink/10";
const h2 = "font-display type-semicondensed text-[22px] leading-tight font-semibold text-ink";
const link = "inline-flex items-center gap-1 text-[14px] font-medium text-paddy hover:underline";
const subscribeNoop = () => () => {};

const SCOPE_LABEL: Record<string, string> = { freelance: "Freelancing", job: "A job", business: "My own business" };
const CLIENTS_LABEL: Record<string, string> = { local: "Local clients", international: "International clients", both: "Local and international clients" };
const LEVEL_LABEL: Record<string, string> = { new: "New to this", basics: "Knows the basics", built: "Has built things" };

function tagged(goals: string[], prefix: string) {
  return goals.find((g) => g.startsWith(`${prefix}: `))?.slice(prefix.length + 2);
}

export default function LearnerPlanPage() {
  const { currentUser } = useApp();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  useEngagementVersion();

  if (!isClient || !currentUser) {
    return (
      <div className="max-w-5xl" aria-busy="true" aria-label="Loading your plan">
        <div className="h-10 w-56 rounded-lg bg-ink/5" />
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`${card} h-64`} />
          ))}
        </div>
      </div>
    );
  }

  const profile = mockStore.getLearnerProfile(currentUser.id);

  if (!profile) {
    return (
      <div className="max-w-2xl text-ink">
        <h1 className="font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] leading-[1.05] font-semibold">Your plan</h1>
        <div className={`${card} mt-8 p-6`}>
          <p className="text-[15px] leading-relaxed text-ink-soft">
            Answer a few questions about your interest, what you want from learning, and what you already know. We&apos;ll
            turn that into opportunities, a roadmap and career paths.
          </p>
          <Link
            href="/onboarding/learner"
            className="press mt-5 inline-flex h-11 items-center rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep"
          >
            Answer the questions
          </Link>
        </div>
      </div>
    );
  }

  const plan = getPlan(profile);
  const roadmap = publicRoadmaps.find((r) => r.slug === plan.roadmapSlug);
  const hours = roadmap ? studyHours(roadmap.sections) : 0;
  const weeks = weeksAt(hours, Math.max(1, profile.hoursPerWeek));
  const streak = getStreak(currentUser.id);
  const learnerRoadmap = mockStore.getRoadmap(currentUser.id);
  const totalTopics = learnerRoadmap?.phases.reduce((n, p) => n + p.tasks.length, 0) ?? 0;
  const doneTopics = learnerRoadmap?.phases.reduce((n, p) => n + p.tasks.filter((t) => t.completed).length, 0) ?? 0;

  const scope = tagged(profile.goals, "Scope");
  const clients = tagged(profile.goals, "Clients");
  const level = tagged(profile.goals, "Level");
  const otherGoals = profile.goals.filter((g) => !/^(Scope|Clients|Level): /.test(g));

  const inputs: [string, string][] = [
    ["Interest", `${plan.fieldTitle}${profile.interests.length ? `; also ${profile.interests.join(", ")}` : ""}`],
    [
      "Scope",
      [scope ? SCOPE_LABEL[scope] : otherGoals[0], clients ? CLIENTS_LABEL[clients] : null, `${profile.hoursPerWeek} hours a week`]
        .filter(Boolean)
        .join(", "),
    ],
    [
      "Knowledge",
      [level ? LEVEL_LABEL[level] : null, profile.skills.length ? profile.skills.map((s) => `${s.name} (${s.level.toLowerCase()})`).join(", ") : "No skills listed"]
        .filter(Boolean)
        .join("; "),
    ],
  ];

  const stayOnTrack = [
    {
      icon: Map,
      title: "Tracking",
      body: totalTopics ? `${doneTopics} of ${totalTopics} roadmap topics done.` : "Mark topics done as you finish them.",
      href: "/learner/roadmap",
      cta: "Open your roadmap",
    },
    {
      icon: Flame,
      title: "Consistency",
      body:
        streak.current > 0
          ? `${streak.current}-day streak. ${streak.activeToday ? "You've done something today." : "Do one thing today to keep it."}`
          : "Do one thing a day, even a short topic, to start a streak.",
      href: "/learner",
      cta: "See your activity",
    },
    {
      icon: FolderGit2,
      title: "Practice",
      body: "Work through client-style briefs and turn the results into case studies.",
      href: "/learner/practice",
      cta: "Practice briefs",
    },
    {
      icon: ClipboardCheck,
      title: "Assessments",
      body: "A 10-question quiz every week and two monthly exams, each scored out of 10.",
      href: "/learner/assessments",
      cta: "See the schedule",
    },
  ];

  return (
    <div className="max-w-5xl text-ink">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[14px] font-medium text-paddy">{plan.fieldTitle}</p>
          <h1 className="mt-1 font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] leading-[1.05] font-semibold">
            Your plan
          </h1>
          <p className="mt-2 max-w-xl text-[15px] text-ink-soft">
            Built from what you told us: where you could earn, what to learn next, and the careers it leads to.
          </p>
        </div>
      </div>

      {/* What you told us */}
      <section aria-labelledby="inputs-title" className={`${card} mt-8 p-5 sm:p-6`}>
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="inputs-title" className="text-[15px] font-semibold text-ink">
            What you told us
          </h2>
          <Link href="/onboarding/learner" className={link}>
            Edit answers
          </Link>
        </div>
        <dl className="mt-3 grid gap-x-6 gap-y-3 text-[14.5px] sm:grid-cols-3">
          {inputs.map(([k, v]) => (
            <div key={k}>
              <dt className="text-ink-muted">{k}</dt>
              <dd className="mt-0.5 text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <AiCareerPlan
        userId={currentUser.id}
        roadmap={plan.roadmapSlug}
        career={chosenCareerId(profile)}
        hoursPerWeek={Math.max(1, profile.hoursPerWeek)}
        fromWeek={(() => {
          const d = startedOn(profile);
          return d ? Math.max(1, Math.floor((Date.now() - d.getTime()) / (7 * 864e5)) + 1) : 1;
        })()}
        level={level}
        scope={scope}
        device={tagged(profile.goals, "Device")}
      />

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Opportunities */}
        <section aria-labelledby="opps-title" className={`${card} flex flex-col p-6`}>
          <h2 id="opps-title" className={h2}>
            Opportunities
          </h2>
          <p className="mt-1 text-[14px] text-ink-muted">Open projects that match your track</p>
          {plan.opportunities.length > 0 ? (
            <ul className="mt-4 flex flex-col divide-y divide-ink/10">
              {plan.opportunities.map((o) => (
                <li key={o.id} className="py-3 first:pt-0">
                  <p className="text-[15px] font-medium text-ink">{o.title}</p>
                  <p className="mt-0.5 text-[13.5px] text-ink-soft">
                    {o.client}, <span className="tabular-nums">৳{o.budget.toLocaleString("en-IN")}</span>
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-[14.5px] leading-relaxed text-ink-soft">
              No open projects match your track right now. New ones are posted every week; finish a practice brief so
              you&apos;re ready when they are.
            </p>
          )}
          <Link href="/earner/find-projects" className={`${link} mt-auto pt-4`}>
            Browse all projects
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
          </Link>
        </section>

        {/* Roadmap */}
        <section aria-labelledby="roadmap-title" className={`${card} flex flex-col p-6`}>
          <h2 id="roadmap-title" className={h2}>
            Roadmap
          </h2>
          <p className="mt-1 text-[14px] text-ink-muted">What to learn, in order</p>
          <p className="mt-4 text-[16px] font-semibold text-ink">{plan.roadmapTitle}</p>
          <p className="mt-1 text-[14.5px] leading-relaxed text-ink-soft">
            About <span className="tabular-nums">{hours}</span> hours of study. At {profile.hoursPerWeek} hours a week
            that&apos;s roughly <span className="tabular-nums">{weeks}</span> weeks, plus practice briefs.
          </p>
          <div className="mt-auto flex flex-col gap-2 pt-4">
            <Link href="/learner/roadmap" className={link}>
              Your roadmap and progress
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            </Link>
            <Link href={`/roadmaps/${plan.roadmapSlug}`} className={link}>
              Public {plan.fieldTitle} roadmap
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            </Link>
          </div>
        </section>

        {/* Careers */}
        <section aria-labelledby="careers-title" className={`${card} flex flex-col p-6`}>
          <h2 id="careers-title" className={h2}>
            Careers
          </h2>
          <p className="mt-1 text-[14px] text-ink-muted">Where this track can lead</p>
          <ul className="mt-4 flex flex-col divide-y divide-ink/10">
            {plan.careers.map((c) => (
              <li key={c.title} className="py-3 first:pt-0">
                <p className="flex items-start gap-2 text-[15px] font-medium text-ink">
                  <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" strokeWidth={1.5} aria-hidden />
                  {c.title}
                </p>
                <p className="mt-1 text-[13.5px] leading-snug text-ink-soft">{c.why}</p>
                <p className="mt-1 text-[13.5px] text-ink">
                  Typical pay: <span className="tabular-nums">{c.typicalPay}</span>
                </p>
              </li>
            ))}
          </ul>
          <Link href="/learner/careers" className={`${link} mt-auto pt-4`}>
            Compare careers and choose one
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
          </Link>
          <p className="pt-2 text-[13px] text-ink-muted">Pay figures are typical ranges, not guarantees.</p>
        </section>
      </div>

      {/* Stay on track */}
      <section aria-labelledby="track-title" className="mt-10 pb-10">
        <h2 id="track-title" className={h2}>
          How you&apos;ll stay on track
        </h2>
        <p className="mt-1 text-[14.5px] text-ink-soft">A plan only works if you follow it. These keep you moving.</p>
        <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {stayOnTrack.map((s) => {
            const Icon = s.icon;
            return (
              <li key={s.title} className={`${card} flex flex-col p-5`}>
                <p className="flex items-center gap-2 text-[15px] font-semibold text-ink">
                  <Icon className="h-4 w-4 text-paddy" strokeWidth={1.5} aria-hidden />
                  {s.title}
                </p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">{s.body}</p>
                <Link href={s.href} className={`${link} mt-3`}>
                  {s.cta}
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
