"use client";

import { Fragment, useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { realRanking } from "@/lib/cloud";
import { fieldOf } from "@/lib/field";
import {
  TRACK_LABEL,
  getLeaderboard,
  trackFor,
  useEngagementVersion,
  type RankRow,
  type RealLearner,
  type TrackKey,
} from "@/lib/engagement";

const noopSubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

const TRACKS = Object.keys(TRACK_LABEL) as TrackKey[];
const TOP = 10;
const fmt = (n: number) => n.toLocaleString("en-US");

export default function RankingPage() {
  const { currentUser } = useApp();
  useEngagementVersion();
  const isClient = useIsClient();
  const [filter, setFilter] = useState<TrackKey | "all">("all");
  const [real, setReal] = useState<RealLearner[]>([]);

  // Everyone with a real account who has saved their progress at least once.
  useEffect(() => {
    let live = true;
    realRanking().then((rows) => {
      if (live) setReal(rows);
    });
    return () => {
      live = false;
    };
  }, []);

  if (!isClient || !currentUser) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Loading ranking">
        <div className="h-10 w-56 rounded-xl bg-ink/5" />
        <div className="mt-8 h-96 rounded-[20px] bg-ink/5" />
      </div>
    );
  }

  const myTrack = fieldOf(mockStore.getLearnerProfile(currentUser.id)).track;
  const rows = getLeaderboard(currentUser, filter === "all" ? undefined : filter, real);
  const myIndex = rows.findIndex((r) => r.isYou);
  const me = myIndex >= 0 ? rows[myIndex] : null;
  const top = rows.slice(0, TOP);
  const pinMe = me && myIndex >= TOP;

  return (
    <div className="pb-12 text-ink">
      <div className="max-w-[720px]">
        <h1 className="font-display type-semicondensed text-[clamp(32px,4vw,44px)] leading-[1.04] font-semibold">Ranking</h1>
        <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
          Points: quiz rating × 10, exam rating × 20, 5 for each day you learn and 3 for each roadmap topic you finish.
        </p>
      </div>

      {me ? (
        <dl className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-[20px] bg-ink/10 ring-1 ring-ink/10 sm:max-w-[560px]">
          <Stat label={filter === "all" ? "Your rank" : `Your rank in ${TRACK_LABEL[filter]}`} value={`#${myIndex + 1}`} note={`of ${rows.length}`} />
          <Stat label="Points" value={fmt(me.points)} />
          <Stat label="Current streak" value={String(me.streak)} note={me.streak === 1 ? "day" : "days"} />
        </dl>
      ) : (
        <p className="mt-8 rounded-[20px] bg-white px-5 py-4 text-[14.5px] text-ink-soft ring-1 ring-ink/10">
          {myTrack ? (
            <>
              You are on the {TRACK_LABEL[myTrack]} track, so you don&apos;t appear in this list.{" "}
              <button type="button" onClick={() => setFilter(myTrack)} className="font-semibold text-paddy underline-offset-4 hover:underline cursor-pointer">
                Show {TRACK_LABEL[myTrack]}
              </button>
            </>
          ) : (
            <>
              Track filters cover the four tracks with quizzes. You appear under{" "}
              <button type="button" onClick={() => setFilter("all")} className="font-semibold text-paddy underline-offset-4 hover:underline cursor-pointer">
                All tracks
              </button>
              .
            </>
          )}
        </p>
      )}

      <div role="group" aria-label="Filter by track" className="mt-8 flex flex-wrap gap-2">
        {(["all", ...TRACKS] as const).map((t) => {
          const active = filter === t;
          return (
            <button
              key={t}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(t)}
              className={`h-10 rounded-full px-4 text-[14px] font-semibold cursor-pointer ${
                active ? "bg-ink text-white" : "ring-1 ring-inset ring-ink/20 text-ink-soft hover:bg-white"
              }`}
            >
              {t === "all" ? "All tracks" : TRACK_LABEL[t]}
            </button>
          );
        })}
      </div>

      <div className="mt-4 overflow-x-auto rounded-[20px] bg-white ring-1 ring-ink/10">
        <table className="w-full min-w-[620px] text-left text-[14.5px]">
          <caption className="sr-only">
            Leaderboard, {filter === "all" ? "all tracks" : TRACK_LABEL[filter]}, sorted by points
          </caption>
          <thead className="border-b border-ink/10 text-[13px] text-ink-muted">
            <tr>
              <th scope="col" className="w-16 px-5 py-3 font-medium">Rank</th>
              <th scope="col" className="px-3 py-3 font-medium">Name</th>
              <th scope="col" className="px-3 py-3 font-medium">City</th>
              <th scope="col" className="px-3 py-3 font-medium">Track</th>
              <th scope="col" className="px-3 py-3 text-right font-medium">Streak</th>
              <th scope="col" className="px-5 py-3 text-right font-medium">Points</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/10">
            {top.map((r, i) => (
              <Row key={r.id} r={r} rank={i + 1} />
            ))}
            {pinMe && me && (
              <Fragment>
                <tr aria-hidden>
                  <td colSpan={6} className="px-5 py-1.5 text-center text-[13px] text-ink-muted">
                    {myIndex - TOP > 0 ? `${myIndex - TOP} more` : ""}
                  </td>
                </tr>
                <Row r={me} rank={myIndex + 1} />
              </Fragment>
            )}
          </tbody>
        </table>
        {rows.length === 0 && <p className="px-5 py-6 text-[14.5px] text-ink-muted">No learners on this track yet.</p>}
      </div>

      <p className="mt-4 text-[13.5px] text-ink-muted">
        Raise your points by taking this week&apos;s{" "}
        <Link href="/learner/assessments" className="font-semibold text-paddy underline-offset-4 hover:underline">
          quiz and exams
        </Link>
        .
      </p>
    </div>
  );
}

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="bg-white px-5 py-4">
      <dt className="text-[13px] text-ink-muted">{label}</dt>
      <dd className="mt-1">
        <span className="font-display type-condensed text-[32px] leading-none font-semibold tabular-nums">{value}</span>
        {note && <span className="ml-1.5 text-[13.5px] text-ink-muted">{note}</span>}
      </dd>
    </div>
  );
}

function Row({ r, rank }: { r: RankRow; rank: number }) {
  return (
    <tr className={r.isYou ? "bg-paddy-wash" : undefined} aria-current={r.isYou ? "true" : undefined}>
      <td className="px-5 py-3 font-semibold tabular-nums">{rank}</td>
      <td className="px-3 py-3 font-medium">
        {r.handle ? (
          <Link href={`/u/${r.handle}`} className="underline-offset-4 hover:underline">
            {r.name}
          </Link>
        ) : (
          r.name
        )}
        {r.isYou && <span className="ml-2 text-[13px] font-semibold text-paddy-deep">You</span>}
      </td>
      <td className="px-3 py-3 text-ink-soft">{r.city}</td>
      <td className="px-3 py-3 text-ink-soft">{r.field}</td>
      <td className="px-3 py-3 text-right tabular-nums text-ink-soft">
        {r.streak} {r.streak === 1 ? "day" : "days"}
      </td>
      <td className="px-5 py-3 text-right font-semibold tabular-nums">{fmt(r.points)}</td>
    </tr>
  );
}
