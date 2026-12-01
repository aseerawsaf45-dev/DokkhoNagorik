"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { ArrowLeft } from "lucide-react";
import confetti from "canvas-confetti";

const taka = (n: number) => `৳${n.toLocaleString("en-IN")}`;

const STEPS = [
  "Basics",
  "Skills and level",
  "Budget",
  "Timeline",
  "Deliverables",
  "Review",
] as const;

const inputClass =
  "h-12 w-full rounded-xl bg-white px-4 text-[15px] ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy aria-[invalid=true]:ring-shapla";
const textareaClass =
  "w-full rounded-xl bg-white px-4 py-3 text-[15px] leading-relaxed ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy aria-[invalid=true]:ring-shapla";
const labelClass = "block text-[14px] font-medium text-ink-soft mb-1.5";
const hintClass = "mt-1.5 text-[13.5px] text-ink-muted";
const errorClass = "mt-1.5 text-[13.5px] font-medium text-shapla";

type Errors = Partial<Record<"title" | "description" | "budget" | "duration" | "deliverables", string>>;

export default function PostProjectPage() {
  const router = useRouter();
  const { currentUser, refreshData } = useApp();

  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Errors>({});

  // Form State
  const [title, setTitle] = useState("Enterprise Customer Service Portal UI");
  const [category, setCategory] = useState("UI/UX Design");
  const [description, setDescription] = useState("We need a modern, responsive web application UI for our customer support agents to resolve tickets, view order histories, and initiate refunds.");
  const [requiredSkills, setRequiredSkills] = useState("Figma, UI/UX Design, Design Systems");
  const [experienceLevel, setExperienceLevel] = useState<"Entry" | "Intermediate" | "Expert">("Intermediate");
  const [collaborationType, setCollaborationType] = useState<"Individual" | "Team" | "Either">("Individual");
  const [budgetBDT, setBudgetBDT] = useState(30000);
  const [workType, setWorkType] = useState<"Remote" | "Hybrid" | "Onsite">("Remote");
  const [duration, setDuration] = useState("3 weeks");
  const [deadline, setDeadline] = useState("2026-12-25");
  const [deliverables, setDeliverables] = useState(
    "Interactive Figma prototype; Design token handover; Responsive desktop and tablet views"
  );
  const [acceptanceCriteria, setAcceptanceCriteria] = useState(
    "Zero usability dead ends; WCAG AA contrast pass; Mobile responsive drawer navigation"
  );

  const validate = (s: number): Errors => {
    const e: Errors = {};
    if (s === 1) {
      if (!title.trim()) e.title = "Add a title so earners know what the brief is";
      if (!description.trim()) e.description = "Describe the work in a sentence or two";
    }
    if (s === 3 && (!Number.isFinite(budgetBDT) || budgetBDT <= 0)) {
      e.budget = "Enter a budget above ৳0";
    }
    if (s === 4 && !duration.trim()) e.duration = "Give a rough duration, for example 3 weeks";
    if (s === 5 && !deliverables.trim()) e.deliverables = "List at least one deliverable";
    return e;
  };

  const goNext = () => {
    const e = validate(step);
    setErrors(e);
    if (Object.keys(e).length === 0) setStep(step + 1);
  };

  const handlePublish = () => {
    if (!currentUser) return;

    mockStore.addMarketplaceProject({
      businessId: currentUser.id,
      businessName: currentUser.name,
      businessIndustry: "Enterprise Software & SME",
      title,
      category,
      description,
      requiredSkills: requiredSkills.split(",").map((s) => s.trim()),
      experienceLevel,
      workType,
      collaborationType,
      budgetBDT,
      budgetType: "fixed",
      duration,
      deadline,
      deliverables: deliverables.split(";").map((d) => d.trim()),
      acceptanceCriteria: acceptanceCriteria.split(";").map((c) => c.trim())
    });

    refreshData();
    confetti({ particleCount: 80, spread: 60 });
    setTimeout(() => {
      router.push("/business/projects");
    }, 1200);
  };

  const stepHeading = (heading: string, body: string) => (
    <div className="mb-6">
      <h2 className="font-display type-semicondensed text-[26px] font-semibold leading-tight">{heading}</h2>
      <p className="mt-1.5 text-[15px] text-ink-soft">{body}</p>
    </div>
  );

  return (
    <div className="text-ink space-y-8 pb-10 max-w-3xl">
      <div>
        <h1 className="font-display type-semicondensed text-[clamp(30px,3.6vw,44px)] leading-[1.04] font-semibold">
          Post a brief
        </h1>
        <div className="mt-5 flex items-baseline justify-between gap-4 text-[14px]">
          <span className="font-medium">{STEPS[step - 1]}</span>
          <span className="text-ink-muted tabular-nums">Step {step} of {STEPS.length}</span>
        </div>
        <div
          className="mt-2 h-1.5 w-full rounded-full bg-ink/10 overflow-hidden"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={STEPS.length}
          aria-valuenow={step}
          aria-label="Form progress"
        >
          <div
            className="h-full bg-paddy transition-[width] duration-300"
            style={{ width: `${(step / STEPS.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-ink/10 p-6 sm:p-8">
        {step === 1 && (
          <div>
            {stepHeading("What do you need done", "Earners see this first when they browse briefs")}
            <div className="space-y-5">
              <div>
                <label htmlFor="pp-title" className={labelClass}>Title</label>
                <input
                  id="pp-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  aria-invalid={!!errors.title}
                  aria-describedby={errors.title ? "pp-title-error" : undefined}
                  className={inputClass}
                />
                {errors.title && <p id="pp-title-error" className={errorClass}>{errors.title}</p>}
              </div>

              <div>
                <label htmlFor="pp-category" className={labelClass}>Category</label>
                <select
                  id="pp-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={inputClass}
                >
                  <option value="UI/UX Design">UI/UX design</option>
                  <option value="Web Development">Web development</option>
                  <option value="Data Analytics">Data analytics</option>
                  <option value="Graphic Design">Graphic design</option>
                  <option value="Content Writing">Content writing</option>
                </select>
              </div>

              <div>
                <label htmlFor="pp-description" className={labelClass}>Description</label>
                <textarea
                  id="pp-description"
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  aria-invalid={!!errors.description}
                  aria-describedby={errors.description ? "pp-description-error" : undefined}
                  className={textareaClass}
                />
                {errors.description && (
                  <p id="pp-description-error" className={errorClass}>{errors.description}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            {stepHeading("Skills and level", "Earners whose skill checks match these will see the brief")}
            <div className="space-y-5">
              <div>
                <label htmlFor="pp-skills" className={labelClass}>Skills needed</label>
                <input
                  id="pp-skills"
                  type="text"
                  value={requiredSkills}
                  onChange={(e) => setRequiredSkills(e.target.value)}
                  aria-describedby="pp-skills-hint"
                  className={inputClass}
                />
                <p id="pp-skills-hint" className={hintClass}>Separate skills with commas</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="pp-level" className={labelClass}>Experience level</label>
                  <select
                    id="pp-level"
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value as typeof experienceLevel)}
                    className={inputClass}
                  >
                    <option value="Entry">Entry, new graduates or career changers</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Expert">Expert</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="pp-team" className={labelClass}>Who can apply</label>
                  <select
                    id="pp-team"
                    value={collaborationType}
                    onChange={(e) => setCollaborationType(e.target.value as typeof collaborationType)}
                    className={inputClass}
                  >
                    <option value="Individual">One person</option>
                    <option value="Team">A team</option>
                    <option value="Either">Either</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            {stepHeading(
              "Budget",
              "You fund each milestone into escrow. The earner is paid only after you approve the work"
            )}
            <div className="space-y-5">
              <div>
                <label htmlFor="pp-budget" className={labelClass}>Fixed budget in taka</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[15px] text-ink-muted" aria-hidden>
                    ৳
                  </span>
                  <input
                    id="pp-budget"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    value={budgetBDT}
                    onChange={(e) => setBudgetBDT(Number(e.target.value))}
                    aria-invalid={!!errors.budget}
                    aria-describedby={errors.budget ? "pp-budget-error" : undefined}
                    className={`${inputClass} pl-8 font-semibold tabular-nums`}
                  />
                </div>
                {errors.budget && <p id="pp-budget-error" className={errorClass}>{errors.budget}</p>}
              </div>

              <div>
                <label htmlFor="pp-worktype" className={labelClass}>Where the work happens</label>
                <select
                  id="pp-worktype"
                  value={workType}
                  onChange={(e) => setWorkType(e.target.value as typeof workType)}
                  className={inputClass}
                >
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid, with some office days</option>
                  <option value="Onsite">Onsite</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            {stepHeading("Timeline", "A rough duration and the date you need it by")}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="pp-duration" className={labelClass}>Duration</label>
                <input
                  id="pp-duration"
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  aria-invalid={!!errors.duration}
                  aria-describedby={errors.duration ? "pp-duration-error" : undefined}
                  className={inputClass}
                  placeholder="3 weeks"
                />
                {errors.duration && <p id="pp-duration-error" className={errorClass}>{errors.duration}</p>}
              </div>

              <div>
                <label htmlFor="pp-deadline" className={labelClass}>Deadline</label>
                <input
                  id="pp-deadline"
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div>
            {stepHeading(
              "Deliverables and acceptance criteria",
              "What you will receive, and how you will decide a milestone is done"
            )}
            <div className="space-y-5">
              <div>
                <label htmlFor="pp-deliverables" className={labelClass}>Deliverables</label>
                <textarea
                  id="pp-deliverables"
                  rows={3}
                  value={deliverables}
                  onChange={(e) => setDeliverables(e.target.value)}
                  aria-invalid={!!errors.deliverables}
                  aria-describedby={errors.deliverables ? "pp-deliverables-error" : "pp-deliverables-hint"}
                  className={textareaClass}
                />
                {errors.deliverables ? (
                  <p id="pp-deliverables-error" className={errorClass}>{errors.deliverables}</p>
                ) : (
                  <p id="pp-deliverables-hint" className={hintClass}>Separate items with semicolons</p>
                )}
              </div>

              <div>
                <label htmlFor="pp-criteria" className={labelClass}>Acceptance criteria</label>
                <textarea
                  id="pp-criteria"
                  rows={3}
                  value={acceptanceCriteria}
                  onChange={(e) => setAcceptanceCriteria(e.target.value)}
                  aria-describedby="pp-criteria-hint"
                  className={textareaClass}
                />
                <p id="pp-criteria-hint" className={hintClass}>Separate items with semicolons</p>
              </div>
            </div>
          </div>
        )}

        {step === 6 && (
          <div>
            {stepHeading(
              "Check and publish",
              "Once published, the brief is listed on the marketplace and earners can apply"
            )}
            <dl className="rounded-xl bg-field divide-y divide-ink/10 text-[15px]">
              <div className="flex justify-between gap-6 px-4 py-3">
                <dt className="text-ink-muted">Title</dt>
                <dd className="font-medium text-right">{title}</dd>
              </div>
              <div className="flex justify-between gap-6 px-4 py-3">
                <dt className="text-ink-muted">Category</dt>
                <dd className="text-right">{category}</dd>
              </div>
              <div className="flex justify-between gap-6 px-4 py-3">
                <dt className="text-ink-muted">Budget</dt>
                <dd className="font-semibold text-right tabular-nums">{taka(budgetBDT)}</dd>
              </div>
              <div className="flex justify-between gap-6 px-4 py-3">
                <dt className="text-ink-muted">Timeline</dt>
                <dd className="text-right">
                  {duration}, due {deadline}
                </dd>
              </div>
            </dl>
          </div>
        )}

        <div className="mt-8 pt-5 border-t border-ink/10 flex items-center justify-between gap-4">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => {
                setErrors({});
                setStep(step - 1);
              }}
              className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14.5px] font-semibold ring-1 ring-inset ring-ink/25 hover:ring-ink transition-shadow cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden />
              Back
            </button>
          ) : (
            <div />
          )}

          {step < STEPS.length ? (
            <button
              type="button"
              onClick={goNext}
              className="inline-flex h-11 items-center rounded-full bg-paddy px-6 text-[14.5px] font-semibold text-white hover:bg-paddy-deep transition-colors cursor-pointer"
            >
              Continue
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePublish}
              className="inline-flex h-11 items-center rounded-full bg-paddy px-6 text-[14.5px] font-semibold text-white hover:bg-paddy-deep transition-colors cursor-pointer"
            >
              Publish brief
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
