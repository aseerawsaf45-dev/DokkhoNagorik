"use client";

import React, { useState, useEffect } from "react";
import { mockStore } from "@/lib/mockStore";
import { LearningResource } from "@/types";
import { Search, BookOpen, Bookmark, CheckCircle2, ExternalLink, Clock } from "lucide-react";

export default function LearningResourcesPage() {
  const [resources, setResources] = useState<LearningResource[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);

  useEffect(() => {
    setResources(mockStore.getResources());
  }, []);

  const handleToggleBookmark = (id: string) => {
    mockStore.toggleBookmarkResource(id);
    setResources(mockStore.getResources());
  };

  const handleToggleComplete = (id: string) => {
    mockStore.toggleCompleteResource(id);
    setResources(mockStore.getResources());
  };

  const categories = [
    "All",
    "Articles",
    "YouTube tutorials",
    "Documentation",
    "Free courses",
    "Practice websites",
    "Books",
    "Tools"
  ];

  const filtered = resources.filter((r) => {
    const matchesSearch =
      r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.skill.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.domain.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === "All" || r.category === selectedCategory;
    const matchesDiff = selectedDifficulty === "All" || r.difficulty === selectedDifficulty;
    const matchesBookmark = !onlyBookmarked || r.bookmarked;
    return matchesSearch && matchesCat && matchesDiff && matchesBookmark;
  });

  return (
    <div className="text-ink">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[14px] font-medium text-paddy">Matched to your roadmap</p>
          <h1 className="mt-1 font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] leading-[1.05] font-semibold">
            Resources
          </h1>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink-soft">
            Guides, courses, documentation and tools, checked by our team and tagged by skill and level.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOnlyBookmarked(!onlyBookmarked)}
          aria-pressed={onlyBookmarked}
          className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-[10px] px-4 text-[14px] font-medium transition-colors ${
            onlyBookmarked
              ? "bg-paddy-wash text-paddy-deep"
              : "text-ink ring-1 ring-inset ring-ink/20 hover:ring-ink/40"
          }`}
        >
          <Bookmark className={`h-4 w-4 ${onlyBookmarked ? "fill-current" : ""}`} strokeWidth={1.5} aria-hidden />
          Saved only
        </button>
      </div>

      <div className="mt-8 rounded-2xl border border-ink/10 bg-white p-4">
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            strokeWidth={1.5}
            aria-hidden
          />
          <input
            type="search"
            aria-label="Search resources"
            placeholder="Search by title, skill or domain"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-10 w-full rounded-[10px] border border-ink/15 bg-white pl-9 pr-3 text-[14.5px] text-ink placeholder:text-ink-muted focus:border-paddy focus:outline-none"
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-3">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Category">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedCategory(c)}
                aria-pressed={selectedCategory === c}
                className={`h-8 rounded-[10px] px-3 text-[13.5px] transition-colors ${
                  selectedCategory === c
                    ? "bg-paddy-wash font-medium text-paddy-deep"
                    : "text-ink-soft hover:bg-field hover:text-ink"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 text-[14px] text-ink-muted">
            Level
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="h-8 rounded-[10px] border border-ink/15 bg-white px-2 text-[14px] text-ink"
            >
              <option value="All">All levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </label>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-ink/10 bg-white p-12 text-center">
          <BookOpen className="mx-auto h-6 w-6 text-ink-muted" strokeWidth={1.5} aria-hidden />
          <h2 className="mt-3 text-[16px] font-medium text-ink">No resources match these filters</h2>
          <p className="mt-1 text-[14px] text-ink-muted">Try another category or a shorter search</p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-ink/10 bg-white p-5 transition-colors hover:border-ink/20"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13.5px] text-ink-muted">{item.category}</span>
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => handleToggleBookmark(item.id)}
                      aria-pressed={!!item.bookmarked}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-[10px] transition-colors hover:bg-field ${
                        item.bookmarked ? "text-paddy" : "text-ink-muted hover:text-ink"
                      }`}
                      title={item.bookmarked ? "Remove from saved" : "Save"}
                      aria-label={item.bookmarked ? `Remove ${item.title} from saved` : `Save ${item.title}`}
                    >
                      <Bookmark className={`h-4 w-4 ${item.bookmarked ? "fill-current" : ""}`} strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleComplete(item.id)}
                      aria-pressed={!!item.completed}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-[10px] transition-colors hover:bg-field ${
                        item.completed ? "text-paddy" : "text-ink-muted hover:text-ink"
                      }`}
                      title={item.completed ? "Mark not done" : "Mark done"}
                      aria-label={item.completed ? `Mark ${item.title} not done` : `Mark ${item.title} done`}
                    >
                      <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-1 block text-[15.5px] font-medium leading-snug line-clamp-2 transition-colors hover:text-paddy ${
                    item.completed ? "text-ink-muted" : "text-ink"
                  }`}
                >
                  {item.title}
                </a>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-field px-2.5 py-0.5 text-[13px] text-ink-soft">{item.skill}</span>
                  <span className="rounded-full bg-field px-2.5 py-0.5 text-[13px] text-ink-soft">{item.difficulty}</span>
                  {item.isPaid ? (
                    <span className="rounded-full bg-[#fbecc4] px-2.5 py-0.5 text-[13px] text-[#8a6410]">Paid</span>
                  ) : (
                    <span className="rounded-full bg-paddy-wash px-2.5 py-0.5 text-[13px] text-paddy-deep">Free</span>
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-ink/10 pt-3">
                <span className="inline-flex items-center gap-1.5 text-[13.5px] text-ink-muted tabular-nums">
                  <Clock className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                  {item.estimatedTime}
                </span>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-paddy hover:underline"
                >
                  Open
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
