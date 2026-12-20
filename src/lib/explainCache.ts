// Shared by /api/explain (which writes explanations) and /api/listen (which may read them aloud).
// Explanations live in Cloudflare's edge cache, plus a small in-memory copy for local servers.

import type { PublicRoadmap, RoadmapTopic } from "@/lib/roadmaps";
import { textHash } from "@/lib/speech";
import { GEMINI_MODEL } from "@/lib/gemini";

export type Explain = { simple: string; example: string; terms: { term: string; meaning: string }[]; mistake: string; tryIt: string };

type EdgeCache = { match(r: Request): Promise<Response | undefined>; put(r: Request, res: Response): Promise<void> };
export const edgeCache = (): EdgeCache | null => (globalThis as unknown as { caches?: { default?: EdgeCache } }).caches?.default ?? null;

export function explainMaterial(roadmap: PublicRoadmap, topic: RoadmapTopic) {
  return { roadmap: roadmap.title, topic: topic.title, summary: topic.summary, keyIdeas: topic.concepts ?? [], readyWhen: topic.checks ?? [], resources: (topic.resources ?? []).map((r) => r.title) };
}

export function explainCacheKey(origin: string, roadmap: PublicRoadmap, topic: RoadmapTopic, lang: "en" | "bn") {
  return new Request(`${origin}/api/explain/${roadmap.slug}/${topic.id}/${lang}/${textHash(JSON.stringify(explainMaterial(roadmap, topic)) + GEMINI_MODEL)}.json`);
}

const memory = new Map<string, Explain>();
export const rememberExplain = (key: Request, e: Explain) => {
  if (memory.size > 2000) memory.clear();
  memory.set(key.url, e);
};

export async function findExplain(key: Request): Promise<Explain | null> {
  const mem = memory.get(key.url);
  if (mem) return mem;
  const hit = await edgeCache()?.match(key).catch(() => undefined);
  if (!hit) return null;
  const d = (await hit.json().catch(() => null)) as { explain?: Explain } | null;
  return d?.explain ?? null;
}

/** Everything a learner might select and hear, as one string. */
export function explainSpeech(e: Explain) {
  return [e.simple, e.example, ...e.terms.map((t) => `${t.term}: ${t.meaning}`), e.mistake, e.tryIt].filter(Boolean).join("\n");
}
