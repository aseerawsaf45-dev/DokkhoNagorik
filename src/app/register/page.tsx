"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { Briefcase, GraduationCap, Building2 } from "lucide-react";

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

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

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
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
          />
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

      <button
        type="submit"
        className="press mt-2 h-12 w-full rounded-full bg-paddy px-6 text-[15px] font-semibold text-white hover:bg-paddy-deep"
      >
        Continue
      </button>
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
