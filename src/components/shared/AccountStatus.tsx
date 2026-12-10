"use client";

import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { Cloud, CloudOff, LogOut, Loader2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { saveStatus, signOut, subscribeSaveStatus } from "@/lib/cloud";

/** Under the user's name in the dashboard: whether their work is saved, and a sign-out button. */
export function AccountStatus() {
  const router = useRouter();
  const { currentUser, setCurrentUser } = useApp();
  const status = useSyncExternalStore(subscribeSaveStatus, saveStatus, () => "idle" as const);
  const [leaving, setLeaving] = useState(false);

  if (!currentUser?.cloud) {
    return <p className="px-2 pb-1 text-[12px] text-ink-muted">Demo account, saved in this browser</p>;
  }

  const leave = async () => {
    setLeaving(true);
    await signOut();
    setCurrentUser(mockStore.getCurrentUser()!);
    router.push("/");
  };

  return (
    <div className="flex items-center justify-between gap-2 px-2 pb-1">
      <p className="flex items-center gap-1.5 text-[12px] text-ink-muted" aria-live="polite">
        {status === "saving" ? (
          <>
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> Saving…
          </>
        ) : status === "error" ? (
          <>
            <CloudOff className="h-3.5 w-3.5 text-shapla" aria-hidden /> Not saved, will retry
          </>
        ) : (
          <>
            <Cloud className="h-3.5 w-3.5 text-paddy" aria-hidden /> Saved to your account
          </>
        )}
      </p>
      <button
        type="button"
        onClick={leave}
        disabled={leaving}
        className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-[12.5px] font-medium text-ink-soft hover:bg-field disabled:opacity-60"
      >
        <LogOut className="h-3.5 w-3.5" aria-hidden /> {leaving ? "Signing out…" : "Sign out"}
      </button>
    </div>
  );
}
