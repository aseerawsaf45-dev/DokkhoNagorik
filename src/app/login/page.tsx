"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { safeNext } from "@/lib/account";
import { GoogleSignIn } from "@/components/shared/GoogleSignIn";
import { landingFor } from "@/lib/guestTalk";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { cloudEnabled, isDemoEmail, sendPasswordReset, signIn } from "@/lib/cloud";
import type { User } from "@/types";

const subscribeNoop = () => () => {};

function authMessage(e: unknown) {
  const m = e instanceof Error ? e.message : String(e);
  if (/invalid login credentials/i.test(m)) return "The email or password is wrong.";
  if (/email not confirmed/i.test(m)) return "Confirm your email first: open the link we sent you, then sign in.";
  if (/rate limit|too many/i.test(m)) return "Too many tries. Wait a minute and try again.";
  if (/fetch|network/i.test(m)) return "Couldn't reach the server. Check your connection and try again.";
  return "Sign-in didn't work. Try again in a moment.";
}

const NOTICES: Record<string, string> = {
  failed: "You're signed in, but your account couldn't be loaded. Check your connection and reload this page.",
  google: "Signing you in…",
  confirmed: "Your email is confirmed. Sign in to continue.",
  expired: "You were signed out. Sign in again to continue.",
  reset: "Your password is changed. Sign in with the new one.",
};

const inputClass =
  "h-12 w-full rounded-xl bg-white px-4 text-[15px] text-ink ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy";

export default function LoginPage() {
  const router = useRouter();
  const { setCurrentUser } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);
  const search = useSyncExternalStore(subscribeNoop, () => window.location.search, () => "");
  const noticeKey = Object.keys(NOTICES).find((k) => new URLSearchParams(search).has(k));
  // Google or an email link can come back with an error instead of a session.
  const hash = useSyncExternalStore(subscribeNoop, () => window.location.hash, () => "");
  const came = [new URLSearchParams(search), new URLSearchParams(hash.slice(1))].find((p) => p.has("error"));
  const returnError = came ? (came.get("error") === "access_denied" && !came.has("error_code") ? "Google sign-in was cancelled." : "That sign-in link didn't work. Try again, or use your email.") : "";
  const notice = returnError || info || (noticeKey ? NOTICES[noticeKey] : "");

  const go = (user: User) => {
    setCurrentUser(user);
    // Back to the page that asked them to sign in, else their dashboard.
    router.push(safeNext(new URLSearchParams(window.location.search).get("next")) ?? landingFor(user));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");
    if (isDemoEmail(email) || !cloudEnabled) {
      const user = mockStore.loginAs(email);
      if (user) go(user);
      else
        setError(
          cloudEnabled
            ? "No sample account uses this email."
            : "Sign-in isn't available right now. You can still look around with a sample account."
        );
      return;
    }
    setBusy(true);
    try {
      go(await signIn(email, password));
    } catch (err) {
      setError(authMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const forgot = async () => {
    setError("");
    setInfo("");
    if (!email || isDemoEmail(email)) {
      setError("Type the email you signed up with, then choose Forgot password.");
      return;
    }
    setBusy(true);
    try {
      await sendPasswordReset(email);
      setInfo(`If an account uses ${email.trim()}, we've sent it a link to choose a new password.`);
    } catch (err) {
      setError(authMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col text-ink">
      <PublicNavbar />
      <main id="main" className="flex-1 flex items-center justify-center px-5 pt-32 pb-20">
        <div className="glass-strong w-full max-w-[460px] rounded-[28px] p-6 sm:p-10">
          <div className="relative z-[2]">
            <h1 className="font-display type-semicondensed text-[36px] leading-[1.05] font-semibold">Sign in</h1>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
              Pick up where you left off.
            </p>

            {notice && (
              <p role="status" className="mt-6 rounded-xl bg-paddy-wash px-4 py-3 text-[14px] leading-relaxed text-paddy-deep">
                {notice}
              </p>
            )}
            <div className="mt-8">
              <GoogleSignIn />
            </div>
            <form onSubmit={handleLogin} className="space-y-5">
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
                disabled={busy}
                className="press h-12 w-full cursor-pointer rounded-full bg-paddy px-6 text-[15px] font-semibold text-white hover:bg-paddy-deep disabled:opacity-60"
              >
                {busy ? "Signing in…" : "Sign in"}
              </button>
              {cloudEnabled && (
                <button
                  type="button"
                  onClick={forgot}
                  disabled={busy}
                  className="block w-full cursor-pointer text-center text-[14px] font-medium text-paddy hover:underline disabled:opacity-60"
                >
                  Forgot password?
                </button>
              )}
            </form>

            <p className="mt-8 text-[14px] text-ink-soft">
              New here?{" "}
              <Link href="/register" className="font-semibold text-paddy hover:underline">
                Create a free account
              </Link>{" "}
              or{" "}
              <Link href="/demo" className="font-semibold text-paddy hover:underline">
                look around with a sample account
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
