// A visitor's chat with the AI before they have an account. It stays in this browser only.
// When they ask for their plan we mark it as wanted, and the account they then sign in to takes it over.
// After a day without use it is deleted, so it isn't left behind on a shared computer.

import { homeFor } from "@/lib/account";
import { EMPTY_COACH, readCoach, writeCoach, type CoachState } from "@/lib/coach";
import type { User } from "@/types";

export const GUEST = "guest";
const META = "dn-guest-talk";
const FIRST = "dn-talk-first";
const DAY = 24 * 60 * 60 * 1000;

type Meta = { at: number; wanted: boolean };
function meta(): Meta | null {
  try {
    return JSON.parse(localStorage.getItem(META) ?? "null") as Meta | null;
  } catch {
    return null;
  }
}
const setMeta = (wanted: boolean) => {
  try {
    localStorage.setItem(META, JSON.stringify({ at: Date.now(), wanted }));
  } catch {}
};

export function readGuest(): CoachState {
  const m = meta();
  if (!m || Date.now() - m.at > DAY) {
    clearGuest();
    return EMPTY_COACH;
  }
  return readCoach(GUEST);
}
export function writeGuest(s: CoachState) {
  writeCoach(GUEST, s);
  setMeta(false);
}
export function clearGuest() {
  localStorage.removeItem(META);
  localStorage.removeItem(`dn-coach-${GUEST}`);
}
/** The visitor asked for their plan and is going to sign in. */
export const wantPlan = () => setMeta(true);
/** The chat waiting for the account that just signed in, if they asked for a plan from it. */
export function waitingTalk(): CoachState | null {
  if (typeof window === "undefined" || !meta()?.wanted) return null;
  const s = readGuest();
  return s.messages.length ? s : null;
}
/** Where to go after signing in: back to a waiting plan, else home. */
export const landingFor = (user: User) => (waitingTalk() ? "/talk" : homeFor(user));

/** What someone typed on the homepage, sent as soon as the chat opens. */
export function leaveFirstMessage(text: string) {
  try {
    sessionStorage.setItem(FIRST, text);
  } catch {}
}
export function takeFirstMessage(): string {
  try {
    const t = sessionStorage.getItem(FIRST) ?? "";
    sessionStorage.removeItem(FIRST);
    return t;
  } catch {
    return "";
  }
}
