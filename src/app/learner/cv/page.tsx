"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";

/** "My CV" in the sidebar: opens the signed-in learner's CV page. */
export default function MyCvRedirect() {
  const router = useRouter();
  const { currentUser } = useApp();
  useEffect(() => {
    if (currentUser) router.replace(`/u/${currentUser.email.split("@")[0].toLowerCase()}/cv`);
  }, [currentUser, router]);
  return <div className="h-96 max-w-3xl rounded-[20px] bg-ink/5" aria-busy="true" aria-label="Opening your CV" />;
}
