"use client";

import { useEffect, useState } from "react";
import { googleReady, signInWithGoogle } from "@/lib/cloud";

/** "Continue with Google", shown only while Google sign-in is switched on in Supabase. */
export function GoogleSignIn() {
  const [on, setOn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    void googleReady().then((yes) => alive && setOn(yes));
    // Coming back with the browser's Back button restores the page as it was left.
    const back = () => setBusy(false);
    window.addEventListener("pageshow", back);
    return () => {
      alive = false;
      window.removeEventListener("pageshow", back);
    };
  }, []);

  if (!on) return null;
  const go = async () => {
    setBusy(true);
    setError("");
    try {
      await signInWithGoogle(new URLSearchParams(window.location.search).get("next"));
    } catch {
      setError("Couldn't open Google. Check your connection and try again.");
      setBusy(false);
    }
  };
  return (
    <div className="mb-6">
      <button
        type="button"
        onClick={go}
        disabled={busy}
        className="press inline-flex h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[#ffffff] px-6 text-[15px] font-semibold text-[#1f1f1f] ring-1 ring-inset ring-[#747775] hover:bg-[#f2f2f2] disabled:opacity-60"
      >
        <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden>
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
          <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
        </svg>
        {busy ? "Opening Google…" : "Continue with Google"}
      </button>
      {error && (
        <p role="alert" className="mt-2 text-[14px] text-shapla">
          {error}
        </p>
      )}
      <p className="mt-6 flex items-center gap-3 text-[13px] text-ink-muted before:h-px before:flex-1 before:bg-ink/15 after:h-px after:flex-1 after:bg-ink/15">or use email</p>
    </div>
  );
}
