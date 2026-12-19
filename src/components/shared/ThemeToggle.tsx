"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

// Theme: saved choice in localStorage ("dn-theme"), else the system setting. The inline script in
// layout.tsx applies it before first paint so there is no flash.
const KEY = "dn-theme";
const EVENT = "dn-theme";

function isDark() {
  return document.documentElement.classList.contains("dark");
}
function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

export function setTheme(dark: boolean) {
  const root = document.documentElement;
  root.classList.add("theme-anim");
  root.classList.toggle("dark", dark);
  try {
    localStorage.setItem(KEY, dark ? "dark" : "light");
  } catch {
    /* storage blocked: applies for this visit */
  }
  window.dispatchEvent(new Event(EVENT));
  window.setTimeout(() => root.classList.remove("theme-anim"), 400);
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);
  return (
    <button
      type="button"
      onClick={() => setTheme(!dark)}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-ink-soft hover:bg-ink/5 hover:text-ink cursor-pointer ${className}`}
    >
      {dark ? <Sun className="h-[18px] w-[18px]" aria-hidden /> : <Moon className="h-[18px] w-[18px]" aria-hidden />}
    </button>
  );
}

