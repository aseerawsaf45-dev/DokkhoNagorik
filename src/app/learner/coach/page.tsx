"use client";

import { useSyncExternalStore } from "react";
import { CoachChat } from "@/components/learner/CoachChat";
import { useApp } from "@/context/AppContext";

const subscribeNoop = () => () => {};

export default function CoachPage() {
  const { currentUser } = useApp();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  if (!isClient || !currentUser) return <div className="h-96 max-w-5xl rounded-[20px] bg-ink/5" aria-busy="true" aria-label="Loading" />;
  return <CoachChat key={currentUser.id} userId={currentUser.id} />;
}
