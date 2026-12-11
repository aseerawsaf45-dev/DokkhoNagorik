"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, ChevronsUpDown, ExternalLink, Home, LayoutDashboard, LogOut, Settings, UserRound } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ROLE_INFO, SWITCHABLE, homeFor, roleReady } from "@/lib/account";
import { handleFor } from "@/lib/handle";

const DEMO_PEOPLE: Record<string, string> = {
  learner: "Tanvir Ahmed",
  earner: "Sabbir Hossain",
  business: "Karnaphuli Courier",
};

function Avatar({ name, size = 36 }: { name: string; size?: number }) {
  return (
    <span
      aria-hidden
      style={{ width: size, height: size, fontSize: size * 0.42 }}
      className="inline-flex shrink-0 items-center justify-center rounded-full bg-paddy text-white font-semibold"
    >
      {name.trim().charAt(0).toUpperCase() || "U"}
    </span>
  );
}

/**
 * The signed-in person's menu, like Upwork's: who you are, which side of your account is active
 * (learner, earner, business), a switch between them, your homepage view and sign out.
 */
export function AccountMenu({ variant = "avatar" }: { variant?: "avatar" | "sidebar" }) {
  const { currentUser, switchRole, signOut } = useApp();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!currentUser) return null;
  const isDemo = !currentUser.cloud;
  const active = currentUser.role;
  const roleLabel = active === "admin" ? "Admin" : ROLE_INFO[active].label;
  const handle = handleFor(currentUser);
  const hasPublicProfile = (active === "learner" || active === "earner") && (isDemo || roleReady(currentUser, active));
  const settingsHref = active === "admin" ? null : `/${active}/settings`;

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  const leave = async () => {
    setLeaving(true);
    await signOut();
    setOpen(false);
    setLeaving(false);
    router.push("/");
  };

  const itemClass =
    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[14px] text-ink-soft transition-colors hover:bg-field hover:text-ink";

  return (
    <div ref={ref} className="relative">
      {variant === "avatar" ? (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`Account menu for ${currentUser.name}, ${roleLabel}`}
          className="press grid h-11 w-11 cursor-pointer place-items-center rounded-full ring-2 ring-white/80 shadow-[0_2px_8px_-2px_rgb(18_38_30/0.25)]"
        >
          <Avatar name={currentUser.name} size={40} />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-field"
        >
          <Avatar name={currentUser.name} size={32} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[14px] font-medium text-ink">{currentUser.name}</span>
            <span className="block truncate text-[12.5px] text-ink-muted">
              {roleLabel}
              {isDemo ? " · demo" : ""}
            </span>
          </span>
          <ChevronsUpDown className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden />
        </button>
      )}

      {open && (
        <div
          id={panelId}
          className={`absolute z-[60] w-[min(320px,calc(100vw-24px))] rounded-[20px] bg-white p-2 text-ink shadow-[0_24px_60px_-12px_rgb(18_38_30/0.35)] ring-1 ring-ink/10 settle-in ${
            variant === "avatar" ? "right-0 top-[calc(100%+10px)]" : "bottom-[calc(100%+8px)] left-0"
          }`}
        >
          <div className="flex items-center gap-3 px-3 pb-3 pt-2">
            <Avatar name={currentUser.name} size={44} />
            <div className="min-w-0">
              <p className="truncate text-[15px] font-semibold">{currentUser.name}</p>
              <p className="truncate text-[13px] text-ink-muted">
                {isDemo ? "Demo account, sample data" : `dokkhonagorik/u/${handle}`}
              </p>
            </div>
          </div>

          <div className="border-t border-ink/10 pt-2">
            <p className="px-3 pb-1 text-[12px] font-medium uppercase tracking-[0.06em] text-ink-muted">
              {isDemo ? "Try another demo role" : "Switch role"}
            </p>
            {SWITCHABLE.map((role) => {
              const info = ROLE_INFO[role];
              const isActive = active === role;
              const ready = isDemo || roleReady(currentUser, role);
              return (
                <button
                  key={role}
                  type="button"
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => go(switchRole(role))}
                  className={`${itemClass} ${isActive ? "bg-paddy-wash text-ink" : ""}`}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-ink">{info.label}</span>
                    <span className="block truncate text-[12.5px] text-ink-muted">
                      {isDemo ? `${DEMO_PEOPLE[role]}, sample account` : info.blurb}
                    </span>
                  </span>
                  {isActive ? (
                    <Check className="h-4 w-4 shrink-0 text-paddy" aria-label="Active" />
                  ) : !ready ? (
                    <span className="shrink-0 rounded-full bg-haldi/25 px-2 py-0.5 text-[11.5px] font-semibold text-ink">Set up</span>
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="mt-2 border-t border-ink/10 pt-2">
            <button type="button" onClick={() => go(homeFor(currentUser))} className={itemClass}>
              <LayoutDashboard className="h-4 w-4 text-ink-muted" aria-hidden /> {roleLabel} dashboard
            </button>
            <button type="button" onClick={() => go("/")} className={itemClass}>
              <Home className="h-4 w-4 text-ink-muted" aria-hidden /> Homepage
            </button>
            {hasPublicProfile && (
              <Link href={`/u/${handle}`} onClick={() => setOpen(false)} className={itemClass}>
                <UserRound className="h-4 w-4 text-ink-muted" aria-hidden /> Your public profile
                <ExternalLink className="ml-auto h-3.5 w-3.5 text-ink-muted" aria-hidden />
              </Link>
            )}
            {settingsHref && (
              <button type="button" onClick={() => go(settingsHref)} className={itemClass}>
                <Settings className="h-4 w-4 text-ink-muted" aria-hidden /> Settings
              </button>
            )}
            <button type="button" onClick={leave} disabled={leaving} className={`${itemClass} disabled:opacity-60`}>
              <LogOut className="h-4 w-4 text-ink-muted" aria-hidden /> {leaving ? "Signing out…" : "Sign out"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
