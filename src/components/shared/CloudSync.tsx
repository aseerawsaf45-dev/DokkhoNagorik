"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { safeNext } from "@/lib/account";
import { landingFor, readGuest } from "@/lib/guestTalk";
import { useApp } from "@/context/AppContext";
import { mockStore, STORE_EVENT } from "@/lib/mockStore";
import { ENGAGEMENT_EVENT } from "@/lib/engagement";
import { COACH_EVENT } from "@/lib/coach";
import { SHOWCASE_EVENT } from "@/lib/showcase";
import { cloud, cloudEnabled, finishSignIn, forgetLocally, pushNow } from "@/lib/cloud";

const EVENTS = [STORE_EVENT, ENGAGEMENT_EVENT, SHOWCASE_EVENT, "dn-roadmap-progress", COACH_EVENT];

/**
 * Keeps a signed-in real account saved: any change is written to the database a moment later, and
 * once more when the page is hidden. Also finishes sign-in after an email link, and signs this
 * device out locally when the account's session has ended.
 */
export function CloudSync() {
  const router = useRouter();
  const { setCurrentUser } = useApp();

  useEffect(() => {
    readGuest(); // deletes a visitor's chat that hasn't been used for a day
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
            router.push(safeNext(new URLSearchParams(window.location.search).get("next")) ?? landingFor(user));
          }
        } catch (e) {
          console.error("Couldn't load your account", e);
          if (!cancelled && window.location.pathname === "/login") router.replace("/login?failed=1");
        }
      } else if (session && local && new URLSearchParams(window.location.search).has("google")) {
        // Came back from Google to an account that is already open here.
        router.push(safeNext(new URLSearchParams(window.location.search).get("next")) ?? landingFor(local));
      } else if (!session && local?.cloud) {
        // Signed out elsewhere or the session expired: don't leave their data on this device.
        forgetLocally(local.id);
        if (!cancelled) {
          setCurrentUser(null);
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
