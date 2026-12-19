"use client";

import React, { useState, useSyncExternalStore } from "react";
import { useApp } from "@/context/AppContext";
import { addFeaturedComment, getFeatured, TRACK_LABEL, useEngagementVersion, type Featured } from "@/lib/engagement";

const card = "rounded-[20px] bg-white ring-1 ring-ink/10";
const MAX = 600;
const subscribeNoop = () => () => {};

function formatWeek(week: string) {
  const m = week.match(/^(\d{4})-W(\d{2})$/);
  return m ? `Week ${Number(m[2])}, ${m[1]}` : week;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export default function FeaturedWorkPage() {
  const { currentUser } = useApp();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  useEngagementVersion();

  return (
    <div className="max-w-3xl text-ink">
      <h1 className="font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] leading-[1.05] font-semibold">
        Featured work
      </h1>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
        Each week a reviewer picks learner projects worth studying and explains why. Read the comment, then add your own.
      </p>
      <p className="mt-2 text-[13.5px] text-ink-muted">The featured learners on this page are demo examples.</p>

      {!isClient || !currentUser ? (
        <div className="mt-8 flex flex-col gap-6" aria-busy="true" aria-label="Loading featured work">
          {[0, 1].map((i) => (
            <div key={i} className={`${card} h-[420px]`} />
          ))}
        </div>
      ) : (
        <ol className="mt-8 flex flex-col gap-8 pb-10">
          {getFeatured().map((f) => (
            <li key={f.id}>
              <FeaturedCard item={f} author={currentUser.name} />
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

function FeaturedCard({ item, author }: { item: Featured; author: string }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const fieldId = `comment-${item.id}`;
  const countId = `${fieldId}-count`;
  const errorId = `${fieldId}-error`;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) {
      setError("Write a comment before posting.");
      return;
    }
    addFeaturedComment(item.id, author, text);
    setText("");
    setError("");
  };

  return (
    <article aria-labelledby={`${item.id}-title`} className={`${card} overflow-hidden`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {item.imageUrl && <img src={item.imageUrl} alt="" className="aspect-[16/9] w-full object-cover" loading="lazy" />}

      <div className="p-5 sm:p-7">
        <p className="text-[13.5px] text-ink-muted">
          {TRACK_LABEL[item.track]}, featured in {formatWeek(item.week).toLowerCase()}
        </p>
        <h2
          id={`${item.id}-title`}
          className="mt-1 font-display type-semicondensed text-[24px] leading-tight font-semibold text-ink"
        >
          {item.title}
        </h2>
        <p className="mt-1 text-[14.5px] text-ink-soft">
          By {item.name}, {item.city}
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-ink">{item.summary}</p>

        <figure className="mt-6 rounded-[16px] bg-paddy-wash px-5 py-5">
          <blockquote className="text-[16.5px] leading-relaxed text-ink">
            <p>&ldquo;{item.mentor.comment}&rdquo;</p>
          </blockquote>
          <figcaption className="mt-3 text-[14px] text-ink-soft">
            <span className="font-semibold text-ink">{item.mentor.name}</span>, {item.mentor.role}
          </figcaption>
        </figure>

        <section aria-labelledby={`${item.id}-comments`} className="mt-7 border-t border-ink/10 pt-5">
          <h3 id={`${item.id}-comments`} className="text-[15px] font-semibold text-ink">
            Comments <span className="font-normal text-ink-muted tabular-nums">({item.comments.length})</span>
          </h3>

          {item.comments.length > 0 ? (
            <ul className="mt-3 flex flex-col divide-y divide-ink/10">
              {item.comments.map((c) => (
                <li key={c.id} className="py-3">
                  <p className="text-[13.5px]">
                    <span className="font-semibold text-ink">{c.author}</span>{" "}
                    <time dateTime={c.at} className="text-ink-muted">
                      {formatDate(c.at)}
                    </time>
                  </p>
                  <p className="mt-1 whitespace-pre-line text-[14.5px] leading-relaxed text-ink-soft">{c.text}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-[14px] text-ink-muted">No comments yet. Say what you learned from this project.</p>
          )}

          <form onSubmit={submit} className="mt-4" noValidate>
            <label htmlFor={fieldId} className="block text-[14px] font-medium text-ink">
              Your comment
            </label>
            <textarea
              id={fieldId}
              value={text}
              maxLength={MAX}
              rows={3}
              onChange={(e) => {
                setText(e.target.value);
                if (error) setError("");
              }}
              aria-invalid={!!error}
              aria-describedby={error ? `${countId} ${errorId}` : countId}
              className="mt-2 w-full rounded-xl bg-white px-4 py-3 text-[15px] text-ink ring-1 ring-inset ring-ink/15 placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-paddy"
              placeholder="What would you do differently, or what did you learn from it?"
            />
            <div className="mt-1.5 flex items-start justify-between gap-4">
              <p id={errorId} role="alert" className="text-[13.5px] font-medium text-shapla">
                {error}
              </p>
              <p id={countId} className="shrink-0 text-[13px] text-ink-muted tabular-nums">
                {text.length} of {MAX} characters
              </p>
            </div>
            <button
              type="submit"
              className="press mt-3 h-11 rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep"
            >
              Post comment
            </button>
          </form>
        </section>
      </div>
    </article>
  );
}
