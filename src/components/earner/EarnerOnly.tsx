"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { roleReady } from "@/lib/account";
import { DashboardSidebar } from "@/components/shared/DashboardSidebar";

const button = "press inline-flex h-12 items-center rounded-full bg-paddy px-6 text-[15px] font-semibold text-white hover:bg-paddy-deep cursor-pointer";

/**
 * For signed-in earners only. A real account is an earner once its earner profile is filled in; it keeps
 * its learning menu, because the rest of the earner area only has sample data. Sample accounts use the
 * sample earner.
 */
export function EarnerOnly({ children }: { children: React.ReactNode }) {
  const { currentUser, ready, switchRole } = useApp();
  const router = useRouter();
  const signedOut = ready && !currentUser;

  useEffect(() => {
    if (signedOut) router.replace(`/login?next=${encodeURIComponent("/client-messages")}`);
  }, [signedOut, router]);

  if (!ready || !currentUser) return <div className="min-h-screen bg-field" aria-busy="true" aria-label="Loading" />;
  const real = Boolean(currentUser.cloud);
  const earner = real ? roleReady(currentUser, "earner") : currentUser.role === "earner";

  return (
    <div className="flex min-h-screen bg-field">
      <DashboardSidebar role={real || currentUser.role === "learner" ? "learner" : currentUser.role} />
      <main id="main" className="flex min-h-screen min-w-0 flex-1 flex-col pt-14 lg:pl-64 lg:pt-0">
        <div className="mx-auto w-full max-w-7xl flex-1 p-4 pb-24 sm:p-6 sm:pb-24 lg:p-8 lg:pb-24">
          {earner ? (
            children
          ) : (
            <div className="grid min-h-[70vh] place-items-center text-ink">
              <div className="max-w-[520px] text-center">
                <h1 className="font-display type-semicondensed text-[clamp(30px,4vw,44px)] leading-[1.05] font-semibold">Client messages is for earners</h1>
                <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">
                  {real
                    ? "Set up your earner profile first. The AI uses it to write proposals and emails that say only what is true about you."
                    : "Switch to the sample earner to try it."}
                </p>
                <div className="mt-7">
                  {real ? (
                    <Link href="/onboarding/earner" className={button}>Set up earner profile</Link>
                  ) : (
                    <button type="button" onClick={() => switchRole("earner")} className={button}>Open the sample earner</button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
