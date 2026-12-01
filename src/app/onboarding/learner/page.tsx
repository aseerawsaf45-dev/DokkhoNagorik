"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { LearnerProfile } from "@/types";
import { Check, ArrowLeft } from "lucide-react";
import confetti from "canvas-confetti";

type SkillLevel = "Beginner" | "Intermediate" | "Advanced";

const inputClass =
  "h-12 w-full rounded-xl bg-white px-4 text-[15px] text-ink ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy";

const stepNames = ["Background", "Interests", "Current skills", "Goals", "Pace and focus", "Review"];

export default function LearnerOnboardingPage() {
  const router = useRouter();
  const { currentUser, refreshData } = useApp();

  const [step, setStep] = useState(1);

  // Form State
  const [ageRange, setAgeRange] = useState("21-25");
  const [educationLevel, setEducationLevel] = useState("Bachelor's Student");
  const [occupation, setOccupation] = useState("Undergraduate");
  const [interests, setInterests] = useState<string[]>(["UI/UX Design", "Programming"]);
  const [skills, setSkills] = useState<{ name: string; level: SkillLevel }[]>([
    { name: "Figma", level: "Intermediate" },
    { name: "HTML & CSS", level: "Beginner" }
  ]);
  const [goals, setGoals] = useState<string[]>(["Become a freelancer", "Earn through part-time projects"]);
  const [hoursPerWeek, setHoursPerWeek] = useState(15);
  const [learningFormat] = useState("Project-based & Hands-on");
  const [budgetPreference, setBudgetPreference] = useState<"free" | "flexible">("free");
  const [targetDomain, setTargetDomain] = useState("UI/UX Design");

  const availableInterests = [
    "Programming",
    "UI/UX Design",
    "Graphic Design",
    "Digital Marketing",
    "Business and Entrepreneurship",
    "Data Analytics",
    "Content Writing",
    "Video Editing",
    "Engineering and Technical Skills",
    "Finance",
    "Research"
  ];

  const availableGoals = [
    "Get a job",
    "Become a freelancer",
    "Start a business",
    "Earn through part-time projects",
    "Explore a new domain"
  ];

  const toggleInterest = (item: string) => {
    if (interests.includes(item)) {
      setInterests(interests.filter((i) => i !== item));
    } else {
      setInterests([...interests, item]);
    }
  };

  const toggleGoal = (item: string) => {
    if (goals.includes(item)) {
      setGoals(goals.filter((g) => g !== item));
    } else {
      setGoals([...goals, item]);
    }
  };

  const handleFinish = () => {
    if (!currentUser) return;
    const profile: LearnerProfile = {
      userId: currentUser.id,
      ageRange,
      educationLevel,
      occupation,
      interests,
      skills,
      goals,
      hoursPerWeek,
      learningFormat,
      budgetPreference,
      targetDomain
    };
    mockStore.saveLearnerProfile(profile);
    refreshData();
    confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
    setTimeout(() => {
      router.push("/learner");
    }, 1200);
  };

  const chipClass = (selected: boolean) =>
    `rounded-xl px-4 py-3 text-left text-[14.5px] ring-1 ring-inset transition-colors ${
      selected ? "bg-paddy-wash font-semibold text-ink ring-paddy/40" : "bg-white/60 text-ink-soft ring-ink/10 hover:bg-white"
    }`;

  return (
    <div className="relative min-h-screen flex flex-col justify-center px-5 py-16 text-ink">
      <main id="main" className="glass-strong mx-auto w-full max-w-[640px] rounded-[28px] p-6 sm:p-10">
        <div className="relative z-[2]">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex items-baseline justify-between gap-4 text-[14px] mb-3">
              <span className="text-ink-muted tabular-nums">Step {step} of 6</span>
              <span className="font-medium text-ink">{stepNames[step - 1]}</span>
            </div>
            <div
              className="h-1.5 w-full overflow-hidden rounded-full bg-ink/10"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={6}
              aria-valuenow={step}
              aria-label="Onboarding progress"
            >
              <div
                className="h-full w-full origin-left rounded-full bg-paddy transition-transform duration-300 ease-out"
                style={{ transform: `scaleX(${step / 6})` }}
              />
            </div>
          </div>

          {/* Step 1: Background */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h1 className="font-display type-semicondensed text-[30px] leading-[1.1] font-semibold">
                  Tell us about your background
                </h1>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                  We use this to pace your roadmap around your other commitments.
                </p>
              </div>

              <div>
                <label htmlFor="ob-age" className="block text-[14px] font-medium text-ink mb-2">
                  Age range
                </label>
                <select id="ob-age" value={ageRange} onChange={(e) => setAgeRange(e.target.value)} className={inputClass}>
                  <option value="Under 18">Under 18</option>
                  <option value="18-20">18–20</option>
                  <option value="21-25">21–25</option>
                  <option value="26-30">26–30</option>
                  <option value="31+">31 or older</option>
                </select>
              </div>

              <div>
                <label htmlFor="ob-edu" className="block text-[14px] font-medium text-ink mb-2">
                  Education
                </label>
                <select
                  id="ob-edu"
                  value={educationLevel}
                  onChange={(e) => setEducationLevel(e.target.value)}
                  className={inputClass}
                >
                  <option value="High School">SSC or HSC</option>
                  <option value="Bachelor's Student">Studying for a bachelor&apos;s</option>
                  <option value="Fresh Graduate">Recent graduate</option>
                  <option value="Master's / Postgraduate">Master&apos;s or postgraduate</option>
                  <option value="Self-Taught">Self-taught</option>
                </select>
              </div>

              <div>
                <label htmlFor="ob-occupation" className="block text-[14px] font-medium text-ink mb-2">
                  What do you do now
                </label>
                <input
                  id="ob-occupation"
                  type="text"
                  value={occupation}
                  onChange={(e) => setOccupation(e.target.value)}
                  aria-describedby="ob-occupation-hint"
                  className={inputClass}
                />
                <p id="ob-occupation-hint" className="mt-2 text-[13px] text-ink-muted">
                  For example, CSE student or sales executive
                </p>
              </div>
            </div>
          )}

          {/* Step 2: Interests */}
          {step === 2 && (
            <fieldset className="space-y-5">
              <legend className="contents">
                <h1 className="font-display type-semicondensed text-[30px] leading-[1.1] font-semibold">
                  Which fields interest you
                </h1>
              </legend>
              <p className="text-[15px] leading-relaxed text-ink-soft">
                Pick as many as you like. Your roadmap focuses on one, chosen in step 5.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {availableInterests.map((item) => {
                  const selected = interests.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleInterest(item)}
                      className={chipClass(selected)}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {/* Step 3: Existing Skills */}
          {step === 3 && (
            <div className="space-y-5">
              <div>
                <h1 className="font-display type-semicondensed text-[30px] leading-[1.1] font-semibold">
                  What can you already do
                </h1>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                  Rate each skill honestly so the roadmap skips what you know.
                </p>
              </div>

              <ul className="divide-y divide-ink/10 rounded-xl bg-white/60 ring-1 ring-inset ring-ink/10">
                {skills.map((s, idx) => (
                  <li key={idx} className="flex items-center gap-3 px-4 py-2.5">
                    <label htmlFor={`ob-skill-${idx}`} className="flex-1 text-[15px] font-medium text-ink">
                      {s.name}
                    </label>
                    <select
                      id={`ob-skill-${idx}`}
                      value={s.level}
                      onChange={(e) => {
                        const updated = [...skills];
                        updated[idx].level = e.target.value as SkillLevel;
                        setSkills(updated);
                      }}
                      className="h-10 rounded-lg bg-white px-3 text-[14px] text-ink ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => {
                  const name = prompt("Skill name, for example Photoshop, React or Python");
                  if (name) setSkills([...skills, { name, level: "Beginner" }]);
                }}
                className="text-[14px] font-semibold text-paddy hover:underline"
              >
                Add a skill
              </button>
            </div>
          )}

          {/* Step 4: Goals */}
          {step === 4 && (
            <fieldset className="space-y-5">
              <legend className="contents">
                <h1 className="font-display type-semicondensed text-[30px] leading-[1.1] font-semibold">
                  What do you want from this
                </h1>
              </legend>
              <p className="text-[15px] leading-relaxed text-ink-soft">Choose every goal that applies.</p>

              <div className="space-y-2">
                {availableGoals.map((g) => {
                  const selected = goals.includes(g);
                  return (
                    <button
                      key={g}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleGoal(g)}
                      className={`w-full flex items-center justify-between ${chipClass(selected)}`}
                    >
                      <span>{g}</span>
                      {selected && <Check className="h-4 w-4 shrink-0 text-paddy" aria-hidden />}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {/* Step 5: Preferences */}
          {step === 5 && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display type-semicondensed text-[30px] leading-[1.1] font-semibold">
                  Pace and focus
                </h1>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                  You can change these later from your roadmap.
                </p>
              </div>

              <div>
                <div className="flex items-baseline justify-between mb-3">
                  <label htmlFor="ob-hours" className="text-[14px] font-medium text-ink">
                    Hours a week
                  </label>
                  <span className="font-display text-[22px] font-semibold tabular-nums">{hoursPerWeek}</span>
                </div>
                <input
                  id="ob-hours"
                  type="range"
                  min="5"
                  max="40"
                  step="5"
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                  className="w-full accent-paddy"
                />
                <div className="mt-2 flex justify-between text-[13px] text-ink-muted">
                  <span>Alongside study</span>
                  <span>Full time</span>
                </div>
              </div>

              <div>
                <label htmlFor="ob-domain" className="block text-[14px] font-medium text-ink mb-2">
                  Roadmap focus
                </label>
                <select
                  id="ob-domain"
                  value={targetDomain}
                  onChange={(e) => setTargetDomain(e.target.value)}
                  className={inputClass}
                >
                  <option value="UI/UX Design">UI/UX design</option>
                  <option value="Programming">Programming and web development</option>
                  <option value="Data Analytics">Data analytics</option>
                  <option value="Digital Marketing">Digital marketing</option>
                </select>
              </div>

              <fieldset>
                <legend className="block text-[14px] font-medium text-ink mb-2">Learning resources</legend>
                <div className="space-y-2">
                  <label className="flex cursor-pointer items-center gap-3 text-[15px] text-ink-soft">
                    <input
                      type="radio"
                      name="budgetPref"
                      checked={budgetPreference === "free"}
                      onChange={() => setBudgetPreference("free")}
                      className="h-4 w-4 accent-paddy"
                    />
                    <span>Free resources only</span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-3 text-[15px] text-ink-soft">
                    <input
                      type="radio"
                      name="budgetPref"
                      checked={budgetPreference === "flexible"}
                      onChange={() => setBudgetPreference("flexible")}
                      className="h-4 w-4 accent-paddy"
                    />
                    <span>Include paid courses and tools</span>
                  </label>
                </div>
              </fieldset>
            </div>
          )}

          {/* Step 6: Review */}
          {step === 6 && (
            <div className="space-y-5">
              <div>
                <h1 className="font-display type-semicondensed text-[30px] leading-[1.1] font-semibold">
                  Check your answers
                </h1>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                  We will build a {targetDomain} roadmap from these. Go back to change anything.
                </p>
              </div>

              <dl className="divide-y divide-ink/10 rounded-xl bg-white/60 ring-1 ring-inset ring-ink/10 text-[15px]">
                <div className="flex justify-between gap-4 px-4 py-3">
                  <dt className="text-ink-muted">Focus</dt>
                  <dd className="font-medium text-ink text-right">{targetDomain}</dd>
                </div>
                <div className="flex justify-between gap-4 px-4 py-3">
                  <dt className="text-ink-muted">Pace</dt>
                  <dd className="font-medium text-ink text-right tabular-nums">{hoursPerWeek} hours a week</dd>
                </div>
                <div className="flex justify-between gap-4 px-4 py-3">
                  <dt className="text-ink-muted">Main goal</dt>
                  <dd className="font-medium text-ink text-right">{goals[0] || "Become a freelancer"}</dd>
                </div>
                <div className="flex justify-between gap-4 px-4 py-3">
                  <dt className="text-ink-muted">Earner readiness</dt>
                  <dd className="font-medium text-ink text-right">After your first practice project</dd>
                </div>
              </dl>
            </div>
          )}

          {/* Step navigation */}
          <div className="mt-10 flex items-center justify-between gap-3 border-t border-ink/10 pt-6">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="glass glass-button inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-semibold text-ink"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden />
                Back
              </button>
            ) : (
              <div />
            )}

            {step < 6 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="press h-12 rounded-full bg-paddy px-6 text-[15px] font-semibold text-white hover:bg-paddy-deep"
              >
                Continue
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                className="press h-12 rounded-full bg-paddy px-6 text-[15px] font-semibold text-white hover:bg-paddy-deep"
              >
                Build my roadmap
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
