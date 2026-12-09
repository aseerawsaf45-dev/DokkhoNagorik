"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowUpRight, Flame, Users } from "lucide-react";
import { challengeStatus, getChallenges, joinedCount, timeLabel, useShowcaseVersion } from "@/lib/showcase";

const subscribeNoop = () => () => {};
let clientNow = 0;
const readNow = () => (clientNow ||= Date.now());

/** Front page: live and upcoming challenges, with the same dates and counts as /challenges. */
export function TrendingChallenges() {
  const now = useSyncExternalStore(subscribeNoop, readNow, () => 0);
  useShowcaseVersion();
  if (!now) return <div className="h-[330px]" aria-busy="true" />;

  const list = getChallenges(now)
    .filter((c) => challengeStatus(c, now) !== "ended")
    .slice(0, 3);

  return (
    <ul className="divide-y divide-ink/10 border-y border-ink/10">
      {list.map((c) => (
        <li key={c.id}>
          <Link
            href="/challenges"
            className="group grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 py-6 sm:items-center"
          >
            <span className="sm:col-span-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-haldi/40 px-3 py-1 text-[13px] font-semibold">
                <Flame className="h-3.5 w-3.5" aria-hidden /> {c.kind}
              </span>
            </span>
            <span className="sm:col-span-6">
              <span className="block font-display text-[22px] leading-snug font-semibold group-hover:text-paddy">
                {c.title}
              </span>
              <span className="mt-1 block text-[15px] text-ink-soft">{c.brief}</span>
            </span>
            <span className="sm:col-span-2 flex items-center gap-1.5 text-[14px] text-ink-muted">
              <Users className="h-4 w-4" aria-hidden /> {joinedCount(c)} joined
            </span>
            <span className="sm:col-span-2 inline-flex items-center gap-1 text-[14px] font-medium text-paddy sm:justify-end">
              {timeLabel(c, now)} <ArrowUpRight className="h-4 w-4" aria-hidden />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
