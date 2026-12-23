// AI career coach: shared types, and where a learner's coach chat and plan are kept.
// The chat is personal. It is saved under one key per person, goes only into the private part of a
// real account (see cloud.ts), never into the public profile, and is removed on sign-out.

import type { PublicRoadmap } from "@/lib/roadmaps/types";
import { customKey } from "@/lib/roadmaps/custom";

export const FACT_KEYS = ["about", "situation", "knowledge", "abilities", "strengths", "weaknesses", "time", "device", "limitations", "goal", "scope"] as const;
export type FactKey = (typeof FACT_KEYS)[number];
export type Facts = Partial<Record<FactKey, string>>;

export const FACT_LABEL: Record<FactKey, string> = {
  about: "Who you are",
  situation: "Your situation now",
  knowledge: "What you know",
  abilities: "What you can do",
  strengths: "Strengths",
  weaknesses: "Weak points",
  time: "Time you have",
  device: "Device and internet",
  limitations: "Limits",
  goal: "Your goal",
  scope: "How you want to work",
};

/** A plan can be made once one topic in each group is known. The rest make it better. */
const REQUIRED: FactKey[][] = [["about", "situation"], ["knowledge", "abilities"], ["time"], ["device"], ["goal"]];
export const canBuild = (f: Facts) => REQUIRED.every((g) => g.some((k) => f[k]));
/** Topics still needed before a plan can be made. */
export const neededFacts = (f: Facts): FactKey[] => REQUIRED.filter((g) => !g.some((k) => f[k])).map((g) => g[0]);

export type ChatMessage = { role: "user" | "assistant"; content: string };

export type CoachPlan = {
  made: string;
  /** Empty when the plan follows `goal` instead of a listed career. */
  careerId: string;
  /** One of our skills, or a roadmap made for this learner (then `custom` holds it). */
  goal?: { slug: string; title: string; bn: string; custom?: PublicRoadmap };
  why: string;
  alternative: { careerId: string; why: string } | null;
  hoursPerWeek: number;
  level: "new" | "basics" | "built";
  scope: "freelance" | "job" | "business";
  clients: "local" | "international" | "both";
  device: "phone" | "computer" | "both";
  totalWeeks: number;
  summary: string;
  strengths: { point: string; use: string }[];
  limits: { point: string; plan: string }[];
  checkpoints: { label: string; target: string; actions: string[]; proof: string }[];
  stages: { id: string; title: string; startWeek: number; endWeek: number; topics: string[]; project: string | null; note: string }[];
  firstWeek: string[];
  exampleDay: { time: string; task: string }[];
  exampleProject: { title: string; brief: string; steps: string[] };
  exampleMessage: { to: string; text: string };
};

export type CoachState = { messages: ChatMessage[]; facts: Facts; options: string[]; plan: CoachPlan | null; applied: boolean };
export const EMPTY_COACH: CoachState = { messages: [], facts: {}, options: [], plan: null, applied: false };

export const COACH_EVENT = "dn-coach";
const coachKey = (userId: string) => `dn-coach-${userId}`;
const planKey = (userId: string) => `dn-ai-plan-${userId}`;

export function readCoach(userId: string): CoachState {
  try {
    const saved = JSON.parse(localStorage.getItem(coachKey(userId)) ?? "null") as Partial<CoachState> | null;
    return saved && Array.isArray(saved.messages) ? { ...EMPTY_COACH, ...saved } : EMPTY_COACH;
  } catch {
    return EMPTY_COACH;
  }
}

export function writeCoach(userId: string, s: CoachState) {
  try {
    localStorage.setItem(coachKey(userId), JSON.stringify(s));
  } catch {} // storage full or blocked: the chat still works until the page closes
  window.dispatchEvent(new Event(COACH_EVENT));
}

// ---- Private account save (cloud.ts) ----
/** Writing, speaking and task results (src/lib/writing.ts, speaking.ts, journey.ts) are saved here too: same private rules. */
const writingKey = (userId: string) => `dn-writing-${userId}`;
const speakingKey = (userId: string) => `dn-speaking-${userId}`;
const messagesKey = (userId: string) => `dn-client-messages-${userId}`;
const journeyKey = (userId: string) => `dn-journey-${userId}`;
export type AiSlice = { coach: string | null; plan: string | null; writing?: string | null; speaking?: string | null; journey?: string | null; custom?: string | null; messages?: string | null };
export const exportAi = (userId: string): AiSlice => ({ coach: localStorage.getItem(coachKey(userId)), plan: localStorage.getItem(planKey(userId)), writing: localStorage.getItem(writingKey(userId)), speaking: localStorage.getItem(speakingKey(userId)), journey: localStorage.getItem(journeyKey(userId)), custom: localStorage.getItem(customKey(userId)), messages: localStorage.getItem(messagesKey(userId)) });
export function importAi(userId: string, s: AiSlice | null | undefined) {
  if (s?.coach) localStorage.setItem(coachKey(userId), s.coach);
  if (s?.plan) localStorage.setItem(planKey(userId), s.plan);
  if (s?.writing) localStorage.setItem(writingKey(userId), s.writing);
  if (s?.speaking) localStorage.setItem(speakingKey(userId), s.speaking);
  if (s?.journey) localStorage.setItem(journeyKey(userId), s.journey);
  if (s?.custom) localStorage.setItem(customKey(userId), s.custom);
  if (s?.messages) localStorage.setItem(messagesKey(userId), s.messages);
}
export function removeAi(userId: string) {
  localStorage.removeItem(coachKey(userId));
  localStorage.removeItem(planKey(userId));
  localStorage.removeItem(writingKey(userId));
  localStorage.removeItem(speakingKey(userId));
  localStorage.removeItem(journeyKey(userId));
  localStorage.removeItem(customKey(userId));
  localStorage.removeItem(messagesKey(userId));
}
