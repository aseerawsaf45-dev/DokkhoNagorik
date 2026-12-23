"use client";

import { useSyncExternalStore } from "react";
import { CoachChat } from "@/components/learner/CoachChat";
import { useApp } from "@/context/AppContext";
import { GUEST } from "@/lib/guestTalk";

const subscribeNoop = () => () => {};

/** The coach for everyone: visitors chat as a guest, signed-in people continue their own chat. */
export function TalkRoom() {
  const { currentUser, ready } = useApp();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  if (!isClient || !ready) return <div className="h-[70vh] rounded-[20px] bg-ink/5" aria-busy="true" aria-label="Loading" />;
  const id = currentUser?.id ?? GUEST;
  return <CoachChat key={id} userId={id} />;
}
