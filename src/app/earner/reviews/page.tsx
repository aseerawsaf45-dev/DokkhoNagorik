"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { Review } from "@/types";
import { formatDate } from "@/lib/utils";
import { Star } from "lucide-react";

export default function ReviewsPage() {
  const { currentUser } = useApp();
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    if (!currentUser) return;
    setReviews(mockStore.getReviews(currentUser.id));
  }, [currentUser]);

  if (!currentUser) return null;

  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
      : null;

  return (
    <div className="text-ink space-y-8 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="max-w-[560px]">
          <h1 className="font-display type-semicondensed text-[clamp(32px,4vw,44px)] leading-[1.04] font-semibold">
            Reviews
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
            Ratings clients left after approving your milestones
          </p>
        </div>

        <div className="shrink-0 rounded-2xl bg-white border border-ink/10 px-5 py-4">
          <p className="text-[14px] text-ink-muted">Average rating</p>
          <p className="mt-1 font-display type-semicondensed text-[28px] leading-none font-semibold tabular-nums">
            {averageRating ? `${averageRating} / 5` : "None yet"}
          </p>
          <p className="mt-2 text-[13.5px] text-ink-soft tabular-nums">
            From {reviews.length} review{reviews.length === 1 ? "" : "s"}
          </p>
        </div>
      </div>

      <ul className="space-y-4">
        {reviews.map((rev) => (
          <li key={rev.id} className="rounded-2xl bg-white border border-ink/10 p-6 space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-[16px] font-semibold">{rev.fromUserName}</h2>
                <p className="text-[14px] text-ink-muted">
                  {rev.projectTitle}, {formatDate(rev.createdAt)}
                </p>
              </div>

              <div className="flex items-center gap-0.5 text-[#8a6410]" aria-label={`${rev.rating} out of 5`}>
                {[...Array(Math.floor(rev.rating))].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-haldi text-[#8a6410]" aria-hidden />
                ))}
              </div>
            </div>

            <blockquote className="rounded-xl bg-field px-4 py-3 text-[15px] leading-relaxed text-ink-soft">
              {rev.comment}
            </blockquote>
          </li>
        ))}
      </ul>
    </div>
  );
}
