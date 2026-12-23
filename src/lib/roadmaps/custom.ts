// Roadmaps the AI coach makes for a goal that isn't in our catalogue. They live with the learner's
// own private data under a "my-" slug, and work on every page that shows a roadmap. The server
// doesn't store them, so API calls send the roadmap along and the server cleans it first.
import type { PublicRoadmap, RoadmapResource, RoadmapTopic } from "./types";

const PREFIX = "my-";
const KEEP = 3;
export const isCustom = (slug: string) => slug.startsWith(PREFIX);
export const customKey = (userId: string) => `dn-custom-${userId}`;

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const strs = (v: unknown, n: number, max: number) => (Array.isArray(v) ? v.map((x) => str(x, max)).filter(Boolean).slice(0, n) : []);
const list = (v: unknown, n: number) => (Array.isArray(v) ? (v as Record<string, unknown>[]).filter((x) => x && typeof x === "object").slice(0, n) : []);
const id = (v: unknown) => str(v, 60).replace(/[^a-z0-9-]/gi, "");
const KINDS: RoadmapResource["kind"][] = ["Docs", "Course", "Article", "Video", "Practice", "Book"];

/** Rebuilds a custom roadmap from untrusted data, keeping only known fields, sizes and https links. */
export function cleanCustom(v: unknown): PublicRoadmap | null {
  const x = (v ?? {}) as Record<string, unknown>;
  const slug = id(x.slug);
  if (!isCustom(slug) || !str(x.title, 80)) return null;
  const sections = list(x.sections, 6).map((s, i) => {
    const p = (s.project ?? null) as Record<string, unknown> | null;
    return {
      id: id(s.id) || `s${i + 1}`,
      title: str(s.title, 90),
      summary: str(s.summary, 400),
      topics: list(s.topics, 8).map((t, j): RoadmapTopic => ({
        id: id(t.id) || `s${i + 1}-t${j + 1}`,
        title: str(t.title, 100),
        summary: str(t.summary, 500),
        duration: /^\d{1,2} hours?$/.test(str(t.duration, 10)) ? str(t.duration, 10) : "4 hours",
        level: t.level === "recommended" || t.level === "optional" ? t.level : "core",
        concepts: strs(t.concepts, 7, 80),
        checks: strs(t.checks, 4, 200),
        resources: list(t.resources, 6)
          .map((r) => ({ title: str(r.title, 140), url: str(r.url, 400), kind: KINDS.find((k) => k === r.kind) ?? "Article", ...(r.bangla === true ? { bangla: true } : {}) }))
          .filter((r) => r.title && r.url.startsWith("https://")),
        ...(/^[a-f0-9]{32}$/.test(str(t.voice, 40)) ? { voice: str(t.voice, 40) } : {}),
      })).filter((t) => t.title),
      project: p && str(p.title, 120) ? { title: str(p.title, 120), brief: str(p.brief, 600), deliverables: strs(p.deliverables, 5, 200), duration: str(p.duration, 20) || "1 week" } : undefined,
    };
  }).filter((s) => s.title && s.topics.length);
  if (!sections.length) return null;
  return { slug, kind: "skill", title: str(x.title, 80), bangla: str(x.bangla, 80), audience: "Made for you by the AI coach.", summary: str(x.summary, 600), outcomes: strs(x.outcomes, 5, 200), tools: strs(x.tools, 6, 100), sections };
}

let seen = "";
let cache: Record<string, PublicRoadmap> = {};
/** A custom roadmap saved in this browser. The same object comes back until the saved data changes. */
export function findCustom(slug: string): PublicRoadmap | null {
  if (typeof window === "undefined" || !isCustom(slug)) return null;
  try {
    const raw = Object.keys(localStorage).filter((k) => k.startsWith("dn-custom-")).map((k) => localStorage.getItem(k) ?? "{}");
    if (raw.join("\n") !== seen) {
      cache = {};
      for (const r of raw) for (const [k, v] of Object.entries(JSON.parse(r) as Record<string, unknown>)) {
        const c = cleanCustom(v);
        if (c) cache[k] = c;
      }
      seen = raw.join("\n");
    }
  } catch {}
  return cache[slug] ?? null;
}

/** Keeps the newest few, so going back to an earlier plan's roadmap still works. */
export function saveCustom(userId: string, roadmap: PublicRoadmap) {
  let old: Record<string, unknown> = {};
  try {
    old = JSON.parse(localStorage.getItem(customKey(userId)) ?? "{}");
  } catch {}
  delete old[roadmap.slug];
  localStorage.setItem(customKey(userId), JSON.stringify(Object.fromEntries([...Object.entries(old), [roadmap.slug, roadmap]].slice(-KEEP))));
}

/** Add to an API request about a roadmap: the server can't look a custom one up. */
export const customPart = (slug: string) => (isCustom(slug) ? { custom: findCustom(slug) } : {});
