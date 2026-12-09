"use client";

import { Suspense, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Flame, Plus, Trophy } from "lucide-react";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";
import { ShowcaseCard } from "@/components/showcase/ShowcaseCard";
import { SubmitDialog } from "@/components/showcase/SubmitDialog";
import { useApp } from "@/context/AppContext";
import {
  challengeStatus,
  commentsFor,
  getChallenges,
  getShowcase,
  SHOWCASE_CATEGORIES,
  timeLabel,
  trendingScore,
  useShowcaseVersion,
  votesFor,
  type ShowcaseCategory,
} from "@/lib/showcase";

const subscribeNoop = () => () => {};
let clientNow = 0;
const readNow = () => (clientNow ||= Date.now());
const shell = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";

type Sort = "trending" | "top" | "new";
const SORTS: { key: Sort; label: string }[] = [
  { key: "trending", label: "Trending" },
  { key: "top", label: "Most voted" },
  { key: "new", label: "Newest" },
];

export default function ShowcasePage() {
  return (
    <div className="relative min-h-screen flex flex-col text-ink">
      <PublicNavbar />
      <main id="main" className={`${shell} flex-1 pt-32 pb-20`}>
        <Suspense fallback={<Skeleton />}>
          <Showcase />
        </Suspense>
      </main>
      <PublicFooter />
    </div>
  );
}

function Skeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading the showcase">
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-[440px] rounded-[24px] bg-ink/5" />
      ))}
    </div>
  );
}

function Showcase() {
  const params = useSearchParams();
  const { currentUser } = useApp();
  const now = useSyncExternalStore(subscribeNoop, readNow, () => 0);
  useShowcaseVersion();
  const [sort, setSort] = useState<Sort>("trending");
  const [cat, setCat] = useState<ShowcaseCategory | "All">("All");
  const [challenge, setChallenge] = useState(params.get("challenge") ?? "");
  const [submitting, setSubmitting] = useState(false);

  if (!now) return <Skeleton />;

  const challenges = getChallenges(now);
  const live = challenges.filter((c) => challengeStatus(c, now) === "live");
  const title = (id?: string) => challenges.find((c) => c.id === id)?.title;
  const all = getShowcase();
  const items = all
    .filter((i) => cat === "All" || i.category === cat)
    .filter((i) => !challenge || i.challengeId === challenge)
    .sort((a, b) =>
      sort === "new"
        ? Date.parse(b.createdAt) - Date.parse(a.createdAt)
        : sort === "top"
          ? votesFor(b) - votesFor(a)
          : trendingScore(b, now) - trendingScore(a, now),
    );
  const totalVotes = all.reduce((n, i) => n + votesFor(i), 0);
  const totalComments = all.reduce((n, i) => n + commentsFor(i.id).length, 0);

  return (
    <>
      <header className="grid gap-8 lg:grid-cols-[1fr_380px] lg:items-end">
        <div>
          <p className="text-[14px] font-semibold uppercase tracking-[0.14em] text-paddy">Project showcase</p>
          <h1 className="mt-3 font-display type-condensed text-[clamp(44px,6vw,76px)] leading-[0.95] font-semibold">
            Show what you made. Learn from what others made.
          </h1>
          <p className="mt-4 max-w-[620px] text-[17px] leading-relaxed text-ink-soft">
            Learners and earners post real work here. Vote for what is good, comment with one thing to improve, and
            enter a challenge to get noticed. Trending is votes and comments, weighted towards recent work.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {currentUser ? (
              <button
                type="button"
                onClick={() => setSubmitting(true)}
                className="press inline-flex h-12 items-center gap-2 rounded-full bg-paddy px-6 text-[15px] font-semibold text-white hover:bg-paddy-deep cursor-pointer"
              >
                <Plus className="h-4.5 w-4.5" aria-hidden /> Submit your work
              </button>
            ) : (
              <Link
                href="/login"
                className="press inline-flex h-12 items-center gap-2 rounded-full bg-paddy px-6 text-[15px] font-semibold text-white hover:bg-paddy-deep"
              >
                Sign in to submit, vote and comment
              </Link>
            )}
            <Link
              href="/challenges"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold ring-1 ring-inset ring-ink/15 hover:ring-paddy"
            >
              <Trophy className="h-4.5 w-4.5 text-haldi" aria-hidden /> Challenges
            </Link>
          </div>
        </div>
        <dl className="glass-strong grid grid-cols-3 gap-2 rounded-[24px] p-5 text-center">
          {[
            ["Projects", all.length],
            ["Votes", totalVotes],
            ["Comments", totalComments],
          ].map(([k, v]) => (
            <div key={k} className="relative z-[2]">
              <dt className="text-[13px] text-ink-muted">{k}</dt>
              <dd className="font-display type-condensed text-[36px] font-semibold tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      {live.length > 0 && (
        <section aria-labelledby="live-h" className="mt-12">
          <h2 id="live-h" className="flex items-center gap-2 text-[15px] font-semibold">
            <Flame className="h-4.5 w-4.5 text-shapla" aria-hidden /> Live challenges
          </h2>
          <ul className="mt-3 flex gap-3 overflow-x-auto pb-2">
            {live.map((c) => (
              <li key={c.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setChallenge(challenge === c.id ? "" : c.id)}
                  aria-pressed={challenge === c.id}
                  className={`rounded-2xl px-4 py-3 text-left ring-1 ring-inset cursor-pointer ${
                    challenge === c.id ? "bg-ink text-white ring-ink" : "bg-white ring-ink/10 hover:ring-paddy"
                  }`}
                >
                  <span className="block text-[14.5px] font-semibold">{c.title}</span>
                  <span className={`block text-[12.5px] ${challenge === c.id ? "text-white/70" : "text-ink-muted"}`}>
                    {timeLabel(c, now)} · show entries
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-8 flex flex-col gap-4 border-y border-ink/10 py-4 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Sort" className="flex gap-1 rounded-full bg-ink/5 p-1">
          {SORTS.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setSort(s.key)}
              aria-pressed={sort === s.key}
              className={`rounded-full px-4 py-2 text-[14px] font-medium cursor-pointer ${
                sort === s.key ? "bg-white text-ink shadow-sm" : "text-ink-soft hover:text-ink"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Category" className="flex flex-wrap gap-1.5">
          {(["All", ...SHOWCASE_CATEGORIES] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`rounded-full px-3 py-1.5 text-[13.5px] font-medium cursor-pointer ${
                cat === c ? "bg-paddy text-white" : "bg-white text-ink-soft ring-1 ring-inset ring-ink/10 hover:text-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {challenge && (
        <p className="mt-4 text-[14.5px]">
          Showing entries for <strong>{title(challenge)}</strong>.{" "}
          <button type="button" onClick={() => setChallenge("")} className="font-semibold text-paddy underline underline-offset-4 cursor-pointer">
            Show everything
          </button>
        </p>
      )}

      {items.length === 0 ? (
        <p className="mt-10 rounded-2xl bg-white p-8 text-center text-ink-soft ring-1 ring-ink/10">
          Nothing here yet. Be the first to submit.
        </p>
      ) : (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, n) => (
            <li key={item.id}>
              <ShowcaseCard
                item={item}
                userId={currentUser?.id}
                userName={currentUser?.name}
                challengeTitle={title(item.challengeId)}
                rank={sort === "trending" && n < 3 ? n + 1 : undefined}
              />
            </li>
          ))}
        </ul>
      )}
      <p className="mt-8 text-[13.5px] text-ink-muted">
        Entries marked Sample, and the starting vote counts, are prototype sample data. Your votes and comments are saved in this browser.
      </p>

      {submitting && currentUser && (
        <SubmitDialog
          user={currentUser}
          challenges={live}
          defaultChallenge={live.some((c) => c.id === challenge) ? challenge : undefined}
          onClose={() => setSubmitting(false)}
        />
      )}
    </>
  );
}
