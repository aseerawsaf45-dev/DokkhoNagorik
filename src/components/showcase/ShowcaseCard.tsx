"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowBigUp, ExternalLink, MessageCircle, Trophy } from "lucide-react";
import {
  addComment,
  commentsFor,
  hasVoted,
  toggleVote,
  votesFor,
  type ShowcaseItem,
} from "@/lib/showcase";

const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
const initials = (n: string) => n.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

const GRADIENT: Record<string, string> = {
  Design: "from-shapla/80 to-haldi/70",
  Frontend: "from-paddy to-paddy-deep",
  Backend: "from-ink to-paddy-deep",
  "Data & AI": "from-paddy-deep to-haldi/80",
  "Video & content": "from-shapla to-ink",
  Marketing: "from-haldi to-paddy",
};

export function ShowcaseCard({
  item,
  userId,
  userName,
  challengeTitle,
  rank,
}: {
  item: ShowcaseItem;
  userId?: string;
  userName?: string;
  challengeTitle?: string;
  rank?: number;
}) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const votes = votesFor(item);
  const voted = userId ? hasVoted(item.id, userId) : false;
  const comments = commentsFor(item.id);
  const mine = userId && item.ownerId === userId;

  const send = (e: FormEvent) => {
    e.preventDefault();
    if (!userName || text.trim().length < 2) return;
    addComment(item.id, userName, text);
    setText("");
  };

  return (
    <article className="glass-strong flex h-full flex-col overflow-hidden rounded-[24px]">
      <div className="relative z-[2] aspect-[16/9] overflow-hidden bg-ink">
        {item.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.imageUrl} alt="" loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <div className={`theme-light flex h-full w-full items-end bg-gradient-to-br ${GRADIENT[item.category] ?? GRADIENT.Frontend} p-5`}>
            <span className="font-display type-condensed text-[34px] leading-none font-semibold text-white/90">{item.category}</span>
          </div>
        )}
        {rank !== undefined && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-haldi px-2.5 py-1 text-[12.5px] font-bold text-ink">
            <Trophy className="h-3.5 w-3.5" aria-hidden /> #{rank}
          </span>
        )}
      </div>

      <div className="relative z-[2] flex flex-1 flex-col p-5">
        <p className="flex flex-wrap items-center gap-x-2 text-[12.5px] font-medium text-ink-muted">
          <span className="text-paddy">{item.category}</span>
          {challengeTitle && <span>· Entry for {challengeTitle}</span>}
          {item.demo && <span>· Demo account</span>}
        </p>
        <h3 className="mt-1 font-display text-[20px] leading-snug font-semibold">{item.title}</h3>
        <p className="mt-2 line-clamp-3 text-[14.5px] leading-relaxed text-ink-soft">{item.summary}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {item.tags.map((t) => (
            <li key={t} className="rounded-full bg-field px-2.5 py-0.5 text-[12px] text-ink-soft">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <div className="flex min-w-0 items-center gap-2">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-paddy-wash text-[12px] font-semibold text-paddy-deep">
              {initials(item.ownerName)}
            </span>
            <span className="min-w-0 text-[13.5px] leading-tight">
              {item.handle ? (
                <Link href={`/u/${item.handle}`} className="block truncate font-semibold hover:text-paddy hover:underline">
                  {item.ownerName}
                </Link>
              ) : (
                <span className="block truncate font-semibold">{item.ownerName}</span>
              )}
              <span className="text-ink-muted">{fmt(item.createdAt)}</span>
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            {item.url && (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${item.title} (new tab)`}
                className="grid h-9 w-9 place-items-center rounded-full text-ink-soft hover:bg-ink/5"
              >
                <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
            )}
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[13.5px] font-medium text-ink-soft hover:bg-ink/5 cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              <span className="tabular-nums">{comments.length}</span>
              <span className="sr-only">comments</span>
            </button>
            {userId ? (
              <button
                type="button"
                onClick={() => toggleVote(item.id, userId)}
                aria-pressed={voted}
                disabled={!!mine}
                title={mine ? "You can't vote for your own work" : voted ? "Remove your vote" : "Vote for this"}
                className={`press inline-flex h-9 items-center gap-1 rounded-full px-3 text-[13.5px] font-semibold cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${
                  voted ? "bg-paddy text-white" : "bg-white text-ink ring-1 ring-inset ring-ink/15 hover:ring-paddy"
                }`}
              >
                <ArrowBigUp className={`h-4.5 w-4.5 ${voted ? "fill-current" : ""}`} aria-hidden />
                <span className="tabular-nums">{votes}</span>
                <span className="sr-only">votes</span>
              </button>
            ) : (
              <Link
                href="/login"
                title="Sign in to vote"
                className="inline-flex h-9 items-center gap-1 rounded-full bg-white px-3 text-[13.5px] font-semibold ring-1 ring-inset ring-ink/15 hover:ring-paddy"
              >
                <ArrowBigUp className="h-4.5 w-4.5" aria-hidden />
                <span className="tabular-nums">{votes}</span>
                <span className="sr-only">votes, sign in to vote</span>
              </Link>
            )}
          </div>
        </div>

        {open && (
          <div className="mt-4 border-t border-ink/10 pt-4">
            {comments.length === 0 ? (
              <p className="text-[13.5px] text-ink-muted">No comments yet. Say what works and one thing to improve.</p>
            ) : (
              <ul className="space-y-3">
                {comments.map((c) => (
                  <li key={c.id} className="text-[14px]">
                    <p className="font-semibold">
                      {c.author} <span className="font-normal text-ink-muted">· {fmt(c.at)}</span>
                    </p>
                    <p className="mt-0.5 text-ink-soft break-words">{c.text}</p>
                  </li>
                ))}
              </ul>
            )}
            {userName ? (
              <form onSubmit={send} className="mt-3 flex gap-2">
                <label className="sr-only" htmlFor={`c-${item.id}`}>
                  Add a comment
                </label>
                <input
                  id={`c-${item.id}`}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  maxLength={500}
                  placeholder="Add a helpful comment"
                  className="h-10 min-w-0 flex-1 rounded-full bg-white px-4 text-[14px] ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy"
                />
                <button
                  type="submit"
                  disabled={text.trim().length < 2}
                  className="h-10 rounded-full bg-paddy px-4 text-[14px] font-semibold text-white disabled:opacity-50 cursor-pointer"
                >
                  Post
                </button>
              </form>
            ) : (
              <p className="mt-3 text-[13.5px]">
                <Link href="/login" className="font-semibold text-paddy underline underline-offset-4">
                  Sign in
                </Link>{" "}
                to comment.
              </p>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
