"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Manual image slideshow: previous/next buttons, dots, arrow keys while focused and an "n of m" counter.
 * No autoplay. Renders a single plain image when there is only one.
 */
export function Slideshow({ images, title, className = "" }: { images: string[]; title: string; className?: string }) {
  const list = images.map((s) => s.trim()).filter(Boolean);
  const [index, setIndex] = useState(0);
  const count = list.length;
  if (count === 0) return null;
  const current = Math.min(index, count - 1);

  if (count === 1) {
    return (
      <div className={`aspect-[16/9] overflow-hidden rounded-xl bg-field ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={list[0]} alt={title} className="h-full w-full object-cover" />
      </div>
    );
  }

  const go = (n: number) => setIndex((n + count) % count);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`${title}, images`}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          go(current - 1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          go(current + 1);
        }
      }}
      className={`rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-paddy focus-visible:ring-offset-2 ${className}`}
    >
      <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-field">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={list[current]}
          src={list[current]}
          alt={`${title}, image ${current + 1} of ${count}`}
          className="h-full w-full object-cover"
        />
        <button
          type="button"
          onClick={() => go(current - 1)}
          aria-label="Previous image"
          className="press absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink ring-1 ring-ink/10 hover:bg-white cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => go(current + 1)}
          aria-label="Next image"
          className="press absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink ring-1 ring-ink/10 hover:bg-white cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <div className="mt-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1">
          {list.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === current ? "true" : undefined}
              className="grid h-6 w-6 place-items-center rounded-full cursor-pointer"
            >
              <span
                aria-hidden
                className={`block h-2 w-2 rounded-full ${i === current ? "bg-paddy" : "bg-ink/20 hover:bg-ink/40"}`}
              />
            </button>
          ))}
        </div>
        <p aria-live="polite" className="text-[13.5px] tabular-nums text-ink-muted">
          {current + 1} of {count}
        </p>
      </div>
    </div>
  );
}
