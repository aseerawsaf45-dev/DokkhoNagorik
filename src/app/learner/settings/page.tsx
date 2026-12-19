"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import {
  SOCIAL_LABEL,
  approveVerification,
  getProfileCompletion,
  getSocial,
  getVerification,
  saveSocial,
  submitVerification,
  useEngagementVersion,
  type SocialKey,
  type Verification,
} from "@/lib/engagement";
import type { User } from "@/types";
import { Award, BadgeCheck, Check, Circle, Clock, ShieldAlert } from "lucide-react";

const subscribeNoop = () => () => {};
const useIsClient = () => useSyncExternalStore(subscribeNoop, () => true, () => false);

const card = "rounded-[20px] bg-white ring-1 ring-ink/10 p-6 sm:p-8";
const h2 = "font-display type-semicondensed text-[24px] leading-tight font-semibold";
const fieldCls =
  "h-12 w-full rounded-xl bg-white px-4 text-[15px] text-ink ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy aria-[invalid=true]:ring-shapla";
const labelCls = "mb-1.5 block text-[14px] font-medium text-ink";
const primaryBtn =
  "press inline-flex h-11 items-center rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep cursor-pointer";

const dateFmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Dhaka" });

export default function LearnerSettingsPage() {
  const { currentUser } = useApp();
  const isClient = useIsClient();
  useEngagementVersion();

  if (!isClient || !currentUser) {
    return (
      <div className="max-w-3xl" aria-busy="true">
        <div className="h-10 w-48 rounded-xl bg-ink/5" />
        <div className="mt-8 h-56 rounded-[20px] bg-ink/5" />
        <div className="mt-6 h-72 rounded-[20px] bg-ink/5" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl text-ink">
      <h1 className="font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] leading-[1.05] font-semibold">
        Settings
      </h1>
      <p className="mt-2 text-[15px] text-ink-soft">Your account, linked profiles and identity verification</p>

      <div className="mt-8 space-y-6">
        <CompletionCard userId={currentUser.id} />
        <AccountForm key={currentUser.id} user={currentUser} />
        <SocialForm key={`social-${currentUser.id}`} userId={currentUser.id} />
        <VerificationSection userId={currentUser.id} />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Profile completion
// ---------------------------------------------------------------------------

function CompletionCard({ userId }: { userId: string }) {
  const { percent, items } = getProfileCompletion(userId);
  const left = items.filter((i) => !i.done).length;

  return (
    <section aria-labelledby="completion-h" className={card}>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 id="completion-h" className={h2}>
            Profile completion
          </h2>
          <p className="mt-1 text-[14.5px] text-ink-soft">
            {left === 0
              ? "Everything is done. Businesses see the Complete profile badge on your public page."
              : `${left} ${left === 1 ? "step" : "steps"} left. Reach 100% to earn the Complete profile badge.`}
          </p>
        </div>
        <p className="font-display type-condensed text-[56px] leading-none font-semibold tabular-nums">{percent}%</p>
      </div>

      <div
        role="progressbar"
        aria-label="Profile completion"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="mt-5 h-2.5 overflow-hidden rounded-full bg-field"
      >
        <div className="h-full rounded-full bg-paddy transition-[width] duration-500" style={{ width: `${percent}%` }} />
      </div>

      {percent === 100 && (
        <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-paddy-wash px-3.5 py-1.5 text-[14px] font-semibold text-paddy-deep">
          <Award className="h-4 w-4" aria-hidden />
          Complete profile badge earned
        </p>
      )}

      <ul className="mt-6 divide-y divide-ink/10 border-t border-ink/10">
        {items.map((item) => (
          <li key={item.id} className="flex items-center justify-between gap-4 py-3.5">
            <span className="flex items-center gap-3 text-[15px]">
              {item.done ? (
                <span className="grid h-5 w-5 place-items-center rounded-full bg-paddy text-white">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                </span>
              ) : (
                <Circle className="h-5 w-5 text-ink/25" aria-hidden />
              )}
              <span className={item.done ? "text-ink-soft" : "text-ink"}>{item.label}</span>
              <span className="sr-only">{item.done ? "(done)" : "(not done)"}</span>
            </span>
            {!item.done && (
              <Link href={item.href} className="shrink-0 text-[14px] font-semibold text-paddy underline-offset-4 hover:underline">
                Do this
                <span className="sr-only">: {item.label}</span>
              </Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Account
// ---------------------------------------------------------------------------

function AccountForm({ user }: { user: User }) {
  const { refreshData } = useApp();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [country, setCountry] = useState(user.country);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    mockStore.setCurrentUser({ ...user, name, email, country });
    refreshData();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 3000);
  };

  return (
    <section aria-labelledby="account-h" className={card}>
      <h2 id="account-h" className={h2}>
        Account
      </h2>
      <form onSubmit={handleSave} className="mt-5 flex flex-col gap-4">
        <div>
          <label htmlFor="set-name" className={labelCls}>Full name</label>
          <input id="set-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className={fieldCls} />
        </div>
        <div>
          <label htmlFor="set-email" className={labelCls}>Email</label>
          <input id="set-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={fieldCls} />
        </div>
        <div>
          <label htmlFor="set-country" className={labelCls}>Country</label>
          <input id="set-country" type="text" value={country} onChange={(e) => setCountry(e.target.value)} className={fieldCls} />
        </div>
        <div className="mt-2 flex items-center gap-3">
          <button type="submit" className={primaryBtn}>
            Save changes
          </button>
          <p role="status" className="inline-flex items-center gap-1.5 text-[14px] text-paddy-deep">
            {saved && (
              <>
                <Check className="h-4 w-4" aria-hidden />
                Saved
              </>
            )}
          </p>
        </div>
      </form>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Social links
// ---------------------------------------------------------------------------

const SOCIAL_KEYS: SocialKey[] = ["linkedin", "github", "facebook", "youtube", "behance", "website"];

const SOCIAL_RULE: Record<SocialKey, { hosts: string[] | null; hint: string }> = {
  linkedin: { hosts: ["linkedin.com"], hint: "a linkedin.com link, for example linkedin.com/in/your-name" },
  github: { hosts: ["github.com"], hint: "a github.com link, for example github.com/your-name" },
  facebook: { hosts: ["facebook.com", "fb.com"], hint: "a facebook.com link to your profile or page" },
  youtube: { hosts: ["youtube.com", "youtu.be"], hint: "a youtube.com link to your channel" },
  behance: { hosts: ["behance.net"], hint: "a behance.net link, for example behance.net/your-name" },
  website: { hosts: null, hint: "a full link that starts with https://" },
};

function validateSocial(key: SocialKey, raw: string): string | null {
  const value = raw.trim();
  if (!value) return null;
  const rule = SOCIAL_RULE[key];
  if (key === "website" && !/^https:\/\//i.test(value)) return `Enter ${rule.hint}`;
  let url: URL;
  try {
    url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
  } catch {
    return `Enter ${rule.hint}`;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return `Enter ${rule.hint}`;
  const host = url.hostname.toLowerCase();
  if (rule.hosts && !rule.hosts.some((h) => host === h || host.endsWith(`.${h}`))) return `Enter ${rule.hint}`;
  if (!rule.hosts && !host.includes(".")) return `Enter ${rule.hint}`;
  return null;
}

function SocialForm({ userId }: { userId: string }) {
  const [values, setValues] = useState<Record<SocialKey, string>>(() => {
    const s = getSocial(userId);
    return Object.fromEntries(SOCIAL_KEYS.map((k) => [k, s[k] ?? ""])) as Record<SocialKey, string>;
  });
  const [errors, setErrors] = useState<Partial<Record<SocialKey, string>>>({});
  const [status, setStatus] = useState<"idle" | "saved" | "error">("idle");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<SocialKey, string>> = {};
    for (const k of SOCIAL_KEYS) {
      const err = validateSocial(k, values[k]);
      if (err) next[k] = err;
    }
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("error");
      document.getElementById(`social-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    saveSocial(userId, values);
    setStatus("saved");
    window.setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <section aria-labelledby="social-h" className={card}>
      <h2 id="social-h" className={h2}>
        Linked profiles
      </h2>
      <p className="mt-1 text-[14.5px] text-ink-soft">
        These appear on your public page. Link at least two for your profile to count as complete.
      </p>
      <form onSubmit={handleSave} noValidate className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {SOCIAL_KEYS.map((k) => (
          <div key={k}>
            <label htmlFor={`social-${k}`} className={labelCls}>
              {SOCIAL_LABEL[k]}
            </label>
            <input
              id={`social-${k}`}
              type="url"
              inputMode="url"
              autoComplete="url"
              value={values[k]}
              onChange={(e) => {
                const v = e.target.value;
                setValues((prev) => ({ ...prev, [k]: v }));
                if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
              }}
              aria-invalid={errors[k] ? true : undefined}
              aria-describedby={errors[k] ? `social-${k}-err` : undefined}
              className={fieldCls}
            />
            {errors[k] && (
              <p id={`social-${k}-err`} className="mt-1.5 text-[13.5px] text-shapla">
                {errors[k]}
              </p>
            )}
          </div>
        ))}
        <div className="sm:col-span-2 mt-2 flex items-center gap-3">
          <button type="submit" className={primaryBtn}>
            Save links
          </button>
          <p role="status" className="inline-flex items-center gap-1.5 text-[14px]">
            {status === "saved" && (
              <span className="inline-flex items-center gap-1.5 text-paddy-deep">
                <Check className="h-4 w-4" aria-hidden />
                Saved
              </span>
            )}
            {status === "error" && <span className="text-shapla">Fix the highlighted links</span>}
          </p>
        </div>
      </form>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Identity verification
// ---------------------------------------------------------------------------

const METHOD_LABEL: Record<Verification["method"], string> = {
  "student-id": "Student ID card",
  nid: "National ID (NID) card",
};
const METHOD_SHORT: Record<Verification["method"], string> = { "student-id": "student ID card", nid: "NID card" };
const ACCEPTED = ["image/jpeg", "image/png", "image/webp", "image/heic", "application/pdf"];
const MAX_BYTES = 5 * 1024 * 1024;

function VerificationSection({ userId }: { userId: string }) {
  const v = getVerification(userId);
  const [resubmitting, setResubmitting] = useState(false);
  const showForm = !v || (v.status === "rejected" && resubmitting);

  return (
    <section id="verification" aria-labelledby="verification-h" className={`${card} scroll-mt-24`}>
      <h2 id="verification-h" className={h2}>
        Identity verification
      </h2>
      <p className="mt-1 max-w-[60ch] text-[14.5px] leading-relaxed text-ink-soft">
        Businesses pay into escrow before work starts, so they need to know they are dealing with a real person.
        Verify once with your student ID or NID. It takes a few minutes and it is required for a complete profile.{" "}
        <Link href="/about#verification" className="font-medium text-paddy underline-offset-4 hover:underline">
          Why we ask
        </Link>
      </p>

      {v && v.status === "pending" && (
        <div className="mt-6 rounded-xl bg-[#fbecc4] p-5 text-[#8a6410]">
          <p className="flex items-center gap-2 text-[15px] font-semibold">
            <Clock className="h-4 w-4" aria-hidden />
            Waiting for review
          </p>
          <p className="mt-1.5 text-[14.5px] leading-relaxed">
            You sent your {METHOD_SHORT[v.method]} ({v.fileName}) on{" "}
            {dateFmt(v.submittedAt)}. A reviewer checks it by hand and you will get a notification when it is done.
          </p>
          <div className="mt-4 border-t border-[#8a6410]/20 pt-4">
            <p className="text-[13.5px]">Demo only. In the live product a reviewer does this, not you.</p>
            <button
              type="button"
              onClick={() => approveVerification(userId)}
              className="press mt-2 inline-flex h-10 items-center rounded-full bg-white px-4 text-[14px] font-semibold text-ink ring-1 ring-inset ring-ink/15 hover:ring-ink/30 cursor-pointer"
            >
              Prototype: approve as reviewer
            </button>
          </div>
        </div>
      )}

      {v && v.status === "verified" && (
        <div className="mt-6 flex items-start gap-3 rounded-xl bg-paddy-wash p-5 text-paddy-deep">
          <BadgeCheck className="h-6 w-6 shrink-0 text-paddy" aria-hidden />
          <div>
            <p className="text-[15px] font-semibold">Identity verified</p>
            <p className="mt-1 text-[14.5px] leading-relaxed">
              Checked with your {METHOD_SHORT[v.method]}
              {v.reviewedAt ? ` on ${dateFmt(v.reviewedAt)}` : ""}. Your public page now shows the Verified badge.
            </p>
          </div>
        </div>
      )}

      {v && v.status === "rejected" && !resubmitting && (
        <div className="mt-6 rounded-xl bg-shapla-wash p-5">
          <p className="flex items-center gap-2 text-[15px] font-semibold text-shapla">
            <ShieldAlert className="h-4 w-4" aria-hidden />
            The reviewer could not accept this document
          </p>
          <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-soft">
            Usually the photo is blurred, cut off, or the name doesn&apos;t match your account. Take a new photo in good
            light with all four corners visible, then send it again.
          </p>
          <button type="button" onClick={() => setResubmitting(true)} className={`${primaryBtn} mt-4`}>
            Send a new document
          </button>
        </div>
      )}

      {showForm && <VerificationForm userId={userId} onDone={() => setResubmitting(false)} />}
    </section>
  );
}

function VerificationForm({ userId, onDone }: { userId: string; onDone: () => void }) {
  const [method, setMethod] = useState<Verification["method"]>("student-id");
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onFile = (f: File | null) => {
    setFile(null);
    setError(null);
    if (!f) return;
    if (!ACCEPTED.includes(f.type)) {
      setError("Choose a photo (JPG, PNG, WebP or HEIC) or a PDF");
      return;
    }
    if (f.size > MAX_BYTES) {
      setError(`This file is ${(f.size / 1024 / 1024).toFixed(1)} MB. The limit is 5 MB.`);
      return;
    }
    setFile(f);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError(error ?? "Choose a photo or PDF of your card");
      document.getElementById("verif-file")?.focus();
      return;
    }
    submitVerification(userId, method, file.name);
    onDone();
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-6">
      <fieldset>
        <legend className={labelCls}>Document</legend>
        <div className="mt-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {(Object.keys(METHOD_LABEL) as Verification["method"][]).map((m) => (
            <label
              key={m}
              className={`flex cursor-pointer items-start gap-3 rounded-xl p-4 ring-1 ring-inset ${
                method === m ? "bg-paddy-wash ring-2 ring-paddy" : "bg-white ring-ink/15 hover:ring-ink/30"
              }`}
            >
              <input
                type="radio"
                name="verif-method"
                value={m}
                checked={method === m}
                onChange={() => setMethod(m)}
                className="mt-1 h-4 w-4 accent-[var(--color-paddy)]"
              />
              <span>
                <span className="block text-[15px] font-semibold">{METHOD_LABEL[m]}</span>
                <span className="mt-0.5 block text-[13.5px] text-ink-soft">
                  {m === "student-id"
                    ? "From a school, college or university in Bangladesh"
                    : "The front of your Bangladeshi national ID card"}
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="verif-file" className={labelCls}>
          Photo or scan of the card
        </label>
        <input
          id="verif-file"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/heic,application/pdf"
          onChange={(e) => onFile(e.target.files?.[0] ?? null)}
          aria-invalid={error ? true : undefined}
          aria-describedby={`verif-file-help${error ? " verif-file-err" : ""}`}
          className="block w-full rounded-xl bg-white p-2 text-[14.5px] text-ink-soft ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy aria-[invalid=true]:ring-shapla file:mr-3 file:h-9 file:cursor-pointer file:rounded-full file:border-0 file:bg-field file:px-4 file:text-[14px] file:font-semibold file:text-ink"
        />
        <p id="verif-file-help" className="mt-1.5 text-[13.5px] text-ink-muted">
          JPG, PNG, WebP, HEIC or PDF, up to 5 MB. Your name and photo must be readable. We never ask you to type your NID
          number.
        </p>
        {error && (
          <p id="verif-file-err" role="alert" className="mt-1.5 text-[13.5px] text-shapla">
            {error}
          </p>
        )}
      </div>

      <p className="rounded-xl bg-field p-4 text-[14px] leading-relaxed text-ink-soft">
        In this prototype only the file name is saved. In production the document is encrypted, seen only by a reviewer,
        and deleted 30 days after review.
      </p>

      <div>
        <button type="submit" className={primaryBtn}>
          Send for review
        </button>
      </div>
    </form>
  );
}
