"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowBigUp, MessageCircle, Trophy } from "lucide-react";
import { challengeStatus, commentsFor, entriesBy, getChallenges, useShowcaseVersion, votesFor } from "@/lib/showcase";

const subscribeNoop = () => () => {};
let clientNow = 0;
const readNow = () => (clientNow ||= Date.now());

/** Earner overview: your showcase entries with votes and comments, and how many challenges are live. */
export function MyShowcaseCard({ userId }: { userId: string }) {
  const now = useSyncExternalStore(subscribeNoop, readNow, () => 0);
  useShowcaseVersion();
  if (!now) return null;
  const mine = entriesBy(userId);
  const votes = mine.reduce((n, e) => n + votesFor(e), 0);
  const comments = mine.reduce((n, e) => n + commentsFor(e.id).length, 0);
  const live = getChallenges(now).filter((c) => challengeStatus(c, now) === "live").length;

  return (
    <section aria-labelledby="my-showcase-h" className="rounded-2xl bg-ink p-6 text-white">
      <h2 id="my-showcase-h" className="font-display type-semicondensed text-[20px] font-semibold">
        Your showcase
      </h2>
      {mine.length ? (
        <>
          <p className="mt-2 text-[14.5px] text-white/75">
            {mine.length} project{mine.length > 1 ? "s" : ""} in the showcase
          </p>
          <p className="mt-3 flex gap-5 text-[15px]">
            <span className="inline-flex items-center gap-1.5">
              <ArrowBigUp className="h-4.5 w-4.5 text-haldi" aria-hidden /> <strong className="tabular-nums">{votes}</strong> votes
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MessageCircle className="h-4 w-4 text-haldi" aria-hidden /> <strong className="tabular-nums">{comments}</strong> comments
            </span>
          </p>
        </>
      ) : (
        <p className="mt-2 text-[14.5px] text-white/75">Post your work so clients and other learners can vote and comment.</p>
      )}
      <div className="mt-5 flex flex-wrap gap-2">
        <Link href="/showcase" className="inline-flex h-10 items-center rounded-full bg-haldi px-4 text-[14px] font-semibold text-ink hover:bg-haldi/90">
          Open showcase
        </Link>
        <Link
          href="/challenges"
          className="inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[14px] font-semibold ring-1 ring-inset ring-white/30 hover:ring-white"
        >
          <Trophy className="h-4 w-4 text-haldi" aria-hidden /> {live} live challenge{live === 1 ? "" : "s"}
        </Link>
      </div>
    </section>
  );
}
