"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { cloudEnabled, setNewPassword, signOut } from "@/lib/cloud";

const inputClass =
  "h-12 w-full rounded-xl bg-white px-4 text-[15px] text-ink ring-1 ring-inset ring-ink/15 focus:outline-none focus:ring-2 focus:ring-paddy";

/** Opened from the password-reset email: the link signs the person in, then they choose a new password. */
export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password.length < 8) return setError("Use at least 8 characters.");
    if (password !== confirm) return setError("The two passwords don't match.");
    setBusy(true);
    try {
      await setNewPassword(password);
      await signOut();
      router.push("/login?reset=1");
    } catch (err) {
      const m = err instanceof Error ? err.message : "";
      setError(
        /session|jwt|auth/i.test(m)
          ? "This reset link has expired. Ask for a new one from the sign-in page."
          : "Couldn't change the password right now. Try again in a moment."
      );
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
            <h1 className="font-display type-semicondensed text-[36px] leading-[1.05] font-semibold">Choose a new password</h1>
            {!cloudEnabled ? (
              <p className="mt-3 text-[15px] text-ink-soft">Real accounts aren&apos;t switched on for this server yet.</p>
            ) : (
              <form onSubmit={submit} className="mt-8 space-y-5">
                <div>
                  <label htmlFor="new-password" className="mb-2 block text-[14px] font-medium">
                    New password
                  </label>
                  <input id="new-password" type="password" required minLength={8} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="confirm-password" className="mb-2 block text-[14px] font-medium">
                    Type it again
                  </label>
                  <input id="confirm-password" type="password" required minLength={8} autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className={inputClass} />
                </div>
                {error && (
                  <p role="alert" className="text-[14px] text-shapla">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={busy}
                  className="press h-12 w-full cursor-pointer rounded-full bg-paddy px-6 text-[15px] font-semibold text-white hover:bg-paddy-deep disabled:opacity-60"
                >
                  {busy ? "Saving…" : "Save new password"}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
