"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { ROLE_INFO, roleReady } from "@/lib/account";
import type { Role } from "@/types";

/**
 * Dashboards need an account. Signed-out visitors go to sign in and come back here afterwards.
 * A real account that opens another role's dashboard switches to that role, or sets it up first.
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
  const needsSwitch = Boolean(currentUser?.cloud && role !== "admin" && currentUser.role !== role);
  const needsSetup = Boolean(!setup && currentUser?.cloud && role !== "admin" && !roleReady(currentUser, role));

  useEffect(() => {
    if (signedOut) {
      router.replace(`/login?next=${encodeURIComponent(window.location.pathname)}`);
      return;
    }
    if (needsSwitch) switchRole(role);
    if (needsSetup && role !== "admin") router.replace(ROLE_INFO[role].setup);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signedOut, needsSwitch, needsSetup, role]);

  if (!ready || !currentUser || needsSetup) {
    return <div className="min-h-screen bg-field" aria-busy="true" aria-label="Loading your dashboard" />;
  }
  return <>{children}</>;
}
