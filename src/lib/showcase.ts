"use client";

// Project showcase (people vote and comment on work) and challenges / campaigns (time-boxed briefs
// you join and enter). Saved in localStorage like the rest of the demo. Seed entries come from the
// demo portfolios plus a few labelled sample entries.

import { useSyncExternalStore } from "react";
import { mockStore } from "./mockStore";
import type { PortfolioProject } from "@/types";

export type ShowcaseCategory = "Design" | "Frontend" | "Backend" | "Data & AI" | "Video & content" | "Marketing";
export const SHOWCASE_CATEGORIES: ShowcaseCategory[] = ["Design", "Frontend", "Backend", "Data & AI", "Video & content", "Marketing"];

export type ShowcaseComment = { id: string; author: string; text: string; at: string };

export type ShowcaseItem = {
  id: string;
  ownerId?: string;
  ownerName: string;
  handle?: string;
  title: string;
  summary: string;
  category: ShowcaseCategory;
  imageUrl?: string;
  url?: string;
  tags: string[];
  createdAt: string;
  /** Votes from before this browser's demo started, so the board isn't empty. */
  baseVotes: number;
  challengeId?: string;
  sample?: boolean;
};

export type Challenge = {
  id: string;
  title: string;
  kind: "Challenge" | "Campaign";
  category: ShowcaseCategory;
  brief: string;
  rules: string[];
  prize: string;
  startsAt: string;
  endsAt: string;
  baseJoined: number;
};

type State = {
  votes: Record<string, string[]>; // itemId -> userIds
  comments: Record<string, ShowcaseComment[]>;
  entries: ShowcaseItem[];
  joined: Record<string, string[]>; // challengeId -> userIds
};

const KEY = "dokkhonagorik_showcase_v1";
const EVENT = "dn-showcase";
const memory: { state: State | null } = { state: null };

function empty(): State {
  return { votes: {}, comments: {}, entries: [], joined: {} };
}

function read(): State {
  if (memory.state) return memory.state;
  if (typeof window === "undefined") return empty();
  try {
    const raw = window.localStorage.getItem(KEY);
    memory.state = raw ? { ...empty(), ...(JSON.parse(raw) as State) } : empty();
  } catch {
    memory.state = empty();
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
    /* storage blocked: keep for this visit */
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

/** Re-render when showcase data changes. */
export function useShowcaseVersion() {
  return useSyncExternalStore(subscribe, () => version, () => 0);
}

// ---------------------------------------------------------------------------
// Challenges: dates are set relative to the current month so the demo always has live ones
// ---------------------------------------------------------------------------

const day = 86400000;
function monthStart(now: number) {
  const d = new Date(now);
  return new Date(d.getFullYear(), d.getMonth(), 1).getTime();
}

export function getChallenges(now: number): Challenge[] {
  const m = monthStart(now);
  const iso = (t: number) => new Date(t).toISOString();
  const nextFriday = (() => {
    const d = new Date(now);
    const add = (5 - d.getDay() + 7) % 7 || 7;
    return new Date(d.getFullYear(), d.getMonth(), d.getDate() + add).getTime();
  })();
  return [
    {
      id: "ai-video-30",
      title: "30-day AI video challenge",
      kind: "Challenge",
      category: "Video & content",
      brief: "Post one AI-assisted short video a day for 30 days. Submit your best one here at any point.",
      rules: ["Original script and idea", "Under 60 seconds", "Say which AI tools you used"],
      prize: "Top 10 are featured on the front page",
      startsAt: iso(m),
      endsAt: iso(m + 31 * day),
      baseJoined: 412,
    },
    {
      id: "shop-page-redesign",
      title: "Redesign a local shop's Facebook page",
      kind: "Campaign",
      category: "Design",
      brief: "Pick a real local shop and redesign its Facebook cover, profile and three posts. Senior designers judge the top entries.",
      rules: ["Use the shop's real products", "Show before and after", "Bangla or English copy"],
      prize: "Written feedback from a senior designer",
      startsAt: iso(m + 3 * day),
      endsAt: iso(m + 24 * day),
      baseJoined: 186,
    },
    {
      id: "bd-data-sprint",
      title: "Bangla data dashboard sprint",
      kind: "Challenge",
      category: "Data & AI",
      brief: "Build a dashboard from open Bangladesh data (BBS, data.gov.bd or similar) in one weekend.",
      rules: ["Public data only", "Explain one insight in Bangla", "Share a live link"],
      prize: "Fast-track review for the Data & AI certificate",
      startsAt: iso(nextFriday),
      endsAt: iso(nextFriday + 3 * day),
      baseJoined: 97,
    },
    {
      id: "landing-page-sprint",
      title: "Landing page for a tuition centre",
      kind: "Challenge",
      category: "Frontend",
      brief: "Build a fast, mobile-first landing page for a neighbourhood tuition centre, with a class schedule and enquiry form.",
      rules: ["Loads in under 2 seconds on 3G", "Works without JavaScript for the schedule", "Accessible form labels"],
      prize: "Best three get a paid SME brief invite",
      startsAt: iso(m - 20 * day),
      endsAt: iso(m - 2 * day),
      baseJoined: 233,
    },
  ];
}

export type ChallengeStatus = "live" | "upcoming" | "ended";
export function challengeStatus(c: Challenge, now: number): ChallengeStatus {
  if (now < Date.parse(c.startsAt)) return "upcoming";
  if (now > Date.parse(c.endsAt)) return "ended";
  return "live";
}

export function timeLabel(c: Challenge, now: number): string {
  const s = challengeStatus(c, now);
  const days = (t: string) => Math.max(1, Math.ceil(Math.abs(Date.parse(t) - now) / day));
  if (s === "upcoming") return `Starts in ${days(c.startsAt)} day${days(c.startsAt) > 1 ? "s" : ""}`;
  if (s === "ended") return "Ended";
  return `Ends in ${days(c.endsAt)} day${days(c.endsAt) > 1 ? "s" : ""}`;
}

export function joinedCount(c: Challenge) {
  return c.baseJoined + (read().joined[c.id]?.length ?? 0);
}
export function hasJoined(challengeId: string, userId: string) {
  return (read().joined[challengeId] ?? []).includes(userId);
}
export function joinChallenge(challengeId: string, userId: string) {
  const s = read();
  const list = s.joined[challengeId] ?? [];
  if (list.includes(userId)) return;
  write({ ...s, joined: { ...s.joined, [challengeId]: [...list, userId] } });
}

// ---------------------------------------------------------------------------
// Showcase items
// ---------------------------------------------------------------------------

function categoryOf(p: PortfolioProject): ShowcaseCategory {
  const text = [p.title, ...p.skillsUsed, ...p.toolsUsed].join(" ").toLowerCase();
  if (/python|pandas|sql|machine|\bml\b|analytics/.test(text)) return "Data & AI";
  if (/node|api|express|postgres|database|backend|laravel|redis/.test(text)) return "Backend";
  if (/figma|\bux\b|\bui\b|design|wireframe|prototype/.test(text)) return "Design";
  return "Frontend";
}

const SAMPLES: ShowcaseItem[] = [
  {
    id: "sample-reels",
    ownerName: "Rakib H.",
    title: "Product reels for a Bogura sweet shop",
    summary: "Six 30-second reels made with AI voice-over and stock footage. The shop's page reach doubled in two weeks.",
    category: "Video & content",
    tags: ["AI video", "CapCut", "Reels"],
    createdAt: "2026-12-04T10:00:00.000Z",
    baseVotes: 38,
    challengeId: "ai-video-30",
    sample: true,
  },
  {
    id: "sample-dashboard",
    ownerName: "Mahiya R.",
    title: "Dhaka rainfall and waterlogging dashboard",
    summary: "Ten years of BMD rainfall data next to news reports of waterlogging, by ward, with a Bangla summary.",
    category: "Data & AI",
    tags: ["Python", "Pandas", "Looker Studio"],
    createdAt: "2026-11-27T10:00:00.000Z",
    baseVotes: 29,
    sample: true,
  },
  {
    id: "sample-fb-page",
    ownerName: "Tasnim K.",
    title: "Facebook page refresh for a Khulna tailor",
    summary: "New cover, profile and post templates built around the tailor's own fabric photos, in Bangla.",
    category: "Design",
    tags: ["Canva", "Figma", "Branding"],
    createdAt: "2026-12-06T10:00:00.000Z",
    baseVotes: 21,
    challengeId: "shop-page-redesign",
    sample: true,
  },
  {
    id: "sample-seo",
    ownerName: "Imran K.",
    title: "Local SEO for two pharmacies",
    summary: "Google Business profiles, Bangla keywords and review requests. Calls from Maps went from 3 to 19 a week.",
    category: "Marketing",
    tags: ["SEO", "Google Business", "Copywriting"],
    createdAt: "2026-11-20T10:00:00.000Z",
    baseVotes: 17,
    sample: true,
  },
];

export function getShowcase(): ShowcaseItem[] {
  const users = mockStore.getUsers();
  const fromPortfolios: ShowcaseItem[] = mockStore
    .getPortfolioProjects()
    .filter((p) => p.isPublished)
    .map((p, n) => {
      const owner = users.find((u) => u.id === p.userId);
      return {
        id: `port:${p.id}`,
        ownerId: p.userId,
        ownerName: owner?.name ?? "DokkhoNagorik learner",
        handle: owner ? owner.email.split("@")[0].toLowerCase() : undefined,
        title: p.title,
        summary: p.description,
        category: categoryOf(p),
        imageUrl: p.imageUrl,
        url: p.projectUrl || undefined,
        tags: p.skillsUsed.slice(0, 3),
        createdAt: `${p.completionDate}T10:00:00.000Z`,
        baseVotes: [24, 31, 19, 12, 9][n % 5],
      };
    });
  const entries = read().entries;
  const taken = new Set(entries.map((e) => e.id));
  return [...entries, ...fromPortfolios.filter((p) => !taken.has(p.id)), ...SAMPLES];
}

export function votesFor(item: ShowcaseItem) {
  return item.baseVotes + (read().votes[item.id]?.length ?? 0);
}
export function hasVoted(itemId: string, userId: string) {
  return (read().votes[itemId] ?? []).includes(userId);
}
export function toggleVote(itemId: string, userId: string) {
  const s = read();
  const list = s.votes[itemId] ?? [];
  const next = list.includes(userId) ? list.filter((u) => u !== userId) : [...list, userId];
  write({ ...s, votes: { ...s.votes, [itemId]: next } });
}

export function commentsFor(itemId: string): ShowcaseComment[] {
  return read().comments[itemId] ?? [];
}
export function addComment(itemId: string, author: string, text: string) {
  const s = read();
  const c: ShowcaseComment = { id: `c-${Date.now()}`, author, text: text.trim().slice(0, 500), at: new Date().toISOString() };
  write({ ...s, comments: { ...s.comments, [itemId]: [...(s.comments[itemId] ?? []), c] } });
}

/** Hacker-News-style ranking: votes and comments, discounted by age. */
export function trendingScore(item: ShowcaseItem, now: number) {
  const ageDays = Math.max(0, (now - Date.parse(item.createdAt)) / day);
  return (votesFor(item) + commentsFor(item.id).length * 2) / Math.pow(ageDays + 2, 0.8);
}

/** Pass portfolioId when the entry is a portfolio case study: it replaces that card and keeps its votes and comments. */
export function submitEntry(entry: Omit<ShowcaseItem, "id" | "createdAt" | "baseVotes">, portfolioId?: string) {
  const s = read();
  const id = portfolioId ? `port:${portfolioId}` : `entry-${Date.now()}`;
  const existing = portfolioId ? getShowcase().find((i) => i.id === id) : undefined;
  const item: ShowcaseItem = { ...entry, id, createdAt: new Date().toISOString(), baseVotes: existing?.baseVotes ?? 0 };
  const joined = entry.challengeId && entry.ownerId
    ? { ...s.joined, [entry.challengeId]: Array.from(new Set([...(s.joined[entry.challengeId] ?? []), entry.ownerId])) }
    : s.joined;
  write({ ...s, entries: [item, ...s.entries.filter((e) => e.id !== id)], joined });
  return item;
}

/** A person's own showcase entries, for the CV and earner overview. */
export function entriesBy(userId: string) {
  return getShowcase().filter((i) => i.ownerId === userId);
}
