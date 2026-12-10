"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { mockStore, STORE_EVENT } from "@/lib/mockStore";
import { ENGAGEMENT_EVENT } from "@/lib/engagement";
import { SHOWCASE_EVENT } from "@/lib/showcase";
import { cloud, cloudEnabled, finishSignIn, forgetLocally, pushNow } from "@/lib/cloud";

const EVENTS = [STORE_EVENT, ENGAGEMENT_EVENT, SHOWCASE_EVENT, "dn-roadmap-progress"];

/**
 * Keeps a signed-in real account saved: any change is written to the database a moment later, and
 * once more when the page is hidden. Also finishes sign-in after an email link, and signs this
 * device out locally when the account's session has ended.
 */
export function CloudSync() {
  const router = useRouter();
  const { setCurrentUser } = useApp();

  useEffect(() => {
    const db = cloud();
    if (!cloudEnabled || !db) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;

    const schedule = () => {
      if (!mockStore.getCurrentUser()?.cloud) return;
      clearTimeout(timer);
      timer = setTimeout(() => void pushNow(), 1500);
    };
    const flush = () => {
      if (document.visibilityState === "hidden" && timer) {
        clearTimeout(timer);
        timer = undefined;
        void pushNow();
      }
    };

    // Match this device to the account's session.
    void db.auth.getSession().then(async ({ data }) => {
      if (cancelled) return;
      const local = mockStore.getCurrentUser();
      const session = data.session;
      if (session && local?.id !== session.user.id) {
        try {
          const user = await finishSignIn(session.user);
          if (cancelled) return;
          setCurrentUser(user);
          if (window.location.pathname === "/login" || window.location.pathname === "/register") {
            const onboard = user.role === "learner" ? !user.hasLearnerProfile : user.role === "earner" ? !user.hasEarnerProfile : false;
            router.push(onboard ? `/onboarding/${user.role}` : `/${user.role}`);
          }
        } catch (e) {
          console.error("Couldn't load your account", e);
        }
      } else if (!session && local?.cloud) {
        // Signed out elsewhere or the session expired: don't leave their data on this device.
        forgetLocally(local.id);
        if (!cancelled) {
          setCurrentUser(mockStore.getCurrentUser()!);
          router.push("/login?expired=1");
        }
      }
    });

    for (const e of EVENTS) window.addEventListener(e, schedule);
    document.addEventListener("visibilitychange", flush);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      for (const e of EVENTS) window.removeEventListener(e, schedule);
      document.removeEventListener("visibilitychange", flush);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
