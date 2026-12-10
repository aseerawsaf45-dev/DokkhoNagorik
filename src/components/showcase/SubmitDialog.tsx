"use client";

import { handleFor } from "@/lib/handle";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, X } from "lucide-react";
import { mockStore } from "@/lib/mockStore";
import { logActivity } from "@/lib/engagement";
import { SHOWCASE_CATEGORIES, submitEntry, type Challenge, type ShowcaseCategory } from "@/lib/showcase";
import type { User } from "@/types";

const input =
  "h-11 w-full rounded-xl bg-white px-4 text-[15px] text-ink ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy";

/** Put a project in the showcase, optionally as an entry to a live challenge. Can start from a portfolio case study. */
export function SubmitDialog({
  user,
  challenges,
  defaultChallenge,
  onClose,
}: {
  user: User;
  challenges: Challenge[];
  defaultChallenge?: string;
  onClose: () => void;
}) {
  const portfolio = mockStore.getPortfolioProjects(user.id);
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [url, setUrl] = useState("");
  const [tags, setTags] = useState("");
  const [category, setCategory] = useState<ShowcaseCategory>(challenges.find((c) => c.id === defaultChallenge)?.category ?? "Design");
  const [challengeId, setChallengeId] = useState(defaultChallenge ?? "");
  const [imageUrl, setImageUrl] = useState<string | undefined>();
  const [portfolioId, setPortfolioId] = useState<string | undefined>();
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const first = useRef<HTMLSelectElement | HTMLInputElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      opener?.focus?.();
    };
  }, []);

  const fromPortfolio = (id: string) => {
    const p = portfolio.find((x) => x.id === id);
    setPortfolioId(p?.id);
    if (!p) {
      setImageUrl(undefined);
      return;
    }
    setTitle(p.title);
    setSummary(p.description);
    setUrl(p.projectUrl ?? "");
    setTags(p.skillsUsed.slice(0, 3).join(", "));
    setImageUrl(p.imageUrl);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 4 || summary.trim().length < 20) {
      setError("Give it a title and a summary of at least 20 characters: what you made, for whom, and what changed.");
      return;
    }
    if (url && !/^https?:\/\/\S+\.\S+/.test(url.trim())) {
      setError("The link should start with https://");
      return;
    }
    submitEntry({
      ownerId: user.id,
      ownerName: user.name,
      handle: handleFor(user),
      title: title.trim(),
      summary: summary.trim(),
      category,
      imageUrl,
      url: url.trim() || undefined,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 4),
      challengeId: challengeId || undefined,
    }, portfolioId);
    logActivity(user.id);
    setDone(true);
  };

  const live = challenges;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="submit-title"
        className="relative w-full max-w-[560px] max-h-[90vh] overflow-y-auto rounded-[24px] bg-field p-6 sm:p-8 text-ink shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full hover:bg-ink/5 cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>

        {done ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-paddy" aria-hidden />
            <h2 id="submit-title" className="mt-4 font-display type-semicondensed text-[28px] font-semibold">
              Your work is in the showcase
            </h2>
            <p className="mt-2 text-[15.5px] text-ink-soft">
              Other learners can now vote and comment. It also shows on your CV under experience.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="press mt-6 inline-flex h-11 items-center rounded-full bg-paddy px-6 text-[14.5px] font-semibold text-white hover:bg-paddy-deep cursor-pointer"
            >
              See it
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2 id="submit-title" className="pr-10 font-display type-semicondensed text-[28px] leading-tight font-semibold">
              Submit your work
            </h2>
            <p className="mt-1.5 text-[14.5px] text-ink-soft">Show what you made. People vote and leave feedback.</p>

            {portfolio.length > 0 && (
              <label className="mt-5 block">
                <span className="mb-1.5 block text-[14px] font-medium">Start from a portfolio case study</span>
                <select
                  ref={first as React.RefObject<HTMLSelectElement>}
                  defaultValue=""
                  onChange={(e) => fromPortfolio(e.target.value)}
                  className={input}
                >
                  <option value="">Write a new one</option>
                  {portfolio.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </label>
            )}

            <label className="mt-4 block">
              <span className="mb-1.5 block text-[14px] font-medium">Enter a challenge</span>
              <select
                value={challengeId}
                onChange={(e) => {
                  setChallengeId(e.target.value);
                  const c = live.find((x) => x.id === e.target.value);
                  if (c) setCategory(c.category);
                }}
                className={input}
              >
                <option value="">No, just the showcase</option>
                {live.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="mt-4 block">
              <span className="mb-1.5 block text-[14px] font-medium">Title</span>
              <input
                ref={portfolio.length ? undefined : (first as React.RefObject<HTMLInputElement>)}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={90}
                className={input}
              />
            </label>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-[14px] font-medium">Summary</span>
              <textarea
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                rows={3}
                maxLength={400}
                placeholder="What you made, for whom, and what changed because of it"
                className="w-full rounded-xl bg-white px-4 py-3 text-[15px] ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy"
              />
            </label>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block">
                <span className="mb-1.5 block text-[14px] font-medium">Category</span>
                <select value={category} onChange={(e) => setCategory(e.target.value as ShowcaseCategory)} className={input}>
                  {SHOWCASE_CATEGORIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[14px] font-medium">
                  Tools <span className="font-normal text-ink-muted">(comma separated)</span>
                </span>
                <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="Figma, Canva" className={input} />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-[14px] font-medium">
                Link <span className="font-normal text-ink-muted">(optional)</span>
              </span>
              <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://" inputMode="url" className={input} />
            </label>
            {error && (
              <p role="alert" className="mt-3 text-[14px] font-medium text-shapla">
                {error}
              </p>
            )}
            <button
              type="submit"
              className="press mt-5 inline-flex h-12 w-full items-center justify-center rounded-full bg-paddy text-[15px] font-semibold text-white hover:bg-paddy-deep cursor-pointer"
            >
              Submit to the showcase
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
