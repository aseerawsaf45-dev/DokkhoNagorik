"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, ChevronDown, Clock, Sparkles, Wallet } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { fieldOf } from "@/lib/field";
import { PAY_CHECKED, chosenCareerId, matchCareers, withCareer, type Career, type CareerMatch } from "@/lib/careers";
import { ROADMAP_GROUPS } from "@/lib/roadmaps";
import { pathOfCareer } from "@/lib/paths";
import { PathStrip } from "@/components/careers/PathProgress";
import { CareerAdvice } from "@/components/learner/CareerAdvice";

const subscribeNoop = () => () => {};
const usd = ([a, b]: [number, number]) => (a === b ? `$${a}` : `$${a}–$${b}`);
const SHOW = 8;

/** Pay as the sources state it, each figure with its source. No figure is shown without one. */
function PayFacts({ pay }: { pay: Career["pay"] }) {
  const rows: [string, string][] = [];
  if (pay.hourlyUSD) rows.push(["Per hour", `${usd(pay.hourlyUSD)}${pay.hourlyLabel ? `, ${pay.hourlyLabel}` : ""}`]);
  if (pay.projectUSD) rows.push(["Per project", `${usd(pay.projectUSD)} for ${pay.projectNote}`]);
  if (pay.bdMedianMonthlyBDT)
    rows.push(["In Bangladesh", `৳${pay.bdMedianMonthlyBDT.toLocaleString("en-IN")} a month, ${pay.bdNote}`]);
  if (!rows.length) {
    return <p className="text-[13.5px] text-ink-muted">We haven&apos;t found a reliable public figure for this career yet.</p>;
  }
  return (
    <>
      <dl className="space-y-1.5">
        {rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[104px_1fr] gap-3 text-[13.5px]">
            <dt className="text-ink-muted">{k}</dt>
            <dd className="font-medium text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-[12.5px] text-ink-muted">
        Source:{" "}
        {pay.sources.map((x, i) => (
          <span key={x.url}>
            {i > 0 && ", "}
            <a href={x.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">
              {x.name}
            </a>
          </span>
        ))}
        , checked {PAY_CHECKED}.
      </p>
    </>
  );
}

export default function CareersPage() {
  const router = useRouter();
  const { currentUser, refreshData } = useApp();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const [saving, setSaving] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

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

  const field = fieldOf(profile);
  const matches = matchCareers(profile, field.slug);
  const chosen = chosenCareerId(profile);
  // The best matches, plus the chosen career if it ranks lower.
  const shown = matches.filter((m, n) => n < SHOW || m.career.id === chosen);
  const rest = matches.filter((m) => !shown.includes(m));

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
        {matches.length} careers across video, design, writing, marketing, office work, tech and more, ranked by your
        interests, your goal and the {profile.hoursPerWeek} hours a week you have. Each shows what freelancers are paid,
        with the source. Pick one to get your timeline.
      </p>

      <PathStrip careerId={chosen} current={field.slug} />

      <CareerAdvice profile={profile} matches={matches} />

      <ol className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {shown.map((m, n) => {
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
                    {m.career.category} · {m.career.kind === "job" ? "Job" : "Freelance"}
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
                  <Wallet className="h-4 w-4 text-paddy" aria-hidden /> What it pays
                </p>
                <PayFacts pay={m.career.pay} />
              </div>

              {pathOfCareer(m.career.id) && (
                <Link href={`/careers/${pathOfCareer(m.career.id)!.id}`} className="mt-4 w-fit text-[14px] font-semibold text-paddy underline underline-offset-4">
                  See every skill this career needs
                </Link>
              )}

              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                <p className="flex items-center gap-1.5 text-[13.5px] text-ink-muted">
                  <Clock className="h-4 w-4" aria-hidden /> About {m.weeks} weeks of learning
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
      {rest.length > 0 && (
        <section className="mt-10" aria-labelledby="all-careers-h">
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => setShowAll((v) => !v)}
            className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14.5px] font-semibold ring-1 ring-inset ring-ink/25 hover:ring-ink cursor-pointer"
          >
            <span id="all-careers-h">
              {showAll ? "Hide" : "See"} {rest.length} more careers
            </span>
            <ChevronDown className={`h-4 w-4 transition-transform ${showAll ? "rotate-180" : ""}`} aria-hidden />
          </button>
          {showAll &&
            ROADMAP_GROUPS.filter((g) => rest.some((m) => m.career.category === g)).map((g) => (
              <div key={g} className="mt-6">
                <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-muted">{g}</h3>
                <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {rest
                    .filter((m) => m.career.category === g)
                    .map((m) => (
                      <li key={m.career.id} className="flex flex-col rounded-[18px] bg-white p-5 ring-1 ring-ink/10">
                        <span className="flex items-baseline justify-between gap-3">
                          <span className="text-[17px] font-semibold">{m.career.title}</span>
                          <span className="text-[13px] font-semibold text-paddy tabular-nums">{m.score}%</span>
                        </span>
                        <span className="mt-1 text-[13.5px] leading-relaxed text-ink-soft">{m.career.why}</span>
                        <span className="mt-3 block">
                          <PayFacts pay={m.career.pay} />
                        </span>
                        <button
                          type="button"
                          onClick={() => choose(m)}
                          disabled={saving !== null}
                          className="mt-4 inline-flex h-10 w-fit items-center gap-1.5 rounded-full px-4 text-[14px] font-semibold ring-1 ring-inset ring-ink/25 hover:ring-ink cursor-pointer disabled:opacity-60"
                        >
                          {saving === m.career.id ? "Building your timeline…" : "Choose this career"}
                          <ArrowRight className="h-4 w-4" aria-hidden />
                        </button>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
        </section>
      )}
      <p className="mt-6 pb-10 text-[13px] text-ink-muted">
        Pay figures come from public rate guides and salary sites, linked on each career. Most are international freelance
        rates: beginners in Bangladesh usually start lower, and pay depends on your skill, portfolio and clients. You can
        change your career any time.
      </p>
    </div>
  );
}
