"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { CalendarClock, Check, Gift, Users } from "lucide-react";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";
import { SubmitDialog } from "@/components/showcase/SubmitDialog";
import { useApp } from "@/context/AppContext";
import {
  challengeStatus,
  getChallenges,
  getShowcase,
  hasJoined,
  joinChallenge,
  joinedCount,
  timeLabel,
  useShowcaseVersion,
  votesFor,
  type Challenge,
  type ChallengeStatus,
} from "@/lib/showcase";

const subscribeNoop = () => () => {};
let clientNow = 0;
const readNow = () => (clientNow ||= Date.now());
const shell = "mx-auto w-full max-w-[1100px] px-5 sm:px-8";
const ORDER: Record<ChallengeStatus, number> = { live: 0, upcoming: 1, ended: 2 };
const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

export default function ChallengesPage() {
  const { currentUser } = useApp();
  const now = useSyncExternalStore(subscribeNoop, readNow, () => 0);
  useShowcaseVersion();
  const [entering, setEntering] = useState<string | null>(null);

  const challenges = now ? getChallenges(now).sort((a, b) => ORDER[challengeStatus(a, now)] - ORDER[challengeStatus(b, now)]) : [];
  const live = challenges.filter((c) => challengeStatus(c, now) === "live");

  return (
    <div className="relative min-h-screen flex flex-col text-ink">
      <PublicNavbar />
      <main id="main" className={`${shell} flex-1 pt-32 pb-20`}>
        <p className="text-[14px] font-semibold uppercase tracking-[0.14em] text-paddy">Challenges and campaigns</p>
        <h1 className="mt-3 max-w-[760px] font-display type-condensed text-[clamp(44px,6vw,72px)] leading-[0.95] font-semibold">
          Short briefs. Real deadlines. Work you can show.
        </h1>
        <p className="mt-4 max-w-[620px] text-[17px] leading-relaxed text-ink-soft">
          Join a challenge, make something in the time given and enter it in the{" "}
          <Link href="/showcase" className="font-semibold text-paddy underline underline-offset-4">
            showcase
          </Link>
          . The most voted entries get featured, reviewed or invited to paid work.
        </p>

        {!now ? (
          <div className="mt-10 grid gap-5" aria-busy="true" aria-label="Loading challenges">
            {[0, 1].map((i) => (
              <div key={i} className="h-60 rounded-[24px] bg-ink/5" />
            ))}
          </div>
        ) : (
          <ol className="mt-10 grid gap-5">
            {challenges.map((c) => (
              <li key={c.id}>
                <ChallengeCard c={c} now={now} userId={currentUser?.id} onEnter={() => setEntering(c.id)} />
              </li>
            ))}
          </ol>
        )}
        <p className="mt-8 text-[13.5px] text-ink-muted">
          Challenges and prizes are examples for the prototype; joined counts are real joins by demo accounts and you. Dates move with the current month so there is always something live.
        </p>
      </main>
      <PublicFooter />

      {entering && currentUser && (
        <SubmitDialog user={currentUser} challenges={live} defaultChallenge={entering} onClose={() => setEntering(null)} />
      )}
    </div>
  );
}

function ChallengeCard({ c, now, userId, onEnter }: { c: Challenge; now: number; userId?: string; onEnter: () => void }) {
  const status = challengeStatus(c, now);
  const joined = userId ? hasJoined(c.id, userId) : false;
  const entries = getShowcase()
    .filter((i) => i.challengeId === c.id)
    .sort((a, b) => votesFor(b) - votesFor(a));
  const badge =
    status === "live" ? "bg-shapla text-white" : status === "upcoming" ? "bg-haldi text-ink" : "bg-ink/10 text-ink-soft";

  return (
    <article className={`glass-strong rounded-[24px] p-6 sm:p-8 ${status === "ended" ? "opacity-80" : ""}`}>
      <div className="relative z-[2] grid gap-6 md:grid-cols-[1fr_260px]">
        <div>
          <p className="flex flex-wrap items-center gap-2 text-[13px] font-semibold">
            <span className={`rounded-full px-2.5 py-0.5 ${badge}`}>{status === "live" ? "Live" : status === "upcoming" ? "Upcoming" : "Ended"}</span>
            <span className="text-ink-muted">
              {c.kind} · {c.category}
            </span>
          </p>
          <h2 className="mt-3 font-display type-semicondensed text-[clamp(26px,3vw,34px)] leading-tight font-semibold">{c.title}</h2>
          <p className="mt-2 text-[15.5px] leading-relaxed text-ink-soft">{c.brief}</p>
          <ul className="mt-4 space-y-1.5">
            {c.rules.map((r) => (
              <li key={r} className="flex gap-2 text-[14.5px]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-paddy" aria-hidden /> {r}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl bg-white/70 p-5 ring-1 ring-ink/10">
          <p className="flex items-center gap-2 text-[14px]">
            <CalendarClock className="h-4 w-4 text-ink-muted" aria-hidden />
            <span>
              <strong>{timeLabel(c, now)}</strong>
              <span className="block text-[12.5px] text-ink-muted">
                {fmt(c.startsAt)} to {fmt(c.endsAt)}
              </span>
            </span>
          </p>
          <p className="flex items-center gap-2 text-[14px]">
            <Users className="h-4 w-4 text-ink-muted" aria-hidden />
            <span>
              <strong className="tabular-nums">{joinedCount(c)}</strong> joined · {entries.length} {entries.length === 1 ? "entry" : "entries"}
            </span>
          </p>
          <p className="flex items-start gap-2 text-[14px]">
            <Gift className="mt-0.5 h-4 w-4 shrink-0 text-haldi" aria-hidden /> {c.prize}
          </p>

          {status !== "ended" &&
            (!userId ? (
              <Link
                href="/login"
                className="press mt-1 inline-flex h-11 items-center justify-center rounded-full bg-paddy text-[14.5px] font-semibold text-white hover:bg-paddy-deep"
              >
                Sign in to join
              </Link>
            ) : status === "upcoming" ? (
              <button
                type="button"
                onClick={() => joinChallenge(c.id, userId)}
                disabled={joined}
                className="press mt-1 inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-paddy text-[14.5px] font-semibold text-white hover:bg-paddy-deep disabled:bg-paddy-wash disabled:text-paddy-deep cursor-pointer disabled:cursor-default"
              >
                {joined ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden /> You&apos;re in. We&apos;ll remind you
                  </>
                ) : (
                  "Join"
                )}
              </button>
            ) : (
              <div className="mt-1 flex flex-col gap-2">
                {!joined && (
                  <button
                    type="button"
                    onClick={() => joinChallenge(c.id, userId)}
                    className="press inline-flex h-11 items-center justify-center rounded-full bg-white text-[14.5px] font-semibold ring-1 ring-inset ring-ink/15 hover:ring-paddy cursor-pointer"
                  >
                    Join
                  </button>
                )}
                <button
                  type="button"
                  onClick={onEnter}
                  className="press inline-flex h-11 items-center justify-center rounded-full bg-paddy text-[14.5px] font-semibold text-white hover:bg-paddy-deep cursor-pointer"
                >
                  {joined ? "Submit your entry" : "Join and submit an entry"}
                </button>
              </div>
            ))}
          {entries.length > 0 && (
            <Link href={`/showcase?challenge=${c.id}`} className="text-center text-[14px] font-semibold text-paddy underline underline-offset-4">
              {status === "ended" ? "See winning entries" : "See entries and vote"}
            </Link>
          )}
        </div>
      </div>
      {entries.length > 0 && (
        <ol className="relative z-[2] mt-6 flex flex-wrap gap-2 border-t border-ink/10 pt-4 text-[13.5px]">
          <li className="font-semibold text-ink-muted">Leading:</li>
          {entries.slice(0, 3).map((e, n) => (
            <li key={e.id} className="rounded-full bg-field px-3 py-0.5">
              #{n + 1} {e.title} · {votesFor(e)} votes
            </li>
          ))}
        </ol>
      )}
    </article>
  );
}
