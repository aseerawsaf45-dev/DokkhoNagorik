"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { Briefcase, GraduationCap, Building2, MailCheck } from "lucide-react";
import { cloudEnabled, handleIsFree, HANDLE_RULE, signUp, suggestHandle } from "@/lib/cloud";

type Role = "learner" | "earner" | "business";

const inputClass =
  "h-12 w-full rounded-xl bg-white px-4 text-[15px] text-ink ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy";

const roleOptions: { value: Role; label: string; hint: string; Icon: typeof GraduationCap }[] = [
  { value: "learner", label: "Learner", hint: "Build a skill", Icon: GraduationCap },
  { value: "earner", label: "Earner", hint: "Find paid projects", Icon: Briefcase },
  { value: "business", label: "Business", hint: "Hire for a project", Icon: Building2 },
];

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultRole = (searchParams.get("role") as Role) || "learner";

  const { setCurrentUser } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [country, setCountry] = useState("Bangladesh");
  const [role, setRole] = useState<Role>(defaultRole);

  const [handle, setHandle] = useState("");
  const [handleTouched, setHandleTouched] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [sentTo, setSentTo] = useState("");
  const shownHandle = handleTouched ? handle : suggestHandle(name);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name || !email) return;
    if (cloudEnabled) {
      if (password.length < 8) return setError("Use at least 8 characters for your password.");
      if (role !== "business" && !HANDLE_RULE.test(shownHandle))
        return setError("Your profile link needs 3 to 40 lowercase letters, numbers or dashes.");
      setBusy(true);
      try {
        if (role !== "business" && !(await handleIsFree(shownHandle))) {
          setError(`dokkhonagorik/u/${shownHandle} is taken. Try another profile link.`);
          return;
        }
        const res = await signUp({ name, email, password, role, country, handle: role === "business" ? suggestHandle(name) : shownHandle });
        if ("checkEmail" in res) {
          setSentTo(email.trim());
          return;
        }
        setCurrentUser(res.user);
        router.push(role === "learner" ? "/onboarding/learner" : role === "earner" ? "/onboarding/earner" : "/onboarding/business");
      } catch (err) {
        const m = err instanceof Error ? err.message : "";
        setError(
          /already registered|already exists/i.test(m)
            ? "An account already uses this email. Sign in instead."
            : /password/i.test(m)
              ? m
              : "Couldn't create the account right now. Try again in a moment."
        );
      } finally {
        setBusy(false);
      }
      return;
    }
    const newUser = mockStore.registerUser(name, email, country, role);
    setCurrentUser(newUser);

    // Redirect to role onboarding flow
    if (role === "learner") {
      router.push("/onboarding/learner");
    } else if (role === "earner") {
      router.push("/onboarding/earner");
    } else {
      router.push("/onboarding/business");
    }
  };

  if (sentTo) {
    return (
      <div role="status" className="rounded-2xl bg-paddy-wash p-6 text-paddy-deep">
        <MailCheck className="h-7 w-7" aria-hidden />
        <p className="mt-3 font-display text-[22px] font-semibold text-ink">Check your email</p>
        <p className="mt-2 text-[15px] leading-relaxed">
          We sent a link to <strong>{sentTo}</strong>. Open it to confirm your account, then sign in. It can take a
          minute; check spam if you don&apos;t see it.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleRegister} className="space-y-5">
      <fieldset>
        <legend className="block text-[14px] font-medium text-ink mb-2">I am joining as</legend>
        <div className="grid grid-cols-3 gap-2">
          {roleOptions.map(({ value, label, hint, Icon }) => {
            const selected = role === value;
            return (
              <label
                key={value}
                className={`flex cursor-pointer flex-col items-start gap-1.5 rounded-xl px-3 py-3 ring-1 ring-inset transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-shapla ${
                  selected ? "bg-paddy-wash ring-paddy/40" : "bg-white/60 ring-ink/10 hover:bg-white"
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value={value}
                  checked={selected}
                  onChange={() => setRole(value)}
                  className="sr-only"
                />
                <Icon className={`h-5 w-5 ${selected ? "text-paddy" : "text-ink-muted"}`} aria-hidden />
                <span className="text-[14px] font-semibold text-ink">{label}</span>
                <span className="text-[12.5px] leading-snug text-ink-muted">{hint}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label htmlFor="reg-name" className="block text-[14px] font-medium text-ink mb-2">
          Full name
        </label>
        <input
          id="reg-name"
          type="text"
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="reg-email" className="block text-[14px] font-medium text-ink mb-2">
          Email
        </label>
        <input
          id="reg-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
        />
      </div>

      {cloudEnabled && role !== "business" && (
        <div>
          <label htmlFor="reg-handle" className="block text-[14px] font-medium text-ink mb-2">
            Profile link
          </label>
          <div className="flex items-center rounded-xl bg-white ring-1 ring-inset ring-ink/15 focus-within:ring-2 focus-within:ring-paddy">
            <span className="pl-4 text-[14px] text-ink-muted">dokkhonagorik/u/</span>
            <input
              id="reg-handle"
              required
              value={shownHandle}
              onChange={(e) => {
                setHandleTouched(true);
                setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 40));
              }}
              aria-describedby="reg-handle-hint"
              className="h-12 min-w-0 flex-1 rounded-r-xl bg-transparent pr-4 text-[15px] text-ink focus:outline-none"
            />
          </div>
          <p id="reg-handle-hint" className="mt-1.5 text-[12.5px] text-ink-muted">
            Your public profile and CV live here. Lowercase letters, numbers and dashes.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-3">
        <div>
          <label htmlFor="reg-password" className="block text-[14px] font-medium text-ink mb-2">
            Password
          </label>
          <input
            id="reg-password"
            type="password"
            required
            autoComplete="new-password"
            minLength={cloudEnabled ? 8 : undefined}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-describedby="reg-password-hint"
            className={inputClass}
          />
          <p id="reg-password-hint" className="mt-1.5 text-[12.5px] text-ink-muted">At least 8 characters</p>
        </div>

        <div>
          <label htmlFor="reg-country" className="block text-[14px] font-medium text-ink mb-2">
            Country
          </label>
          <select
            id="reg-country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className={inputClass}
          >
            <option value="Bangladesh">Bangladesh</option>
            <option value="India">India</option>
            <option value="United States">United States</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      {error && (
        <p role="alert" className="text-[14px] text-shapla">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="press mt-2 h-12 w-full cursor-pointer rounded-full bg-paddy px-6 text-[15px] font-semibold text-white hover:bg-paddy-deep disabled:opacity-60"
      >
        {busy ? "Creating your account…" : "Continue"}
      </button>
      <p className="text-[12.5px] leading-relaxed text-ink-muted">
        {cloudEnabled
          ? "Your progress is saved to your account, so it follows you to any device."
          : "Prototype mode: this account is saved in this browser only."}{" "}
        By continuing you agree to the{" "}
        <Link href="/terms" className="underline underline-offset-2">terms</Link> and{" "}
        <Link href="/privacy" className="underline underline-offset-2">privacy policy</Link>.
      </p>
    </form>
  );
}

export default function RegisterPage() {
  return (
    <div className="relative min-h-screen flex flex-col text-ink">
      <PublicNavbar />
      <main id="main" className="flex-1 flex items-center justify-center px-5 pt-32 pb-20">
        <div className="glass-strong w-full max-w-[520px] rounded-[28px] p-6 sm:p-10">
          <div className="relative z-[2]">
            <h1 className="font-display type-semicondensed text-[36px] leading-[1.05] font-semibold">
              Create your account
            </h1>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
              Choose how you will use DokkhoNagorik. You can add another role later.
            </p>

            <div className="mt-8">
              <Suspense fallback={<p className="py-8 text-[14px] text-ink-muted">Loading form</p>}>
                <RegisterForm />
              </Suspense>
            </div>

            <p className="mt-8 text-[14px] text-ink-soft">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-paddy hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
