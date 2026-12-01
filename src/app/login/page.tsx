"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { PublicNavbar } from "@/components/shared/PublicNavbar";

const inputClass =
  "h-12 w-full rounded-xl bg-white px-4 text-[15px] text-ink ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy";

const demoAccounts = [
  { email: "learner@dokkhonagorik.demo", label: "Learner", person: "Tanvir Ahmed" },
  { email: "earner@dokkhonagorik.demo", label: "Earner", person: "Sabbir Hossain" },
  { email: "business@dokkhonagorik.demo", label: "Business", person: "Karnaphuli Courier" },
  { email: "admin@dokkhonagorik.demo", label: "Admin", person: "Moderation team" },
];

export default function LoginPage() {
  const router = useRouter();
  const { setCurrentUser } = useApp();
  const [email, setEmail] = useState("learner@dokkhonagorik.demo");
  const [password, setPassword] = useState("demo1234");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = mockStore.loginAs(email);
    if (user) {
      setCurrentUser(user);
      if (user.role === "learner") router.push("/learner");
      else if (user.role === "earner") router.push("/earner");
      else if (user.role === "business") router.push("/business");
      else router.push("/admin");
    } else {
      setError("No demo account uses this email. Pick one of the demo accounts below.");
    }
  };

  const setDemoAccount = (roleEmail: string) => {
    setEmail(roleEmail);
    setPassword("demo1234");
    setError("");
  };

  return (
    <div className="relative min-h-screen flex flex-col text-ink">
      <PublicNavbar />
      <main id="main" className="flex-1 flex items-center justify-center px-5 pt-32 pb-20">
        <div className="glass-strong w-full max-w-[460px] rounded-[28px] p-6 sm:p-10">
          <div className="relative z-[2]">
            <h1 className="font-display type-semicondensed text-[36px] leading-[1.05] font-semibold">Sign in</h1>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
              This is a demo. Pick an account below or sign in with a demo email.
            </p>

            <form onSubmit={handleLogin} className="mt-8 space-y-5">
              <div>
                <label htmlFor="login-email" className="block text-[14px] font-medium text-ink mb-2">
                  Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? "login-email-error" : undefined}
                  className={inputClass}
                />
                {error && (
                  <p id="login-email-error" role="alert" className="mt-2 text-[14px] text-shapla">
                    {error}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="login-password" className="block text-[14px] font-medium text-ink mb-2">
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                className="press h-12 w-full rounded-full bg-paddy px-6 text-[15px] font-semibold text-white hover:bg-paddy-deep"
              >
                Sign in
              </button>
            </form>

            <fieldset className="mt-8 border-t border-ink/10 pt-6">
              <legend className="sr-only">Demo accounts</legend>
              <p className="text-[14px] text-ink-muted mb-3">Demo accounts, password demo1234</p>
              <div className="grid grid-cols-2 gap-2">
                {demoAccounts.map((acc) => {
                  const selected = email === acc.email;
                  return (
                    <button
                      key={acc.email}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setDemoAccount(acc.email)}
                      className={`rounded-xl px-3.5 py-3 text-left ring-1 ring-inset transition-colors ${
                        selected ? "bg-paddy-wash ring-paddy/40" : "bg-white/60 ring-ink/10 hover:bg-white"
                      }`}
                    >
                      <span className="block text-[14px] font-semibold text-ink">{acc.label}</span>
                      <span className="block text-[13px] text-ink-muted mt-0.5">{acc.person}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <p className="mt-8 text-[14px] text-ink-soft">
              New here?{" "}
              <Link href="/register" className="font-semibold text-paddy hover:underline">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
