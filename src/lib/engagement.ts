"use client";

// Engagement layer: assessments (weekly quiz + two monthly exams, scored out of 10), certificates,
// activity streaks and badges, ranking, featured work with comments, social links, ID verification,
// profile completion and the personalised plan. Demo data lives in localStorage like mockStore.

import { useSyncExternalStore } from "react";
import { fieldOf } from "./field";
import { CAREERS as CAREER_LIST, payLine } from "./careers";
import { questionBank, type BankQuestion, type TrackKey } from "./questionBank";
import { getPublicRoadmap, publicRoadmaps } from "./roadmaps";
import { mockStore } from "./mockStore";
import type { LearnerProfile } from "@/types";

export type { TrackKey } from "./questionBank";

// ---------------------------------------------------------------------------
// Storage + reactivity
// ---------------------------------------------------------------------------

const KEY = "dokkhonagorik_engagement_v1";
const EVENT = "dn-engagement";

type Attempt = {
  id: string;
  userId: string;
  assessmentId: string;
  kind: AssessmentKind;
  track: TrackKey;
  answers: number[];
  correct: number;
  total: number;
  rating: number; // out of 10, one decimal
  completedAt: string;
};

export type Certificate = {
  id: string;
  userId: string;
  track: TrackKey;
  month: string; // YYYY-MM
  rating: number; // average of that month's two exams, out of 10
  issuedAt: string;
};

export type SocialKey = "linkedin" | "github" | "facebook" | "youtube" | "behance" | "website";
export type Verification = {
  method: "student-id" | "nid";
  status: "pending" | "verified" | "rejected";
  fileName: string;
  submittedAt: string;
  reviewedAt?: string;
};

export type FeaturedComment = { id: string; author: string; text: string; at: string };
export type Featured = {
  id: string;
  name: string;
  city: string;
  track: TrackKey;
  title: string;
  imageUrl: string;
  summary: string;
  mentor: { name: string; role: string; comment: string };
  week: string; // e.g. "2026-W49"
  comments: FeaturedComment[];
};

type State = {
  attempts: Attempt[];
  certificates: Certificate[];
  activity: Record<string, string[]>; // userId -> ISO dates (YYYY-MM-DD) with any learning activity
  social: Record<string, Partial<Record<SocialKey, string>>>;
  verification: Record<string, Verification>;
  featuredComments: Record<string, FeaturedComment[]>;
  /** CV details the person types in: education, experience, languages, contact. Missing in older saves. */
  details?: Record<string, ProfileDetails>;
};

export type EducationEntry = {
  id: string;
  institution: string;
  degree: string;
  field: string;
  start: string; // YYYY
  end: string; // YYYY, or "" while studying
  result: string;
};
export type ExperienceKind = "Job" | "Part-time" | "Freelance" | "Internship" | "Volunteer";
export type ExperienceEntry = {
  id: string;
  title: string;
  organisation: string;
  kind: ExperienceKind;
  start: string; // YYYY-MM
  end: string; // YYYY-MM, or "" if current
  details: string; // one achievement per line
};
export type LanguageLevel = "Native" | "Fluent" | "Professional" | "Basic";
export type ProfileDetails = {
  headline: string;
  about: string;
  phone: string;
  /** Show the phone number on the public CV. Off unless the person turns it on. */
  showPhone: boolean;
  city: string;
  education: EducationEntry[];
  experience: ExperienceEntry[];
  languages: { name: string; level: LanguageLevel }[];
};

export const EMPTY_DETAILS: ProfileDetails = {
  headline: "",
  about: "",
  phone: "",
  showPhone: false,
  city: "",
  education: [],
  experience: [],
  languages: [],
};

const memory: { state: State | null } = { state: null };

function today(d = new Date()) {
  return d.toISOString().slice(0, 10);
}
function daysAgo(n: number, from = new Date()) {
  const d = new Date(from);
  d.setDate(d.getDate() - n);
  return today(d);
}

function seedState(): State {
  // The demo learner has a believable recent history: a 9-day streak with a gap before it.
  const demo = "user-learner-1";
  const days = [0, 1, 2, 3, 4, 5, 6, 7, 8, 11, 12, 13, 16, 17, 20, 24, 25].map((n) => daysAgo(n));
  return {
    attempts: [],
    certificates: [],
    activity: { [demo]: days },
    social: {},
    verification: {},
    featuredComments: {},
  };
}

function read(): State {
  if (memory.state) return memory.state;
  if (typeof window === "undefined") return seedState();
  try {
    const raw = window.localStorage.getItem(KEY);
    memory.state = raw ? (JSON.parse(raw) as State) : seedState();
  } catch {
    memory.state = seedState();
  }
  return memory.state!;
}

let version = 0;
function write(next: State) {
  memory.state = next;
  version++;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage blocked: keep in memory for this visit */
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** Re-render a client component whenever engagement data changes. Returns 0 on the server. */
export function useEngagementVersion() {
  return useSyncExternalStore(subscribe, () => version, () => 0);
}

// ---------------------------------------------------------------------------
// Tracks
// ---------------------------------------------------------------------------

export const TRACK_LABEL: Record<TrackKey, string> = {
  frontend: "Frontend",
  "ui-ux": "UI/UX and product design",
  backend: "Backend",
  "data-ai": "Data and AI",
};

/** Map a learner's free-text domain (from onboarding) to a roadmap track. */
export function trackFor(domain: string | undefined): TrackKey {
  const d = (domain || "").toLowerCase();
  if (/ui|ux|design|figma/.test(d)) return "ui-ux";
  if (/back|api|server|node|database/.test(d)) return "backend";
  if (/data|ai|machine|analytics|ml/.test(d)) return "data-ai";
  return "frontend";
}

// ---------------------------------------------------------------------------
// Assessments: one weekly quiz (10 questions) and two monthly exams (20 questions)
// ---------------------------------------------------------------------------

export type AssessmentKind = "weekly-quiz" | "monthly-exam";
export type AssessmentWindow = {
  id: string;
  kind: AssessmentKind;
  track: TrackKey;
  title: string;
  opensAt: string; // ISO
  closesAt: string; // ISO
  questionCount: number;
  minutes: number;
  status: "open" | "upcoming" | "closed";
};

function isoWeek(d: Date) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((t.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${t.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}

function statusOf(open: Date, close: Date, now: Date): AssessmentWindow["status"] {
  if (now < open) return "upcoming";
  if (now > close) return "closed";
  return "open";
}

/** The current week's quiz and this month's two exams (1st–3rd and 15th–17th), for a track. */
export function getSchedule(track: TrackKey, now = new Date()): AssessmentWindow[] {
  // Weekly quiz: Monday 00:00 to Sunday 23:59
  const monday = new Date(now);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const sunday = new Date(monday);
  sunday.setDate(sunday.getDate() + 6);
  sunday.setHours(23, 59, 59, 999);
  const wk = isoWeek(now);

  const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const examWindow = (startDay: number) => {
    const o = new Date(now.getFullYear(), now.getMonth(), startDay, 0, 0, 0, 0);
    const c = new Date(now.getFullYear(), now.getMonth(), startDay + 2, 23, 59, 59, 999);
    return [o, c] as const;
  };
  const [a1, a2] = examWindow(1);
  const [b1, b2] = examWindow(15);

  return [
    {
      id: `quiz-${wk}-${track}`,
      kind: "weekly-quiz",
      track,
      title: `Weekly quiz, ${wk.replace("-W", " week ")}`,
      opensAt: monday.toISOString(),
      closesAt: sunday.toISOString(),
      questionCount: 10,
      minutes: 10,
      status: statusOf(monday, sunday, now),
    },
    {
      id: `exam-${month}-a-${track}`,
      kind: "monthly-exam",
      track,
      title: `Monthly exam 1, ${new Date(a1).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}`,
      opensAt: a1.toISOString(),
      closesAt: a2.toISOString(),
      questionCount: 20,
      minutes: 30,
      status: statusOf(a1, a2, now),
    },
    {
      id: `exam-${month}-b-${track}`,
      kind: "monthly-exam",
      track,
      title: `Monthly exam 2, ${new Date(b1).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}`,
      opensAt: b1.toISOString(),
      closesAt: b2.toISOString(),
      questionCount: 20,
      minutes: 30,
      status: statusOf(b1, b2, now),
    },
  ];
}

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Deterministic question set for an assessment (same questions for everyone taking it). */
export function getQuestions(a: Pick<AssessmentWindow, "id" | "track" | "questionCount">): BankQuestion[] {
  const pool = questionBank.filter((q) => q.track === a.track);
  const sorted = [...pool].sort((x, y) => hash(a.id + x.id) - hash(a.id + y.id));
  return sorted.slice(0, Math.min(a.questionCount, sorted.length));
}

export function getAttempts(userId: string) {
  return read().attempts.filter((t) => t.userId === userId).sort((x, y) => y.completedAt.localeCompare(x.completedAt));
}

export function getAttempt(userId: string, assessmentId: string) {
  return read().attempts.find((t) => t.userId === userId && t.assessmentId === assessmentId) ?? null;
}

/** Score an assessment out of 10, record it, log activity, and issue a certificate when both monthly exams average 7 or more. */
export function submitAttempt(userId: string, a: AssessmentWindow, answers: number[]) {
  const qs = getQuestions(a);
  const correct = qs.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0);
  const rating = Math.round((correct / Math.max(1, qs.length)) * 100) / 10;
  const s = read();
  const attempt: Attempt = {
    id: `att-${Date.now()}`,
    userId,
    assessmentId: a.id,
    kind: a.kind,
    track: a.track,
    answers,
    correct,
    total: qs.length,
    rating,
    completedAt: new Date().toISOString(),
  };
  const attempts = [...s.attempts.filter((t) => !(t.userId === userId && t.assessmentId === a.id)), attempt];
  const activity = { ...s.activity, [userId]: Array.from(new Set([...(s.activity[userId] ?? []), today()])) };

  let certificates = s.certificates;
  if (a.kind === "monthly-exam") {
    const month = a.id.slice("exam-".length, "exam-".length + 7);
    const exams = attempts.filter(
      (t) => t.userId === userId && t.kind === "monthly-exam" && t.track === a.track && t.assessmentId.startsWith(`exam-${month}-`)
    );
    if (exams.length >= 2) {
      const avg = Math.round((exams.reduce((n, t) => n + t.rating, 0) / exams.length) * 10) / 10;
      const has = certificates.some((c) => c.userId === userId && c.track === a.track && c.month === month);
      if (avg >= 7 && !has) {
        certificates = [
          ...certificates,
          { id: `cert-${userId}-${a.track}-${month}`, userId, track: a.track, month, rating: avg, issuedAt: new Date().toISOString() },
        ];
      }
    }
  }
  write({ ...s, attempts, activity, certificates });
  return attempt;
}

export function getCertificates(userId: string): Certificate[] {
  const demo = (DEMO_STANDING[userId]?.certs ?? []).map((c) => ({ ...c, userId }));
  return [...demo, ...read().certificates.filter((c) => c.userId === userId)];
}

// ---------------------------------------------------------------------------
// Demo standing: sample points, badges and certificates for the demo talents shown on the
// front page, so their public profiles match. Prototype data, not real results.
// ---------------------------------------------------------------------------

const DEMO_STANDING: Record<string, { points: number; badges: string[]; certs: Omit<Certificate, "userId">[] }> = {
  "user-earner-2": {
    points: 1550,
    badges: ["first-step", "rapid-learner", "streak-7", "streak-30", "certified", "beast"],
    certs: [{ id: "cert-demo-maliha-frontend", track: "frontend", month: "2026-10", rating: 8.6, issuedAt: "2026-11-02T10:00:00.000Z" }],
  },
  "user-earner-1": {
    points: 1120,
    badges: ["first-step", "rapid-learner", "streak-7", "streak-30", "certified"],
    certs: [{ id: "cert-demo-sabbir-ui-ux", track: "ui-ux", month: "2026-09", rating: 8.1, issuedAt: "2026-10-03T10:00:00.000Z" }],
  },
  "user-earner-3": {
    points: 760,
    badges: ["first-step", "streak-7", "certified"],
    certs: [{ id: "cert-demo-arif-backend", track: "backend", month: "2026-10", rating: 7.4, issuedAt: "2026-11-04T10:00:00.000Z" }],
  },
  "user-learner-1": { points: 150, badges: ["first-step"], certs: [] },
};

// ---------------------------------------------------------------------------
// Activity, streaks and badges
// ---------------------------------------------------------------------------

/** Record that the user did something today (finished a topic, took a quiz, submitted practice). */
export function logActivity(userId: string) {
  const s = read();
  const days = s.activity[userId] ?? [];
  if (days.includes(today())) return;
  write({ ...s, activity: { ...s.activity, [userId]: [...days, today()] } });
}

export function getActivityDays(userId: string): string[] {
  return [...(read().activity[userId] ?? [])].sort();
}

export function getStreak(userId: string) {
  return streakFrom(read().activity[userId] ?? []);
}

/** Streak figures from a list of yyyy-mm-dd days on which someone learned. */
export function streakFrom(days: string[]) {
  const set = new Set(days);
  let current = 0;
  // A streak survives until the end of today even if today has no activity yet.
  const start = set.has(today()) ? 0 : 1;
  while (set.has(daysAgo(start + current))) current++;
  let longest = 0;
  let run = 0;
  const sorted = [...set].sort();
  for (let i = 0; i < sorted.length; i++) {
    const prev = i > 0 ? new Date(sorted[i - 1]) : null;
    const cur = new Date(sorted[i]);
    run = prev && (cur.getTime() - prev.getTime()) / 86400000 === 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
  }
  return { current, longest, activeToday: set.has(today()), totalDays: set.size };
}

export type Badge = { id: string; label: string; description: string; earned: boolean };

export function getBadges(userId: string): Badge[] {
  const { longest } = getStreak(userId);
  const attempts = getAttempts(userId);
  const quizzes = attempts.filter((a) => a.kind === "weekly-quiz");
  const certs = getCertificates(userId);
  const completion = getProfileCompletion(userId);
  const topics = topicsDone(userId);
  const level = getLevel(userId).level;
  const demo = new Set(DEMO_STANDING[userId]?.badges ?? []);
  const list: Badge[] = [
    { id: "first-step", label: "First step", description: "Finished a first roadmap topic", earned: topics >= 1 },
    { id: "rapid-learner", label: "Rapid learner", description: "Finished 10 roadmap topics", earned: topics >= 10 },
    { id: "streak-7", label: "7-day streak", description: "Learned something 7 days in a row", earned: longest >= 7 },
    { id: "streak-30", label: "30-day streak", description: "Learned something 30 days in a row", earned: longest >= 30 },
    { id: "quiz-4", label: "Quiz regular", description: "Took 4 weekly quizzes", earned: quizzes.length >= 4 },
    { id: "perfect", label: "Perfect score", description: "Scored 10 out of 10 on any quiz or exam", earned: attempts.some((a) => a.rating === 10) },
    { id: "certified", label: "Certified", description: "Averaged 7 or more across a month's two exams", earned: certs.length > 0 },
    { id: "complete", label: "Complete profile", description: "Reached 100% profile completion, including ID verification", earned: completion.percent === 100 },
    { id: "beast", label: "Beast", description: "Reached level 7", earned: level >= 7 },
  ];
  return list.map((b) => (demo.has(b.id) ? { ...b, earned: true } : b));
}

// ---------------------------------------------------------------------------
// Levels: points turn into a level from 1 to 10
// ---------------------------------------------------------------------------

export const LEVELS = [
  { min: 0, name: "Newcomer", bn: "নবীন" },
  { min: 100, name: "Explorer", bn: "অনুসন্ধানী" },
  { min: 250, name: "Learner", bn: "শিক্ষার্থী" },
  { min: 450, name: "Builder", bn: "নির্মাতা" },
  { min: 700, name: "Skilled", bn: "দক্ষ" },
  { min: 1000, name: "Pro", bn: "পেশাদার" },
  { min: 1400, name: "Beast", bn: "অদম্য" },
  { min: 1900, name: "Expert", bn: "বিশেষজ্ঞ" },
  { min: 2500, name: "Master", bn: "ওস্তাদ" },
  { min: 3200, name: "Legend", bn: "কিংবদন্তি" },
];

export type LevelInfo = { level: number; name: string; bn: string; points: number; nextAt: number | null; progress: number };

export function levelFor(points: number): LevelInfo {
  let i = 0;
  while (i + 1 < LEVELS.length && points >= LEVELS[i + 1].min) i++;
  const next = LEVELS[i + 1];
  const progress = next ? (points - LEVELS[i].min) / (next.min - LEVELS[i].min) : 1;
  return { level: i + 1, name: LEVELS[i].name, bn: LEVELS[i].bn, points, nextAt: next?.min ?? null, progress };
}

export function getLevel(userId: string): LevelInfo {
  return levelFor(getPoints(userId));
}

/**
 * Roadmap topics finished: the learner roadmap plus topics ticked on the timeline / public roadmap
 * (that progress is saved per browser, so it only counts for the signed-in user).
 */
export function topicsDone(userId: string): number {
  const roadmap = mockStore.getRoadmap(userId);
  let n = roadmap ? roadmap.phases.reduce((c, p) => c + p.tasks.filter((t) => t.completed).length, 0) : 0;
  if (typeof window !== "undefined" && mockStore.getCurrentUser()?.id === userId) {
    const slug = fieldOf(mockStore.getLearnerProfile(userId)).slug;
    try {
      const saved = JSON.parse(window.localStorage.getItem(`dn-roadmap:${slug}`) ?? "{}") as Record<string, string>;
      n += Object.values(saved).filter((v) => v === "done").length;
    } catch {
      /* unreadable progress: ignore */
    }
  } else {
    // Someone else's real account: topics they finished, counted on their own device.
    n += mockStore.getUsers().find((u) => u.id === userId)?.remoteTopicsDone ?? 0;
  }
  return n;
}

// ---------------------------------------------------------------------------
// Ranking
// ---------------------------------------------------------------------------

export type RankRow = {
  id: string;
  name: string;
  city: string;
  track: TrackKey | null;
  field: string;
  points: number;
  streak: number;
  isYou?: boolean;
  /** Set for people with a real account, so their name links to their public profile. */
  handle?: string;
};

/** A learner with a real account, as the database ranking returns them. */
export type RealLearner = { id: string; name: string; handle: string; points: number; field: string | null; city: string; activity: string[] };

/** "Nusrat Jahan" becomes "Nusrat J." so the ranking never shows a full name. */
const shortName = (name: string) => {
  const [first = "", second = ""] = name.trim().split(/\s+/);
  return second ? `${first} ${second[0]}.` : first;
};

// Fictional demo peers so the ranking isn't empty in the demo.
const PEERS: Omit<RankRow, "isYou" | "field">[] = [
  { id: "p1", name: "Nusrat J.", city: "Sylhet", track: "ui-ux", points: 1840, streak: 21 },
  { id: "p2", name: "Arif H.", city: "Chattogram", track: "frontend", points: 1695, streak: 14 },
  { id: "p3", name: "Mahiya R.", city: "Dhaka", track: "data-ai", points: 1610, streak: 30 },
  { id: "p4", name: "Shakil A.", city: "Rajshahi", track: "backend", points: 1420, streak: 9 },
  { id: "p5", name: "Tasnim K.", city: "Khulna", track: "ui-ux", points: 1385, streak: 12 },
  { id: "p6", name: "Rafi M.", city: "Barishal", track: "frontend", points: 1210, streak: 6 },
  { id: "p7", name: "Sadia I.", city: "Cumilla", track: "data-ai", points: 1150, streak: 17 },
  { id: "p8", name: "Imran S.", city: "Rangpur", track: "backend", points: 980, streak: 4 },
  { id: "p9", name: "Lamia F.", city: "Mymensingh", track: "ui-ux", points: 905, streak: 8 },
  { id: "p10", name: "Zubair T.", city: "Gazipur", track: "frontend", points: 760, streak: 3 },
];

/** Points: rating x 10 per quiz, rating x 20 per exam, 5 per active day, 3 per finished roadmap topic (+ demo standing). */
export function getPoints(userId: string) {
  const attempts = getAttempts(userId);
  const fromAttempts = attempts.reduce((n, a) => n + Math.round(a.rating * (a.kind === "monthly-exam" ? 20 : 10)), 0);
  const days = (read().activity[userId] ?? []).length * 5;
  const topics = topicsDone(userId) * 3;
  return fromAttempts + days + topics + (DEMO_STANDING[userId]?.points ?? 0);
}

export function getLeaderboard(user: { id: string; name: string }, track?: TrackKey, real: RealLearner[] = []): RankRow[] {
  const profile = mockStore.getLearnerProfile(user.id);
  const field = fieldOf(profile);
  const you: RankRow = {
    id: user.id,
    name: shortName(user.name),
    city: getDetails(user.id).city,
    track: field.track,
    field: field.track ? TRACK_LABEL[field.track] : field.title,
    points: getPoints(user.id),
    streak: getStreak(user.id).current,
    isYou: true,
  };
  const others: RankRow[] = real
    .filter((r) => r.id !== user.id)
    .map((r) => {
      const t = r.field && r.field in TRACK_LABEL ? (r.field as TrackKey) : null;
      return {
        id: r.id,
        name: shortName(r.name),
        handle: r.handle,
        city: r.city,
        track: t,
        field: t ? TRACK_LABEL[t] : (r.field && getPublicRoadmap(r.field)?.title) || "",
        points: r.points,
        streak: streakFrom(r.activity).current,
      };
    });
  return [...PEERS.map((p) => ({ ...p, field: p.track ? TRACK_LABEL[p.track] : "" })), ...others, you]
    .filter((r) => !track || r.track === track)
    .sort((a, b) => b.points - a.points);
}

// ---------------------------------------------------------------------------
// Featured work with a mentor's comment, plus community comments
// ---------------------------------------------------------------------------

const FEATURED: Omit<Featured, "comments">[] = [
  {
    id: "feat-1",
    name: "Nusrat J.",
    city: "Sylhet",
    track: "ui-ux",
    title: "Courier dispatch dashboard",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80",
    summary: "Redesigned a dispatcher's day around three tasks instead of twelve tabs, tested with four dispatchers.",
    mentor: {
      name: "Farzana Akter",
      role: "Senior product designer, reviewer",
      comment:
        "The research is what makes this. You watched dispatchers work before drawing anything, and the final screen shows it. Next time, show one rejected idea and why you dropped it.",
    },
    week: "2026-W49",
  },
  {
    id: "feat-2",
    name: "Arif H.",
    city: "Chattogram",
    track: "frontend",
    title: "Low-bandwidth video player with quizzes",
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&auto=format&fit=crop&q=80",
    summary: "A Next.js player that loads in under 2 seconds on 3G and pauses for quiz questions.",
    mentor: {
      name: "Rezaul Karim",
      role: "Frontend lead, reviewer",
      comment:
        "Measuring on a throttled 3G profile instead of office Wi-Fi was the right call. The quiz state handling is clean; add keyboard support for the answer buttons.",
    },
    week: "2026-W48",
  },
  {
    id: "feat-3",
    name: "Mahiya R.",
    city: "Dhaka",
    track: "data-ai",
    title: "Bangla symptom triage classifier",
    imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&auto=format&fit=crop&q=80",
    summary: "A FastAPI service that routes Bangla and Banglish symptom messages to the right queue.",
    mentor: {
      name: "Tahmid Hasan",
      role: "ML engineer, reviewer",
      comment:
        "Choosing recall over accuracy for urgent cases shows you understood the cost of mistakes. The Banglish handling needs a larger test set before anyone relies on it.",
    },
    week: "2026-W47",
  },
];

export function getFeatured(): Featured[] {
  const c = read().featuredComments;
  return FEATURED.map((f) => ({ ...f, comments: c[f.id] ?? [] }));
}

export function addFeaturedComment(featuredId: string, author: string, text: string) {
  const clean = text.trim().slice(0, 600);
  if (!clean) return;
  const s = read();
  const list = s.featuredComments[featuredId] ?? [];
  write({
    ...s,
    featuredComments: {
      ...s.featuredComments,
      [featuredId]: [...list, { id: `c-${Date.now()}`, author, text: clean, at: new Date().toISOString() }],
    },
  });
}

// ---------------------------------------------------------------------------
// Profile: social links, ID verification, completion
// ---------------------------------------------------------------------------

export const SOCIAL_LABEL: Record<SocialKey, string> = {
  linkedin: "LinkedIn",
  github: "GitHub",
  facebook: "Facebook",
  youtube: "YouTube",
  behance: "Behance",
  website: "Website",
};

export function getSocial(userId: string) {
  return read().social[userId] ?? {};
}

export function saveSocial(userId: string, links: Partial<Record<SocialKey, string>>) {
  const cleaned: Partial<Record<SocialKey, string>> = {};
  for (const [k, v] of Object.entries(links) as [SocialKey, string | undefined][]) {
    const t = (v ?? "").trim();
    if (t) cleaned[k] = /^https?:\/\//i.test(t) ? t : `https://${t}`;
  }
  const s = read();
  write({ ...s, social: { ...s.social, [userId]: cleaned } });
}

export function getDetails(userId: string): ProfileDetails {
  return { ...EMPTY_DETAILS, ...(read().details?.[userId] ?? {}) };
}

export function saveDetails(userId: string, d: ProfileDetails) {
  const t = (x: string) => x.trim();
  const cleaned: ProfileDetails = {
    headline: t(d.headline),
    about: t(d.about),
    phone: t(d.phone),
    showPhone: d.showPhone && Boolean(t(d.phone)),
    city: t(d.city),
    education: d.education
      .map((e) => ({ ...e, institution: t(e.institution), degree: t(e.degree), field: t(e.field), result: t(e.result) }))
      .filter((e) => e.institution || e.degree),
    experience: d.experience
      .map((e) => ({ ...e, title: t(e.title), organisation: t(e.organisation), details: e.details.trim() }))
      .filter((e) => e.title || e.organisation),
    languages: d.languages.map((l) => ({ ...l, name: t(l.name) })).filter((l) => l.name),
  };
  const s = read();
  write({ ...s, details: { ...(s.details ?? {}), [userId]: cleaned } });
}

export function getVerification(userId: string): Verification | null {
  return read().verification[userId] ?? null;
}

/**
 * Demo flow: only the file name is stored, never the image. A real deployment must upload the
 * document to secure storage, have a person review it, and delete it after review.
 */
export function submitVerification(userId: string, method: Verification["method"], fileName: string) {
  const s = read();
  write({
    ...s,
    verification: { ...s.verification, [userId]: { method, status: "pending", fileName, submittedAt: new Date().toISOString() } },
  });
}

/** Demo only: simulates a reviewer approving the document (the admin verification queue would do this). */
export function approveVerification(userId: string) {
  const s = read();
  const v = s.verification[userId];
  if (!v) return;
  write({ ...s, verification: { ...s.verification, [userId]: { ...v, status: "verified", reviewedAt: new Date().toISOString() } } });
}

export type CompletionItem = { id: string; label: string; done: boolean; href: string };

export function getProfileCompletion(userId: string): { percent: number; items: CompletionItem[] } {
  const users = mockStore.getUsers();
  const user = users.find((u) => u.id === userId);
  const learner = mockStore.getLearnerProfile(userId);
  const social = getSocial(userId);
  const portfolio = mockStore.getPortfolioProjects(userId);
  const verification = getVerification(userId);
  const items: CompletionItem[] = [
    { id: "photo", label: "Add a profile photo", done: !!user?.avatar, href: "/learner/settings" },
    { id: "goals", label: "Tell us your interests and goals", done: !!learner && learner.interests.length > 0, href: "/onboarding/learner" },
    { id: "skills", label: "List at least three skills", done: (learner?.skills.length ?? 0) >= 3, href: "/learner/settings" },
    { id: "social", label: "Link two profiles (LinkedIn, GitHub, Behance…)", done: Object.keys(social).length >= 2, href: "/learner/settings" },
    { id: "portfolio", label: "Publish one case study", done: portfolio.some((p) => p.isPublished), href: "/learner/portfolio" },
    { id: "verified", label: "Verify your identity (student ID or NID)", done: verification?.status === "verified", href: "/learner/settings#verification" },
  ];
  const percent = Math.round((items.filter((i) => i.done).length / items.length) * 100);
  return { percent, items };
}

// ---------------------------------------------------------------------------
// Personalised plan: interest + scope + knowledge -> opportunities, roadmap, careers
// ---------------------------------------------------------------------------

export type Plan = {
  track: TrackKey | null;
  fieldTitle: string;
  roadmapSlug: string;
  roadmapTitle: string;
  careers: { title: string; why: string; typicalPay: string }[];
  opportunities: { id: string; title: string; client: string; budget: number }[];
};

export function getPlan(profile: LearnerProfile | null): Plan {
  const field = fieldOf(profile);
  const roadmap = publicRoadmaps.find((r) => r.slug === field.slug)!;
  const careers = CAREER_LIST.filter((c) => c.roadmap === field.slug)
    .slice(0, 3)
    .map((c) => ({ title: c.title, why: c.why, typicalPay: payLine(c.pay) ?? "No reliable public figure yet" }));
  // Open projects whose category or title mentions the field, e.g. "video" for Video editing.
  const words = field.title.toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 3);
  const opportunities = mockStore
    .getMarketplaceProjects()
    .filter((p) => p.status === "open" && words.some((w) => `${p.category} ${p.title}`.toLowerCase().includes(w)))
    .slice(0, 3)
    .map((p) => ({ id: p.id, title: p.title, client: p.businessName, budget: p.budgetBDT }));
  return { track: field.track, fieldTitle: field.title, roadmapSlug: roadmap.slug, roadmapTitle: roadmap.title, careers, opportunities };
}

// ---------------------------------------------------------------------------
// Real accounts: one person's engagement data, for saving to and loading from the database
// ---------------------------------------------------------------------------

export type EngagementSlice = {
  attempts: Attempt[];
  certificates: Certificate[];
  activity: string[];
  social: Partial<Record<SocialKey, string>>;
  verification: Verification | null;
  details?: ProfileDetails | null;
};

export function exportEngagement(userId: string, scope: "private" | "public"): EngagementSlice {
  const s = read();
  const v = s.verification[userId] ?? null;
  return {
    attempts: s.attempts.filter((a) => a.userId === userId),
    certificates: s.certificates.filter((c) => c.userId === userId),
    activity: s.activity[userId] ?? [],
    social: s.social[userId] ?? {},
    // The public copy says only whether the person is verified: never the document.
    verification: v ? (scope === "public" ? { ...v, fileName: "" } : v) : null,
    details: detailsFor(s.details?.[userId], scope),
  };
}

/** The public copy keeps the phone number only if the person chose to show it. */
function detailsFor(d: ProfileDetails | undefined, scope: "private" | "public"): ProfileDetails | null {
  if (!d) return null;
  return scope === "public" && !d.showPhone ? { ...d, phone: "" } : d;
}

export function importEngagement(userId: string, e: EngagementSlice | null) {
  const s = read();
  const verification = { ...s.verification };
  if (e?.verification) verification[userId] = e.verification;
  else delete verification[userId];
  const activity = { ...s.activity };
  const social = { ...s.social };
  const details = { ...(s.details ?? {}) };
  if (e?.details) details[userId] = { ...EMPTY_DETAILS, ...e.details };
  else delete details[userId];
  if (e) {
    activity[userId] = e.activity;
    social[userId] = e.social;
  } else {
    delete activity[userId];
    delete social[userId];
  }
  write({
    ...s,
    attempts: [...s.attempts.filter((a) => a.userId !== userId), ...(e?.attempts ?? [])],
    certificates: [...s.certificates.filter((c) => c.userId !== userId), ...(e?.certificates ?? [])],
    activity,
    social,
    verification,
    details,
  });
}

export const ENGAGEMENT_EVENT = EVENT;
