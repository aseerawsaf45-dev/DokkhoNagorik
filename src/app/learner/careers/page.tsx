"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Clock, Sparkles, TrendingUp } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { trackFor, TRACK_LABEL } from "@/lib/engagement";
import { chosenCareerId, matchCareers, withCareer, type CareerMatch } from "@/lib/careers";
import { CareerAdvice } from "@/components/learner/CareerAdvice";

const subscribeNoop = () => () => {};
const taka = (n: number) => `৳${n.toLocaleString("en-IN")}`;

function PayLadder({ pay }: { pay: CareerMatch["career"]["pay"] }) {
  const max = pay.year3;
  const rows: [string, number][] = [
    ["When you start", pay.start],
    ["After 1 year", pay.year1],
    ["After 3 years", pay.year3],
  ];
  return (
    <dl className="space-y-2">
      {rows.map(([label, value], n) => (
        <div key={label} className="grid grid-cols-[104px_1fr_auto] items-center gap-3 text-[13.5px]">
          <dt className="text-ink-muted">{label}</dt>
          <dd aria-hidden className="h-2.5 overflow-hidden rounded-full bg-ink/[0.07]">
            <span
              className={`block h-full rounded-full ${n === 2 ? "bg-paddy" : n === 1 ? "bg-paddy/70" : "bg-haldi"}`}
              style={{ width: `${Math.max(8, (value / max) * 100)}%` }}
            />
          </dd>
          <dd className="font-semibold tabular-nums text-ink">{taka(value)}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function CareersPage() {
  const router = useRouter();
  const { currentUser, refreshData } = useApp();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const [saving, setSaving] = useState<string | null>(null);

  if (!isClient || !currentUser) {
    return <div className="h-96 max-w-5xl rounded-[20px] bg-ink/5" aria-busy="true" aria-label="Loading careers" />;
  }

  const profile = mockStore.getLearnerProfile(currentUser.id);
  if (!profile) {
    return (
      <div className="max-w-2xl text-ink">
        <h1 className="font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] font-semibold">Careers that fit you</h1>
        <p className="mt-4 text-[15px] text-ink-soft">Answer the short survey first, so we can match careers to you.</p>
        <Link
          href="/onboarding/learner"
          className="press mt-5 inline-flex h-11 items-center rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep"
        >
          Take the survey
        </Link>
      </div>
    );
  }

  const picked = trackFor(profile.targetDomain);
  const matches = matchCareers(profile, picked);
  const chosen = chosenCareerId(profile);

  const choose = (m: CareerMatch) => {
    setSaving(m.career.id);
    mockStore.saveLearnerProfile(withCareer(profile, m.career));
    refreshData();
    router.push("/learner/timeline");
  };

  return (
    <div className="max-w-5xl text-ink">
      <p className="inline-flex items-center gap-1.5 text-[14px] font-medium text-paddy">
        <Sparkles className="h-4 w-4" aria-hidden /> Matched from your survey, explained by AI
      </p>
      <h1 className="mt-1 font-display type-semicondensed text-[clamp(30px,3.6vw,44px)] leading-[1.05] font-semibold">
        Careers that fit you
      </h1>
      <p className="mt-2 max-w-2xl text-[15.5px] leading-relaxed text-ink-soft">
        Ranked by your interests, your goal and the {profile.hoursPerWeek} hours a week you have. Each one shows how
        income typically grows, so you can choose with your eyes open. Pick one to get your timeline.
      </p>

      <CareerAdvice profile={profile} matches={matches} />

      <ol className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {matches.map((m, n) => {
          const isChosen = chosen === m.career.id;
          const top = n === 0;
          return (
            <li
              key={m.career.id}
              className={`flex flex-col rounded-[22px] bg-white p-6 ring-1 ${
                isChosen ? "ring-2 ring-paddy" : top ? "ring-paddy/40" : "ring-ink/10"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p lang="bn" className="font-display text-[14px] text-paddy">
                    {m.career.bn}
                  </p>
                  <h2 className="mt-0.5 font-display type-semicondensed text-[24px] leading-tight font-semibold">
                    {m.career.title}
                  </h2>
                  <p className="mt-1 text-[13.5px] text-ink-muted">
                    {TRACK_LABEL[m.career.track]} · {m.career.kind === "job" ? "Job" : "Freelance"} · {m.career.demand} demand
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-display type-condensed text-[34px] leading-none font-semibold text-paddy tabular-nums">
                    {m.score}%
                  </p>
                  <p className="mt-1 text-[12px] text-ink-muted">match</p>
                </div>
              </div>

              {(top || isChosen) && (
                <p className="mt-3 w-fit rounded-full bg-haldi/40 px-2.5 py-0.5 text-[12px] font-semibold">
                  {isChosen ? "Your choice" : "Best match"}
                </p>
              )}

              <p className="mt-4 text-[14.5px] leading-relaxed text-ink-soft">{m.career.why}</p>

              <ul className="mt-3 space-y-1.5">
                {m.reasons.map((r) => (
                  <li key={r} className="flex gap-2 text-[13.5px] text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-paddy" aria-hidden /> {r}
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-2xl bg-field p-4">
                <p className="mb-3 flex items-center gap-1.5 text-[13.5px] font-semibold">
                  <TrendingUp className="h-4 w-4 text-paddy" aria-hidden /> How income can grow (per month)
                </p>
                <PayLadder pay={m.career.pay} />
              </div>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                <p className="flex items-center gap-1.5 text-[13.5px] text-ink-muted">
                  <Clock className="h-4 w-4" aria-hidden /> About {m.weeks} weeks to job-ready
                </p>
                <button
                  type="button"
                  onClick={() => choose(m)}
                  disabled={saving !== null}
                  className={`press inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-[14.5px] font-semibold cursor-pointer disabled:opacity-60 ${
                    isChosen || top ? "bg-paddy text-white hover:bg-paddy-deep" : "ring-1 ring-inset ring-ink/25 hover:ring-ink"
                  }`}
                >
                  {saving === m.career.id ? "Building your timeline…" : isChosen ? "View my timeline" : "Choose this career"}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="mt-6 pb-10 text-[13px] text-ink-muted">
        Income figures are typical ranges in Bangladesh for the demo, not guarantees. You can change your career any time.
      </p>
    </div>
  );
}
