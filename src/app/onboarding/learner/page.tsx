"use client";

import React, { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { fieldOf } from "@/lib/field";
import { ROADMAP_GROUPS, getPublicRoadmap, publicRoadmaps } from "@/lib/roadmaps";
import { LearnerProfile } from "@/types";
import { DEVICES, SURVEY_WANTS, type Device, type Want } from "@/lib/opportunities";
import { ArrowLeft, X } from "lucide-react";
import confetti from "canvas-confetti";
import { AiFieldFinder } from "@/components/onboarding/AiFieldFinder";

type SkillLevel = "Beginner" | "Intermediate" | "Advanced";
type Scope = "freelance" | "job" | "business";
type Clients = "local" | "international" | "both";
type Level = "new" | "basics" | "built";

const inputClass =
  "h-12 w-full rounded-xl bg-white px-4 text-[15px] text-ink ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy";

const stepNames = ["Background", "Interest", "Goals", "Opportunities", "Knowledge", "Review"];
const TOTAL = stepNames.length;

const SCOPES: { value: Scope; label: string; goal: string }[] = [
  { value: "freelance", label: "Freelancing", goal: "Become a freelancer" },
  { value: "job", label: "A job", goal: "Get a job" },
  { value: "business", label: "My own business", goal: "Start a business" },
];

const CLIENTS: { value: Clients; label: string }[] = [
  { value: "local", label: "Local, in Bangladesh" },
  { value: "international", label: "International" },
  { value: "both", label: "Both" },
];

const LEVELS: { value: Level; label: string; hint: string }[] = [
  { value: "new", label: "New to this", hint: "I haven't studied this field yet" },
  { value: "basics", label: "I know the basics", hint: "I've followed tutorials or a course" },
  { value: "built", label: "I've built things", hint: "I've finished projects on my own or for someone" },
];

/** Every roadmap, grouped the way the roadmaps page groups them. Career roadmaps sit in their category too. */
const FIELD_GROUPS = ROADMAP_GROUPS.map((g) => ({
  group: g,
  items: publicRoadmaps.filter((r) => r.group === g),
})).filter((g) => g.items.length > 0);

/** Interests are the label each roadmap answers to, so the opportunities page can match them. */
const interestOf = (slug: string) => getPublicRoadmap(slug)?.interests?.[0] ?? getPublicRoadmap(slug)?.title ?? slug;
const OTHER_INTERESTS = ["Business and Entrepreneurship", "Finance", "Research", "Engineering and Technical Skills"];

const subscribeNoop = () => () => {};

function readGoal<T extends string>(goals: string[], prefix: string, allowed: readonly T[], fallback: T): T {
  const hit = goals.find((g) => g.startsWith(`${prefix}: `));
  const value = hit?.slice(prefix.length + 2) as T | undefined;
  return value && allowed.includes(value) ? value : fallback;
}

export default function LearnerOnboardingPage() {
  const { currentUser } = useApp();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);

  if (!isClient || !currentUser) {
    return (
      <div className="relative min-h-screen flex flex-col justify-center px-5 py-16">
        <div className="glass-strong mx-auto h-[520px] w-full max-w-[640px] rounded-[28px]" aria-busy="true" aria-label="Loading" />
      </div>
    );
  }

  // Remount with saved answers so "Edit answers" opens the form prefilled.
  return <OnboardingForm key={currentUser.id} initial={mockStore.getLearnerProfile(currentUser.id)} />;
}

function OnboardingForm({ initial }: { initial: LearnerProfile | null }) {
  const router = useRouter();
  const { currentUser, refreshData } = useApp();
  const initialGoals = initial?.goals ?? [];

  const [step, setStep] = useState(1);
  const [error, setError] = useState("");

  // A new learner starts with a blank form: nothing is answered for them.
  const [ageRange, setAgeRange] = useState(initial?.ageRange ?? "");
  const [educationLevel, setEducationLevel] = useState(initial?.educationLevel ?? "");
  const [occupation, setOccupation] = useState(initial?.occupation ?? "");
  const [interests, setInterests] = useState<string[]>(initial?.interests ?? []);
  const initialField = initial ? fieldOf(initial).slug : null;
  const [field, setField] = useState<string | null>(initialField);
  const savedWants = initialGoals.filter((g) => g.startsWith("Want: ")).map((g) => g.slice(6) as Want);
  // New learners get every kind of opportunity switched on; they can untick what they don't want.
  const [wants, setWants] = useState<Want[]>(initial && savedWants.length ? savedWants : SURVEY_WANTS.map((w) => w.value));
  const [device, setDevice] = useState<Device>(readGoal<Device>(initialGoals, "Device", ["phone", "computer", "both"], "both"));
  const [scope, setScope] = useState<Scope>(readGoal<Scope>(initialGoals, "Scope", ["freelance", "job", "business"], "freelance"));
  const [clients, setClients] = useState<Clients>(readGoal<Clients>(initialGoals, "Clients", ["local", "international", "both"], "local"));
  const [hoursPerWeek, setHoursPerWeek] = useState(initial?.hoursPerWeek ?? 15);
  const [budgetPreference, setBudgetPreference] = useState<"free" | "flexible">(initial?.budgetPreference ?? "free");
  const [level, setLevel] = useState<Level>(readGoal<Level>(initialGoals, "Level", ["new", "basics", "built"], "basics"));
  const [skills, setSkills] = useState<{ name: string; level: SkillLevel }[]>(initial?.skills ?? []);
  const [newSkill, setNewSkill] = useState("");
  const learningFormat = initial?.learningFormat ?? "Project-based & Hands-on";

  const fieldRoadmap = field ? getPublicRoadmap(field) : null;
  const fieldTitle = fieldRoadmap?.title ?? "your field";
  const scopeInfo = SCOPES.find((s) => s.value === scope)!;
  const clientsInfo = CLIENTS.find((c) => c.value === clients)!;
  const levelInfo = LEVELS.find((l) => l.value === level)!;

  const toggleInterest = (item: string) => {
    setError("");
    setInterests(interests.includes(item) ? interests.filter((i) => i !== item) : [...interests, item]);
  };

  const addSkill = () => {
    const name = newSkill.trim();
    if (!name) return;
    if (skills.some((s) => s.name.toLowerCase() === name.toLowerCase())) {
      setNewSkill("");
      return;
    }
    setSkills([...skills, { name, level: "Beginner" }]);
    setNewSkill("");
  };

  const toggleWant = (w: Want) => setWants((ws) => (ws.includes(w) ? ws.filter((x) => x !== w) : [...ws, w]));

  const next = () => {
    if (step === 1 && (!ageRange || !educationLevel)) {
      setError("Choose your age range and education.");
      return;
    }
    if (step === 2 && !field) {
      setError("Choose the skill your main roadmap will follow.");
      return;
    }
    if (step === 4 && wants.length === 0) {
      setError("Pick at least one kind of opportunity.");
      return;
    }
    setError("");
    setStep(step + 1);
  };

  const handleFinish = () => {
    if (!currentUser) return;
    if (!field || !fieldRoadmap) return;
    // A new field means a new path: the old career choice and its start date no longer apply.
    const changed = field !== initialField;
    const keep = initialGoals.filter(
      (g) =>
        !/^(Scope|Clients|Level|Want|Device|Field): /.test(g) &&
        !(changed && /^(Career|Started): /.test(g)) &&
        !SCOPES.some((s) => s.goal === g)
    );
    const profile: LearnerProfile = {
      userId: currentUser.id,
      ageRange,
      educationLevel,
      occupation,
      interests,
      skills,
      goals: [
        scopeInfo.goal,
        `Scope: ${scope}`,
        `Clients: ${clients}`,
        `Level: ${level}`,
        `Device: ${device}`,
        `Field: ${field}`,
        ...wants.map((w) => `Want: ${w}`),
        ...keep,
      ],
      hoursPerWeek,
      learningFormat,
      budgetPreference,
      targetDomain: fieldRoadmap.title,
    };
    mockStore.saveLearnerProfile(profile);
    refreshData();
    confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
    setTimeout(() => {
      router.push("/learner/opportunities");
    }, 1200);
  };

  const chipClass = (selected: boolean) =>
    `rounded-xl px-4 py-3 text-left text-[14.5px] ring-1 ring-inset transition-colors ${
      selected ? "bg-paddy-wash font-semibold text-ink ring-paddy/40" : "bg-white/60 text-ink-soft ring-ink/10 hover:bg-white"
    }`;

  const radioCard = (selected: boolean) =>
    `flex cursor-pointer items-start gap-3 rounded-xl px-4 py-3 ring-1 ring-inset transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-paddy ${
      selected ? "bg-paddy-wash ring-paddy/40" : "bg-white/60 ring-ink/10 hover:bg-white"
    }`;

  const heading = "font-display type-semicondensed text-[30px] leading-[1.1] font-semibold";
  const legendClass = "block text-[14px] font-medium text-ink mb-2";

  return (
    <div className="relative min-h-screen flex flex-col justify-center px-5 py-16 text-ink">
      <main id="main" className="glass-strong mx-auto w-full max-w-[640px] rounded-[28px] p-6 sm:p-10">
        <div className="relative z-[2]">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex items-baseline justify-between gap-4 text-[14px] mb-3">
              <span className="text-ink-muted tabular-nums">
                Step {step} of {TOTAL}
              </span>
              <span className="font-medium text-ink">{stepNames[step - 1]}</span>
            </div>
            <div
              className="h-1.5 w-full overflow-hidden rounded-full bg-ink/10"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={TOTAL}
              aria-valuenow={step}
              aria-label="Onboarding progress"
            >
              <div
                className="h-full w-full origin-left rounded-full bg-paddy transition-transform duration-300 ease-out"
                style={{ transform: `scaleX(${step / TOTAL})` }}
              />
            </div>
          </div>

          {/* Step 1: Background */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h1 className={heading}>Tell us about your background</h1>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                  We use this to pace your roadmap around your other commitments.
                </p>
              </div>

              <div>
                <label htmlFor="ob-age" className="block text-[14px] font-medium text-ink mb-2">
                  Age range
                </label>
                <select id="ob-age" value={ageRange} onChange={(e) => { setError(""); setAgeRange(e.target.value); }} className={inputClass}>
                  <option value="" disabled>
                    Choose
                  </option>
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
                  onChange={(e) => {
                    setError("");
                    setEducationLevel(e.target.value);
                  }}
                  className={inputClass}
                >
                  <option value="" disabled>
                    Choose
                  </option>
                  <option value="High School">SSC or HSC</option>
                  <option value="Bachelor's Student">Studying for a bachelor&apos;s</option>
                  <option value="Fresh Graduate">Recent graduate</option>
                  <option value="Master's / Postgraduate">Master&apos;s or postgraduate</option>
                  <option value="Self-Taught">Self-taught</option>
                </select>
              </div>

              <div>
                <label htmlFor="ob-occupation" className="block text-[14px] font-medium text-ink mb-2">
                  What do you do now <span className="font-normal text-ink-muted">(optional)</span>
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

          {/* Step 2: Interest */}
          {step === 2 && (
            <div className="space-y-7">
              <div>
                <h1 className={heading}>What do you want to learn</h1>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                  Pick one main skill for your roadmap. Most need no degree, and many can start on a phone. Then tick
                  anything else you&apos;re curious about.
                </p>
              </div>

              <AiFieldFinder
                ageRange={ageRange}
                education={educationLevel}
                occupation={occupation}
                selected={field}
                onPick={(slug) => {
                  setError("");
                  setField(slug);
                }}
                onApply={(v) => {
                  if (v.level) setLevel(v.level);
                  if (v.scope) setScope(v.scope);
                  if (v.hoursPerWeek) setHoursPerWeek(v.hoursPerWeek);
                }}
              />

              <fieldset aria-describedby={error ? "ob-field-error" : undefined}>
                <legend className={legendClass}>Your main skill</legend>
                <div className="space-y-4">
                  {FIELD_GROUPS.map((g) => (
                    <div key={g.group}>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-ink-muted">{g.group}</p>
                      <div className="mt-1.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                        {g.items.map((r) => (
                          <label key={r.slug} className={radioCard(field === r.slug)}>
                            <input
                              type="radio"
                              name="field"
                              value={r.slug}
                              checked={field === r.slug}
                              onChange={() => {
                                setError("");
                                setField(r.slug);
                              }}
                              className="mt-1 h-4 w-4 shrink-0 accent-paddy"
                            />
                            <span>
                              <span className="block text-[15px] font-semibold text-ink">{r.title}</span>
                              <span lang="bn" className="block text-[13px] text-paddy">
                                {r.bangla}
                              </span>
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                {error && (
                  <p id="ob-field-error" role="alert" className="mt-2 text-[13.5px] font-medium text-shapla">
                    {error}
                  </p>
                )}
              </fieldset>

              <fieldset>
                <legend className={legendClass}>Also interested in (optional)</legend>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    ...publicRoadmaps.filter((r) => r.slug !== field).map((r) => ({ key: r.slug, value: interestOf(r.slug), label: r.title })),
                    ...OTHER_INTERESTS.map((x) => ({ key: x, value: x, label: x })),
                  ]
                    .filter((x, i, all) => all.findIndex((y) => y.value === x.value) === i)
                    .map((x) => {
                      const selected = interests.includes(x.value);
                      return (
                        <button
                          key={x.key}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => toggleInterest(x.value)}
                          className={`rounded-full px-3 py-1.5 text-[13.5px] ring-1 ring-inset transition-colors ${
                            selected ? "bg-paddy text-white ring-paddy" : "bg-white/70 text-ink-soft ring-ink/15 hover:bg-white"
                          }`}
                        >
                          {selected ? "✓ " : "+ "}
                          {x.label}
                        </button>
                      );
                    })}
                </div>
              </fieldset>
            </div>
          )}

          {/* Step 3: Scope */}
          {step === 3 && (
            <div className="space-y-7">
              <div>
                <h1 className={heading}>What do you want from this</h1>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                  This shapes the opportunities and careers we show you. You can change it later.
                </p>
              </div>

              <fieldset>
                <legend className={legendClass}>I want to earn through</legend>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {SCOPES.map((s) => (
                    <label key={s.value} className={radioCard(scope === s.value)}>
                      <input
                        type="radio"
                        name="scope"
                        checked={scope === s.value}
                        onChange={() => setScope(s.value)}
                        className="mt-1 h-4 w-4 shrink-0 accent-paddy"
                      />
                      <span className="text-[15px] font-medium text-ink">{s.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className={legendClass}>Clients or employers</legend>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {CLIENTS.map((c) => (
                    <label key={c.value} className={radioCard(clients === c.value)}>
                      <input
                        type="radio"
                        name="clients"
                        checked={clients === c.value}
                        onChange={() => setClients(c.value)}
                        className="mt-1 h-4 w-4 shrink-0 accent-paddy"
                      />
                      <span className="text-[15px] font-medium text-ink">{c.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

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

              <fieldset>
                <legend className={legendClass}>Learning resources</legend>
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

          {/* Step 4: Opportunities */}
          {step === 4 && (
            <div className="space-y-7">
              <div>
                <h1 className={heading}>Which opportunities do you want</h1>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                  Everything is on to start, so you see the most ways to learn. Untick what you don&apos;t need.
                </p>
              </div>
              <fieldset>
                <legend className={legendClass}>Show me</legend>
                <div className="space-y-2">
                  {SURVEY_WANTS.map((w) => (
                    <label key={w.value} className={radioCard(wants.includes(w.value))}>
                      <input
                        type="checkbox"
                        checked={wants.includes(w.value)}
                        onChange={() => {
                          setError("");
                          toggleWant(w.value);
                        }}
                        className="mt-1 h-4 w-4 shrink-0 accent-paddy"
                      />
                      <span>
                        <span className="block text-[15px] font-semibold text-ink">{w.label}</span>
                        <span className="mt-0.5 block text-[13.5px] leading-snug text-ink-soft">{w.hint}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className={legendClass}>I&apos;ll mostly learn on</legend>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {DEVICES.map((d) => (
                    <label key={d.value} className={radioCard(device === d.value)}>
                      <input
                        type="radio"
                        name="device"
                        checked={device === d.value}
                        onChange={() => setDevice(d.value)}
                        className="mt-1 h-4 w-4 shrink-0 accent-paddy"
                      />
                      <span className="text-[15px] font-medium text-ink">{d.label}</span>
                    </label>
                  ))}
                </div>
                <p className="mt-2 text-[13px] text-ink-muted">
                  You can start most roadmaps on a phone. Coding, design and video editing need a computer later on.
                </p>
              </fieldset>
            </div>
          )}

          {/* Step 5: Knowledge */}
          {step === 5 && (
            <div className="space-y-7">
              <div>
                <h1 className={heading}>What do you already know</h1>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                  Be honest. Your roadmap starts where you are, not from zero.
                </p>
              </div>

              <fieldset>
                <legend className={legendClass}>Your level in {fieldTitle}</legend>
                <div className="space-y-2">
                  {LEVELS.map((l) => (
                    <label key={l.value} className={radioCard(level === l.value)}>
                      <input
                        type="radio"
                        name="level"
                        checked={level === l.value}
                        onChange={() => setLevel(l.value)}
                        className="mt-1 h-4 w-4 shrink-0 accent-paddy"
                      />
                      <span>
                        <span className="block text-[15px] font-semibold text-ink">{l.label}</span>
                        <span className="mt-0.5 block text-[13.5px] text-ink-soft">{l.hint}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <h2 className="text-[14px] font-medium text-ink mb-2">Skills you have</h2>
                {skills.length > 0 ? (
                  <ul className="divide-y divide-ink/10 rounded-xl bg-white/60 ring-1 ring-inset ring-ink/10">
                    {skills.map((s, idx) => (
                      <li key={`${s.name}-${idx}`} className="flex items-center gap-3 px-4 py-2.5">
                        <label htmlFor={`ob-skill-${idx}`} className="flex-1 text-[15px] font-medium text-ink">
                          {s.name}
                        </label>
                        <select
                          id={`ob-skill-${idx}`}
                          value={s.level}
                          onChange={(e) => {
                            const updated = skills.map((sk, i) =>
                              i === idx ? { ...sk, level: e.target.value as SkillLevel } : sk
                            );
                            setSkills(updated);
                          }}
                          className="h-10 rounded-lg bg-white px-3 text-[14px] text-ink ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy"
                        >
                          <option value="Beginner">Beginner</option>
                          <option value="Intermediate">Intermediate</option>
                          <option value="Advanced">Advanced</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => setSkills(skills.filter((_, i) => i !== idx))}
                          aria-label={`Remove ${s.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted hover:bg-field hover:text-ink"
                        >
                          <X className="h-4 w-4" aria-hidden />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[14px] text-ink-muted">No skills yet. That&apos;s fine if you&apos;re new.</p>
                )}

                <div className="mt-5">
                  <p className="text-[14px] font-medium text-ink">Skills you already have</p>
                  <p className="mt-0.5 text-[13px] text-ink-muted">
                    Tap to add or remove, then set your level in the list above. Each skill&apos;s roadmap shows the
                    software it uses, from basic to professional.
                  </p>
                  <div className="mt-3 space-y-3">
                    {FIELD_GROUPS.map((g) => (
                      <div key={g.group}>
                        <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-ink-muted">{g.group}</p>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {g.items.map((r) => {
                            const name = r.title;
                            const has = skills.some((sk) => sk.name.toLowerCase() === name.toLowerCase());
                            return (
                              <button
                                key={r.slug}
                                type="button"
                                aria-pressed={has}
                                onClick={() =>
                                  setSkills(
                                    has
                                      ? skills.filter((sk) => sk.name.toLowerCase() !== name.toLowerCase())
                                      : [...skills, { name, level: "Beginner" }]
                                  )
                                }
                                className={`rounded-full px-3 py-1.5 text-[13.5px] ring-1 ring-inset transition-colors ${
                                  has ? "bg-paddy text-white ring-paddy" : "bg-white/70 text-ink-soft ring-ink/15 hover:bg-white"
                                }`}
                              >
                                {has ? "✓ " : "+ "}
                                {name}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-5">
                  <label htmlFor="ob-new-skill" className="block text-[14px] font-medium text-ink mb-2">
                    Add another skill
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="ob-new-skill"
                      type="text"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addSkill();
                        }
                      }}
                      placeholder="For example Photoshop, React or Python"
                      className={inputClass}
                    />
                    <button
                      type="button"
                      onClick={addSkill}
                      className="h-12 shrink-0 rounded-xl px-4 text-[14.5px] font-semibold text-paddy ring-1 ring-inset ring-paddy/40 hover:bg-paddy-wash"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 6: Review */}
          {step === 6 && (
            <div className="space-y-5">
              <div>
                <h1 className={heading}>Check your answers</h1>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                  We&apos;ll build your plan from these: opportunities, a roadmap and career paths. Go back to change anything.
                </p>
              </div>

              <dl className="divide-y divide-ink/10 rounded-xl bg-white/60 ring-1 ring-inset ring-ink/10 text-[15px]">
                {[
                  ["Main skill", fieldTitle],
                  ["Also interested in", interests.join(", ") || "Nothing else"],
                  ["Goal", scopeInfo.label],
                  ["Clients", clientsInfo.label],
                  ["Pace", `${hoursPerWeek} hours a week`],
                  ["Opportunities", SURVEY_WANTS.filter((w) => wants.includes(w.value)).map((w) => w.label).join(", ")],
                  ["Learning on", DEVICES.find((d) => d.value === device)!.label],
                  ["Level", levelInfo.label],
                  ["Skills", skills.map((s) => s.name).join(", ") || "None yet"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 px-4 py-3">
                    <dt className="text-ink-muted shrink-0">{k}</dt>
                    <dd className="font-medium text-ink text-right">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {error && step !== 2 && (
            <p role="alert" className="mt-6 text-[13.5px] font-medium text-shapla">
              {error}
            </p>
          )}

          {/* Step navigation */}
          <div className="mt-10 flex items-center justify-between gap-3 border-t border-ink/10 pt-6">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setStep(step - 1);
                }}
                className="glass glass-button inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-semibold text-ink"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden />
                Back
              </button>
            ) : (
              <div />
            )}

            {step < TOTAL ? (
              <button
                type="button"
                onClick={next}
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
                Build my plan
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
