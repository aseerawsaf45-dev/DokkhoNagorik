"use client";

// Everything a CV needs that the rest of the site doesn't already know: headline, about, contact,
// education, experience and languages. Saved with the account and read by the CV page.

import { useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { Check, Plus, Trash2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { handleFor } from "@/lib/handle";
import {
  getDetails,
  saveDetails,
  type EducationEntry,
  type ExperienceEntry,
  type ExperienceKind,
  type LanguageLevel,
  type ProfileDetails,
} from "@/lib/engagement";

const subscribeNoop = () => () => {};
const useIsClient = () => useSyncExternalStore(subscribeNoop, () => true, () => false);

const card = "rounded-[20px] bg-white ring-1 ring-ink/10 p-6 sm:p-8";
const h2 = "font-display type-semicondensed text-[24px] leading-tight font-semibold";
const fieldCls =
  "h-12 w-full rounded-xl bg-white px-4 text-[15px] text-ink ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy";
const areaCls =
  "w-full rounded-xl bg-white px-4 py-3 text-[15px] leading-relaxed text-ink ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy";
const labelCls = "mb-1.5 block text-[14px] font-medium text-ink";
const hintCls = "mt-1 text-[13px] text-ink-muted";
const addBtn =
  "inline-flex h-10 items-center gap-1.5 rounded-full bg-paddy-wash px-4 text-[14px] font-semibold text-paddy-deep hover:bg-paddy/15 cursor-pointer";
const removeBtn =
  "inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[13.5px] font-medium text-ink-muted hover:bg-shapla/10 hover:text-shapla cursor-pointer";

const KINDS: ExperienceKind[] = ["Job", "Part-time", "Freelance", "Internship", "Volunteer"];
const LEVELS: LanguageLevel[] = ["Native", "Fluent", "Professional", "Basic"];
const newId = () => Math.random().toString(36).slice(2, 10);

export function ProfileEditor() {
  const { currentUser } = useApp();
  const isClient = useIsClient();
  if (!isClient || !currentUser) {
    return (
      <div className="max-w-3xl" aria-busy="true">
        <div className="h-10 w-56 rounded-xl bg-ink/5" />
        <div className="mt-8 h-72 rounded-[20px] bg-ink/5" />
      </div>
    );
  }
  return <Form key={currentUser.id} userId={currentUser.id} handle={handleFor(currentUser)} />;
}

function Field({ id, label, hint, children }: { id: string; label: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      {children}
      {hint && <p className={hintCls}>{hint}</p>}
    </div>
  );
}

function Form({ userId, handle }: { userId: string; handle: string }) {
  const [d, setD] = useState<ProfileDetails>(() => getDetails(userId));
  const [saved, setSaved] = useState(false);

  const set = <K extends keyof ProfileDetails>(k: K, v: ProfileDetails[K]) => {
    setSaved(false);
    setD((x) => ({ ...x, [k]: v }));
  };
  const setEdu = (id: string, patch: Partial<EducationEntry>) =>
    set("education", d.education.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  const setExp = (id: string, patch: Partial<ExperienceEntry>) =>
    set("experience", d.experience.map((e) => (e.id === id ? { ...e, ...patch } : e)));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    saveDetails(userId, d);
    setD(getDetails(userId));
    setSaved(true);
  };

  return (
    <form onSubmit={submit} className="max-w-3xl text-ink">
      <h1 className="font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] leading-[1.05] font-semibold">
        Profile and CV
      </h1>
      <p className="mt-2 text-[15px] text-ink-soft">
        What you write here goes straight onto{" "}
        <Link href={`/u/${handle}/cv`} className="font-semibold text-paddy underline underline-offset-4">
          your CV
        </Link>
        . Skills, projects and certificates are added from your work on the site.
      </p>

      <div className="mt-8 space-y-6">
        <section aria-labelledby="about-h" className={card}>
          <h2 id="about-h" className={h2}>
            About you
          </h2>
          <div className="mt-5 flex flex-col gap-4">
            <Field id="pf-headline" label="Headline" hint="One line under your name, for example: Video editor for YouTube and Facebook brands.">
              <input id="pf-headline" maxLength={90} value={d.headline} onChange={(e) => set("headline", e.target.value)} className={fieldCls} />
            </Field>
            <Field id="pf-about" label="Professional summary" hint="Two to four sentences: what you do, for whom, and what you're good at.">
              <textarea id="pf-about" rows={4} maxLength={600} value={d.about} onChange={(e) => set("about", e.target.value)} className={areaCls} />
            </Field>
          </div>
        </section>

        <section aria-labelledby="contact-h" className={card}>
          <h2 id="contact-h" className={h2}>
            Contact
          </h2>
          <p className="mt-1 text-[14px] text-ink-muted">Your email comes from your account. Links are in Settings.</p>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field id="pf-phone" label="Phone">
              <input id="pf-phone" type="tel" inputMode="tel" autoComplete="tel" value={d.phone} onChange={(e) => set("phone", e.target.value)} className={fieldCls} />
            </Field>
            <Field id="pf-city" label="City">
              <input id="pf-city" autoComplete="address-level2" value={d.city} onChange={(e) => set("city", e.target.value)} className={fieldCls} />
            </Field>
          </div>
          <label className="mt-4 flex items-start gap-3 text-[14.5px]">
            <input
              type="checkbox"
              checked={d.showPhone}
              onChange={(e) => set("showPhone", e.target.checked)}
              className="mt-1 h-4 w-4 accent-[var(--color-paddy)]"
            />
            <span>
              Show my phone number on my public CV
              <span className="block text-[13px] text-ink-muted">Off by default. Anyone with your CV link can see it when this is on.</span>
            </span>
          </label>
        </section>

        <section aria-labelledby="edu-h" className={card}>
          <h2 id="edu-h" className={h2}>
            Education
          </h2>
          <ul className="mt-5 space-y-5">
            {d.education.map((e, n) => (
              <li key={e.id} className="rounded-2xl bg-field/60 p-4 ring-1 ring-inset ring-ink/10">
                <fieldset className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <legend className="sr-only">Education {n + 1}</legend>
                  <Field id={`edu-inst-${e.id}`} label="School, college or university">
                    <input id={`edu-inst-${e.id}`} value={e.institution} onChange={(x) => setEdu(e.id, { institution: x.target.value })} className={fieldCls} />
                  </Field>
                  <Field id={`edu-deg-${e.id}`} label="Degree or certificate" hint="For example: BSc, HSC, SSC, Diploma.">
                    <input id={`edu-deg-${e.id}`} value={e.degree} onChange={(x) => setEdu(e.id, { degree: x.target.value })} className={fieldCls} />
                  </Field>
                  <Field id={`edu-field-${e.id}`} label="Subject or group">
                    <input id={`edu-field-${e.id}`} value={e.field} onChange={(x) => setEdu(e.id, { field: x.target.value })} className={fieldCls} />
                  </Field>
                  <Field id={`edu-res-${e.id}`} label="Result (optional)" hint="For example: CGPA 3.45 or GPA 5.00.">
                    <input id={`edu-res-${e.id}`} value={e.result} onChange={(x) => setEdu(e.id, { result: x.target.value })} className={fieldCls} />
                  </Field>
                  <Field id={`edu-start-${e.id}`} label="Start year">
                    <input id={`edu-start-${e.id}`} inputMode="numeric" pattern="\d{4}" placeholder="2023" value={e.start} onChange={(x) => setEdu(e.id, { start: x.target.value })} className={fieldCls} />
                  </Field>
                  <Field id={`edu-end-${e.id}`} label="End year" hint="Leave empty if you're still studying.">
                    <input id={`edu-end-${e.id}`} inputMode="numeric" pattern="\d{4}" value={e.end} onChange={(x) => setEdu(e.id, { end: x.target.value })} className={fieldCls} />
                  </Field>
                </fieldset>
                <button type="button" onClick={() => set("education", d.education.filter((x) => x.id !== e.id))} className={`${removeBtn} mt-2`}>
                  <Trash2 className="h-4 w-4" aria-hidden /> Remove
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => set("education", [...d.education, { id: newId(), institution: "", degree: "", field: "", start: "", end: "", result: "" }])}
            className={`${addBtn} ${d.education.length ? "mt-4" : "mt-5"}`}
          >
            <Plus className="h-4 w-4" aria-hidden /> Add education
          </button>
        </section>

        <section aria-labelledby="exp-h" className={card}>
          <h2 id="exp-h" className={h2}>
            Experience
          </h2>
          <p className="mt-1 text-[14px] text-ink-muted">
            Jobs, part-time work, freelance clients, internships and volunteering all count. Projects you deliver on DokkhoNagorik are added for you.
          </p>
          <ul className="mt-5 space-y-5">
            {d.experience.map((e, n) => (
              <li key={e.id} className="rounded-2xl bg-field/60 p-4 ring-1 ring-inset ring-ink/10">
                <fieldset className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <legend className="sr-only">Experience {n + 1}</legend>
                  <Field id={`exp-title-${e.id}`} label="Role">
                    <input id={`exp-title-${e.id}`} value={e.title} onChange={(x) => setExp(e.id, { title: x.target.value })} className={fieldCls} />
                  </Field>
                  <Field id={`exp-org-${e.id}`} label="Organisation or client">
                    <input id={`exp-org-${e.id}`} value={e.organisation} onChange={(x) => setExp(e.id, { organisation: x.target.value })} className={fieldCls} />
                  </Field>
                  <Field id={`exp-kind-${e.id}`} label="Type">
                    <select id={`exp-kind-${e.id}`} value={e.kind} onChange={(x) => setExp(e.id, { kind: x.target.value as ExperienceKind })} className={fieldCls}>
                      {KINDS.map((k) => (
                        <option key={k}>{k}</option>
                      ))}
                    </select>
                  </Field>
                  <div className="grid grid-cols-2 gap-3">
                    <Field id={`exp-start-${e.id}`} label="From">
                      <input id={`exp-start-${e.id}`} type="month" value={e.start} onChange={(x) => setExp(e.id, { start: x.target.value })} className={fieldCls} />
                    </Field>
                    <Field id={`exp-end-${e.id}`} label="To" hint="Empty if current.">
                      <input id={`exp-end-${e.id}`} type="month" value={e.end} onChange={(x) => setExp(e.id, { end: x.target.value })} className={fieldCls} />
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <Field id={`exp-det-${e.id}`} label="What you did" hint="One point per line. Start with a verb and add a result if you can, for example: Edited 40 product reels for an online clothing shop.">
                      <textarea id={`exp-det-${e.id}`} rows={3} value={e.details} onChange={(x) => setExp(e.id, { details: x.target.value })} className={areaCls} />
                    </Field>
                  </div>
                </fieldset>
                <button type="button" onClick={() => set("experience", d.experience.filter((x) => x.id !== e.id))} className={`${removeBtn} mt-2`}>
                  <Trash2 className="h-4 w-4" aria-hidden /> Remove
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => set("experience", [...d.experience, { id: newId(), title: "", organisation: "", kind: "Job", start: "", end: "", details: "" }])}
            className={`${addBtn} ${d.experience.length ? "mt-4" : "mt-5"}`}
          >
            <Plus className="h-4 w-4" aria-hidden /> Add experience
          </button>
        </section>

        <section aria-labelledby="lang-h" className={card}>
          <h2 id="lang-h" className={h2}>
            Languages
          </h2>
          <ul className="mt-5 space-y-3">
            {d.languages.map((l, i) => (
              <li key={i} className="flex flex-wrap items-end gap-3">
                <div className="min-w-[160px] flex-1">
                  <Field id={`lang-${i}`} label="Language">
                    <input
                      id={`lang-${i}`}
                      value={l.name}
                      onChange={(x) => set("languages", d.languages.map((y, j) => (j === i ? { ...y, name: x.target.value } : y)))}
                      className={fieldCls}
                    />
                  </Field>
                </div>
                <div className="w-44">
                  <Field id={`lang-lvl-${i}`} label="Level">
                    <select
                      id={`lang-lvl-${i}`}
                      value={l.level}
                      onChange={(x) => set("languages", d.languages.map((y, j) => (j === i ? { ...y, level: x.target.value as LanguageLevel } : y)))}
                      className={fieldCls}
                    >
                      {LEVELS.map((v) => (
                        <option key={v}>{v}</option>
                      ))}
                    </select>
                  </Field>
                </div>
                <button type="button" onClick={() => set("languages", d.languages.filter((_, j) => j !== i))} className={`${removeBtn} mb-1.5`}>
                  <Trash2 className="h-4 w-4" aria-hidden /> <span className="sr-only">Remove {l.name || "language"}</span>
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() =>
set("languages", [...d.languages, { name: "", level: "Professional" }])
            }
            className={`${addBtn} ${d.languages.length ? "mt-4" : "mt-5"}`}
          >
            <Plus className="h-4 w-4" aria-hidden /> Add language
          </button>
        </section>
      </div>

      <div className="sticky bottom-20 sm:bottom-4 z-20 mt-8 flex items-center gap-3 rounded-full bg-white/90 p-2 pl-5 ring-1 ring-ink/10 backdrop-blur sm:w-fit">
        <p role="status" className="flex-1 text-[14px] text-ink-soft">
          {saved ? (
            <span className="inline-flex items-center gap-1.5 text-paddy-deep">
              <Check className="h-4 w-4" aria-hidden /> Saved to your CV
            </span>
          ) : (
            "Changes save when you press Save"
          )}
        </p>
        <button type="submit" className="press inline-flex h-11 items-center rounded-full bg-paddy px-6 text-[14.5px] font-semibold text-white hover:bg-paddy-deep cursor-pointer">
          Save
        </button>
      </div>
    </form>
  );
}
