"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Award } from "lucide-react";
import confetti from "canvas-confetti";

const card = "rounded-2xl bg-white border border-ink/10";

export default function SkillAssessmentPage() {
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [practicalNotes, setPracticalNotes] = useState("");

  const questions = [
    {
      id: 1,
      q: "Under WCAG 2.1 AA, what is the minimum colour contrast ratio for normal body text against its background?",
      options: ["3.0:1", "4.5:1", "7.0:1", "10.0:1"],
      correct: 1,
      explanation: "WCAG 2.1 AA requires 4.5:1 for normal text and 3:1 for large text (18pt or 14pt bold)."
    },
    {
      id: 2,
      q: "In a responsive card grid built with Figma Auto Layout, which setting makes cards wrap on narrower screens?",
      options: [
        "Fixed width with constraints",
        "Auto Layout with wrap on and min/max widths set",
        "Absolute position with a horizontal pin",
        "Layer opacity masking"
      ],
      correct: 1,
      explanation: "Auto Layout Wrap with Min/Max width constraints produces fluid, responsive wrapping behavior."
    },
    {
      id: 3,
      q: "Which Gestalt principle explains why navigation items inside one bordered container with its own fill read as a group?",
      options: [
        "Law of proximity",
        "Law of common region",
        "Law of closure",
        "Law of continuity"
      ],
      correct: 1,
      explanation: "The Law of Common Region states that elements located within the same closed boundary are perceived as belonging together."
    }
  ];

  const handleSelect = (qIdx: number, optIdx: number) => {
    setAnswers({ ...answers, [qIdx]: optIdx });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({ particleCount: 70, spread: 60, colors: ["#1c6b48", "#f2c14e", "#c9365b"] });
  };

  const score = Object.entries(answers).filter(
    ([qIdx, optIdx]) => questions[Number(qIdx)].correct === optIdx
  ).length;

  return (
    <div className="max-w-3xl text-ink">
      <div>
        <p className="text-[14px] font-medium text-paddy">Skill check</p>
        <h1 className="mt-1 font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] leading-[1.05] font-semibold text-balance">
          UI/UX foundations
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
          Three questions and one short written answer. The result shows where you stand before you apply for paid
          work.
        </p>
        <p className="mt-2 max-w-2xl text-[14px] text-ink-muted">
          This is a self-check for your own benchmarking, not an accredited certificate.
        </p>
      </div>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
          {questions.map((q, idx) => (
            <fieldset key={q.id} className={`${card} p-6`}>
              <legend className="sr-only">Question {idx + 1}</legend>
              <p className="text-[13.5px] text-ink-muted tabular-nums">
                Question {idx + 1} of {questions.length}
              </p>
              <h2 className="mt-1 text-[16px] font-medium leading-snug text-ink">{q.q}</h2>

              <div className="mt-4 flex flex-col gap-2">
                {q.options.map((opt, optIdx) => (
                  <label
                    key={optIdx}
                    className={`flex items-center gap-3 rounded-[12px] border px-4 py-3 text-[14.5px] cursor-pointer transition-colors ${
                      answers[idx] === optIdx
                        ? "border-paddy bg-paddy-wash text-paddy-deep font-medium"
                        : "border-ink/10 text-ink-soft hover:bg-field"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`q-${idx}`}
                      checked={answers[idx] === optIdx}
                      onChange={() => handleSelect(idx, optIdx)}
                      className="accent-paddy"
                      required
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}

          <div className={`${card} p-6`}>
            <p className="text-[13.5px] text-ink-muted">Written answer</p>
            <h2 className="mt-1 text-[16px] font-medium leading-snug text-ink">
              How do you test tap target sizes on mobile?
            </h2>
            <label htmlFor="practical" className="mt-1 block text-[14px] text-ink-soft">
              Describe how you check that touch targets are at least 44 by 44 px
            </label>
            <textarea
              id="practical"
              rows={3}
              value={practicalNotes}
              onChange={(e) => setPracticalNotes(e.target.value)}
              placeholder="For example, min height and padding on icon buttons in Figma"
              className="mt-3 w-full rounded-[10px] border border-ink/15 bg-white px-3 py-2.5 text-[14.5px] text-ink placeholder:text-ink-muted focus:border-paddy focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-[12px] bg-paddy text-[15px] font-medium text-white transition-colors hover:bg-paddy-deep sm:w-auto sm:self-start sm:px-6"
          >
            Submit and see result
          </button>
        </form>
      ) : (
        <div className={`${card} mt-8 p-8`}>
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-paddy-wash text-paddy-deep">
            <Award className="h-5 w-5" strokeWidth={1.5} aria-hidden />
          </div>
          <p className="mt-4 text-[14px] text-ink-muted">Your score</p>
          <h2 className="mt-1 font-display type-semicondensed text-[36px] leading-none font-semibold tabular-nums">
            {score} of {questions.length}{" "}
            <span className="text-ink-muted">({Math.round((score / questions.length) * 100)}%)</span>
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-soft">
            Level: <span className="font-medium text-paddy-deep">practitioner</span>. You know the WCAG contrast rules,
            Figma Auto Layout wrapping and Gestalt grouping.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/learner/become-earner"
              className="inline-flex h-10 items-center rounded-[10px] bg-paddy px-4 text-[14px] font-medium text-white transition-colors hover:bg-paddy-deep"
            >
              Check earner readiness
            </Link>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setAnswers({});
              }}
              className="inline-flex h-10 items-center rounded-[10px] px-4 text-[14px] font-medium text-ink ring-1 ring-inset ring-ink/20 transition-colors hover:ring-ink/40"
            >
              Retake
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
