"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import {
  SOCIAL_LABEL,
  getProfileCompletion,
  getSocial,
  saveSocial,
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
              ? "Everything is done. Your public page shows the Complete profile badge."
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
