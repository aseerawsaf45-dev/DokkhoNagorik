"use client";

import { useSyncExternalStore } from "react";
import { Cloud, CloudOff, Loader2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { saveStatus, subscribeSaveStatus } from "@/lib/cloud";

/** Under the account menu in the dashboard: whether the person's work is saved. */
export function AccountStatus() {
  const { currentUser } = useApp();
  const status = useSyncExternalStore(subscribeSaveStatus, saveStatus, () => "idle" as const);

  if (!currentUser) return null;
  if (!currentUser.cloud) {
    return <p className="px-2 pb-1 text-[12px] text-ink-muted">Sample account, saved in this browser</p>;
  }

  return (
    <p className="flex items-center gap-1.5 px-2 pb-1 text-[12px] text-ink-muted" aria-live="polite">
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
  );
}
