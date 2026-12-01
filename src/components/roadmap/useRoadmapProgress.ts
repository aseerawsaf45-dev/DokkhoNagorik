"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import type { TopicStatus } from "@/lib/roadmaps";

const EVENT = "dn-roadmap-progress";
const memory = new Map<string, string>();

function read(key: string): string {
  try {
    return window.localStorage.getItem(key) ?? memory.get(key) ?? "{}";
  } catch {
    return memory.get(key) ?? "{}";
  }
}

function write(key: string, value: string) {
  memory.set(key, value);
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage unavailable: keep in memory for this visit */
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}

/** Per-topic status saved in the viewer's browser. Server render always starts empty. */
export function useRoadmapProgress(storageKey: string) {
  const key = `dn-roadmap:${storageKey}`;
  const raw = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => "{}"
  );

  const statuses = useMemo<Record<string, TopicStatus>>(() => {
    try {
      return JSON.parse(raw);
    } catch {
      return {};
    }
  }, [raw]);

  const setStatus = useCallback(
    (topicId: string, status: TopicStatus) => {
      const next = { ...statuses };
      if (status === "todo") delete next[topicId];
      else next[topicId] = status;
      write(key, JSON.stringify(next));
    },
    [key, statuses]
  );

  const reset = useCallback(() => write(key, "{}"), [key]);

  return { statuses, setStatus, reset };
}
