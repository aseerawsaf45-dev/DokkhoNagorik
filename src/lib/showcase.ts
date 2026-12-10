"use client";

// Project showcase (people vote and comment on work) and challenges / campaigns (time-boxed briefs
// you join and enter). Saved in localStorage like the rest of the demo. Every entry belongs to a demo
// account, and every vote, comment and join is stored as an action by a demo account: no invented counts.

import { handleFor } from "@/lib/handle";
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
  challengeId?: string;
  /** Made by a demo account (shown as "Demo"). */
  demo?: boolean;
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
};

type State = {
  seeded?: number;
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

// Activity by the demo accounts: who voted for, commented on and joined what.
const SEED_VERSION = 1;
const DEMO = {
  tanvir: { id: "user-learner-1", name: "Tanvir Ahmed" },
  nafisa: { id: "user-learner-2", name: "Nafisa Rahman" },
  rifat: { id: "user-learner-3", name: "Rifat Karim" },
  sabbir: { id: "user-earner-1", name: "Sabbir Hossain" },
  maliha: { id: "user-earner-2", name: "Maliha Chowdhury" },
  arif: { id: "user-earner-3", name: "Arifur Rahman" },
  karnaphuli: { id: "user-business-1", name: "Karnaphuli Courier" },
  barind: { id: "user-business-2", name: "Barind Organic Foods" },
};
const ids = (...people: { id: string }[]) => people.map((p) => p.id);
const c = (id: string, who: { name: string }, text: string, at: string): ShowcaseComment => ({ id, author: who.name, text, at });
function seed(): Pick<State, "votes" | "comments" | "joined"> {
  const { tanvir, nafisa, rifat, sabbir, maliha, arif, karnaphuli, barind } = DEMO;
  return {
    votes: {
      "demo-reels": ids(nafisa, rifat, sabbir, maliha, barind),
      "demo-dashboard": ids(tanvir, rifat, maliha, arif),
      "demo-fb-page": ids(tanvir, nafisa, maliha, barind),
      "port:port-1": ids(nafisa, sabbir, maliha),
      "port:port-2": ids(tanvir, maliha, arif, karnaphuli, barind),
      "port:port-3": ids(nafisa, rifat, maliha),
      "port:port-4": ids(tanvir, sabbir, arif, karnaphuli),
    },
    comments: {
      "demo-reels": [
        c("seed-c1", barind, "The second reel would work for our honey launch too. Clear hook in the first two seconds.", "2026-12-05T09:30:00.000Z"),
        c("seed-c2", maliha, "Nice pacing. Try burned-in Bangla captions: most people watch these on mute.", "2026-12-05T14:10:00.000Z"),
      ],
      "demo-fb-page": [c("seed-c3", sabbir, "Using the tailor's own fabric photos was the right call. Increase contrast on the price tags.", "2026-12-07T11:00:00.000Z")],
      "port:port-2": [c("seed-c4", karnaphuli, "The delivery-slot picker is exactly what our merchants keep asking for.", "2026-11-20T08:45:00.000Z")],
    },
    joined: {
      "ai-video-30": ids(tanvir, nafisa, rifat),
      "shop-page-redesign": ids(sabbir, nafisa),
      "bd-data-sprint": ids(arif, rifat),
      "landing-page-sprint": ids(maliha, rifat, tanvir),
    },
  };
}
function withSeed(st: State): State {
  if ((st.seeded ?? 0) >= SEED_VERSION) return st;
  const sd = seed();
  const mergeLists = (a: Record<string, string[]>, b: Record<string, string[]>) => {
    const out = { ...a };
    for (const [k, v] of Object.entries(b)) out[k] = Array.from(new Set([...(out[k] ?? []), ...v]));
    return out;
  };
  const comments = { ...st.comments };
  for (const [k, v] of Object.entries(sd.comments)) {
    const have = new Set((comments[k] ?? []).map((x) => x.id));
    comments[k] = [...v.filter((x) => !have.has(x.id)), ...(comments[k] ?? [])];
  }
  return { ...st, seeded: SEED_VERSION, votes: mergeLists(st.votes, sd.votes), joined: mergeLists(st.joined, sd.joined), comments };
}

function read(): State {
  if (memory.state) return memory.state;
  if (typeof window === "undefined") return empty();
  try {
    const raw = window.localStorage.getItem(KEY);
    memory.state = withSeed(raw ? { ...empty(), ...(JSON.parse(raw) as State) } : empty());
  } catch {
    memory.state = withSeed(empty());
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
  return read().joined[c.id]?.length ?? 0;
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

const DEMO_ENTRIES: ShowcaseItem[] = [
  {
    id: "demo-reels",
    ownerId: "user-learner-1",
    ownerName: "Tanvir Ahmed",
    handle: "tanvir-ahmed",
    title: "Product reels for a Bogura sweet shop",
    summary: "Six 30-second reels made with AI voice-over and stock footage, written in Bangla for the shop's Facebook page.",
    category: "Video & content",
    tags: ["AI video", "CapCut", "Reels"],
    createdAt: "2026-12-04T10:00:00.000Z",
    challengeId: "ai-video-30",
    demo: true,
  },
  {
    id: "demo-dashboard",
    ownerId: "user-earner-3",
    ownerName: "Arifur Rahman",
    handle: "arif",
    title: "Dhaka rainfall and waterlogging dashboard",
    summary: "Ten years of BMD rainfall data next to news reports of waterlogging, by ward, with a Bangla summary.",
    category: "Data & AI",
    tags: ["Python", "Pandas", "Looker Studio"],
    createdAt: "2026-11-27T10:00:00.000Z",
    demo: true,
  },
  {
    id: "demo-fb-page",
    ownerId: "user-earner-1",
    ownerName: "Sabbir Hossain",
    handle: "sabbir-hossain",
    title: "Facebook page refresh for a Khulna tailor",
    summary: "New cover, profile and post templates built around the tailor's own fabric photos, in Bangla.",
    category: "Design",
    tags: ["Canva", "Figma", "Branding"],
    createdAt: "2026-12-06T10:00:00.000Z",
    challengeId: "shop-page-redesign",
    demo: true,
  },
];

export function getShowcase(): ShowcaseItem[] {
  const users = mockStore.getUsers();
  const fromPortfolios: ShowcaseItem[] = mockStore
    .getPortfolioProjects()
    .filter((p) => p.isPublished)
    .map((p) => {
      const owner = users.find((u) => u.id === p.userId);
      return {
        id: `port:${p.id}`,
        ownerId: p.userId,
        ownerName: owner?.name ?? "DokkhoNagorik learner",
        handle: owner ? handleFor(owner) : undefined,
        title: p.title,
        summary: p.description,
        category: categoryOf(p),
        imageUrl: p.imageUrl,
        url: p.projectUrl || undefined,
        tags: p.skillsUsed.slice(0, 3),
        createdAt: `${p.completionDate}T10:00:00.000Z`,
        demo: true,
      };
    });
  const entries = read().entries;
  const taken = new Set(entries.map((e) => e.id));
  return [...entries, ...fromPortfolios.filter((p) => !taken.has(p.id)), ...DEMO_ENTRIES.filter((p) => !taken.has(p.id))];
}

export function votesFor(item: ShowcaseItem) {
  return read().votes[item.id]?.length ?? 0;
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
export function submitEntry(entry: Omit<ShowcaseItem, "id" | "createdAt">, portfolioId?: string) {
  const s = read();
  const id = portfolioId ? `port:${portfolioId}` : `entry-${Date.now()}`;
  const item: ShowcaseItem = { ...entry, id, createdAt: new Date().toISOString() };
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

// ---------------------------------------------------------------------------
// Real accounts: one person's showcase activity, for saving to and loading from the database
// ---------------------------------------------------------------------------

export type ShowcaseSlice = { entries: ShowcaseItem[]; votes: string[]; joined: string[]; comments: Record<string, ShowcaseComment[]> };

export function exportShowcase(userId: string, authorName: string): ShowcaseSlice {
  const s = read();
  const comments: Record<string, ShowcaseComment[]> = {};
  for (const [item, list] of Object.entries(s.comments)) {
    const mine = list.filter((c) => c.author === authorName && !c.id.startsWith("seed-"));
    if (mine.length) comments[item] = mine;
  }
  return {
    entries: s.entries.filter((e) => e.ownerId === userId),
    votes: Object.entries(s.votes).filter(([, ids]) => ids.includes(userId)).map(([id]) => id),
    joined: Object.entries(s.joined).filter(([, ids]) => ids.includes(userId)).map(([id]) => id),
    comments,
  };
}

export function importShowcase(userId: string, x: ShowcaseSlice | null) {
  const s = read();
  const strip = (rec: Record<string, string[]>) =>
    Object.fromEntries(Object.entries(rec).map(([k, ids]) => [k, ids.filter((i) => i !== userId)]));
  const votes = strip(s.votes);
  const joined = strip(s.joined);
  for (const id of x?.votes ?? []) votes[id] = [...(votes[id] ?? []), userId];
  for (const id of x?.joined ?? []) joined[id] = [...(joined[id] ?? []), userId];
  const comments = { ...s.comments };
  for (const [item, list] of Object.entries(x?.comments ?? {})) {
    const have = new Set((comments[item] ?? []).map((c) => c.id));
    comments[item] = [...(comments[item] ?? []), ...list.filter((c) => !have.has(c.id))];
  }
  write({
    ...s,
    entries: [...s.entries.filter((e) => e.ownerId !== userId), ...(x?.entries ?? [])],
    votes,
    joined,
    comments,
  });
}

export const SHOWCASE_EVENT = EVENT;
