"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, X } from "lucide-react";

const CONSENT_KEY = "dokkhonagorik_cookie_consent_v1";

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleChoice = (choice: "accepted" | "essential") => {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Ignore storage access errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-label="Cookie and local storage consent"
      className="fixed bottom-20 left-4 right-4 md:left-auto md:right-5 md:max-w-md z-50 glass-strong glass-blur settle-in rounded-[22px] p-4 sm:p-5 text-ink"
    >
      <div className="relative z-[2] flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
          <ShieldCheck className="w-4 h-4 text-[#1c6b48] flex-shrink-0" />
          <span>Privacy &amp; Storage Preferences</span>
        </div>
        <button
          onClick={() => handleChoice("essential")}
          aria-label="Dismiss cookie banner"
          className="text-slate-400 hover:text-slate-700 p-1 rounded-lg transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="relative z-[2] mt-2 text-[13px] text-ink-soft leading-relaxed">
        DokkhoNagorik uses essential browser storage to keep your session, roadmap progress,
        and preferences working.{" "}
        <Link href="/privacy" className="text-[#1c6b48] font-medium hover:underline">
          Privacy Policy
        </Link>
        .
      </p>

      <div className="relative z-[2] mt-3.5 flex items-center gap-2">
        <button
          onClick={() => handleChoice("accepted")}
          className="press px-4 py-2 rounded-full bg-paddy hover:bg-paddy-deep text-white text-[13px] font-semibold cursor-pointer"
        >
          Accept All
        </button>
        <button
          onClick={() => handleChoice("essential")}
          className="press px-4 py-2 rounded-full bg-white/60 hover:bg-white/85 text-ink text-[13px] font-semibold cursor-pointer"
        >
          Essential Only
        </button>
      </div>
    </aside>
  );
}
