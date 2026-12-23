"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { ROLE_INFO, roleReady } from "@/lib/account";
import { NotOpenYet } from "./SampleOnly";
import type { Role } from "@/types";

/**
 * Dashboards need an account. Signed-out visitors go to sign in and come back here afterwards.
 * A real account that opens another role's dashboard switches to that role, or sets it up first.
 * Demo visitors switch to that role's sample account. Admin is never granted by a switch to a real
 * account: only an account whose role is already admin gets in.
 */
export function RoleGate({
  role,
  setup = false,
  children,
}: {
  role: Role;
  /** On the role's setup form: only sign-in and the role switch apply. */
  setup?: boolean;
  children: React.ReactNode;
}) {
  const { currentUser, ready, switchRole } = useApp();
  const router = useRouter();

  const signedOut = ready && !currentUser;
  const wrongRole = Boolean(currentUser && currentUser.role !== role);
  // A real account can fill in its earner profile (it opens Client messages) and stays on the learning side.
  const earnerSetup = setup && role === "earner";
  // Paid work and hiring only have sample data so far: real accounts can't enter them.
  const notOpen = Boolean(currentUser?.cloud) && (role === "earner" || role === "business") && !earnerSetup;
  const adminDenied = role === "admin" && wrongRole && Boolean(currentUser?.cloud);
  // A demo learner on a setup form (say, becoming an earner) stays on their own account.
  const needsSwitch = wrongRole && !adminDenied && !notOpen && !earnerSetup && (Boolean(currentUser?.cloud) || !setup);
  const needsSetup = Boolean(!notOpen && !setup && currentUser?.cloud && role !== "admin" && !roleReady(currentUser, role));

  useEffect(() => {
    if (signedOut) {
      router.replace(`/login?next=${encodeURIComponent(window.location.pathname)}`);
      return;
    }
    if (needsSwitch) switchRole(role);
    if (needsSetup && role !== "admin") router.replace(ROLE_INFO[role].setup);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signedOut, needsSwitch, needsSetup, role]);

  if (adminDenied) {
    return (
      <main id="main" className="grid min-h-screen place-items-center bg-field px-5 text-center text-ink">
        <div>
          <h1 className="font-display text-[32px] font-semibold">Admins only</h1>
          <p className="mt-2 text-[16px] text-ink-soft">This page is for the moderation team.</p>
          <Link href="/" className="mt-6 inline-flex h-11 items-center rounded-full bg-paddy px-6 font-semibold text-white">
            Back to the homepage
          </Link>
        </div>
      </main>
    );
  }
  if (notOpen) return <NotOpenYet />;
  if (!ready || !currentUser || needsSetup || needsSwitch) {
    return <div className="min-h-screen bg-field" aria-busy="true" aria-label="Loading your dashboard" />;
  }
  return <>{children}</>;
}
