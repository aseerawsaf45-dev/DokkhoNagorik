"use client";

import { useEffect, useState } from "react";
import { cloudEnabled, loadPublicProfile } from "@/lib/cloud";
import { findUserByHandle } from "@/lib/cv";

export type RemoteStatus = "loading" | "ready" | "missing";

/**
 * Make sure the profile for this handle is in this browser. Demo and own profiles are already here;
 * a real account's public profile is fetched from the database (and refreshed if seen before).
 */
export function useRemoteProfile(handle: string, isClient: boolean): RemoteStatus {
  const [fetched, setFetched] = useState<Record<string, boolean>>({});
  const local = isClient ? findUserByHandle(handle) : undefined;
  const needsFetch = isClient && cloudEnabled && (!local || local.remote);

  useEffect(() => {
    if (!needsFetch || handle in fetched) return;
    let alive = true;
    void loadPublicProfile(handle)
      .catch(() => false)
      .then((ok) => alive && setFetched((f) => ({ ...f, [handle]: ok })));
    return () => {
      alive = false;
    };
  }, [needsFetch, handle, fetched]);

  if (!isClient) return "loading";
  if (local && (!local.remote || handle in fetched)) return "ready";
  if (local) return "ready"; // seen before: show it while the fresh copy loads
  if (!cloudEnabled) return "missing";
  if (!(handle in fetched)) return "loading";
  return fetched[handle] && findUserByHandle(handle) ? "ready" : "missing";
}
