// Public skill roadmaps. Each topic links to free, stable learning material.
import type { PublicRoadmap, RoadmapSection } from "./types";
import { frontendRoadmap } from "./frontend";
import { uiUxRoadmap } from "./ui-ux";
import { backendRoadmap } from "./backend";
import { dataAiRoadmap } from "./data-ai";
import { skillRoadmaps } from "./skills";
import { findCustom } from "./custom";

export * from "./types";

export const publicRoadmaps: PublicRoadmap[] = [frontendRoadmap, uiUxRoadmap, backendRoadmap, dataAiRoadmap, ...skillRoadmaps];

export function getPublicRoadmap(slug: string) {
  // A learner's own AI-made roadmap is found in their browser only; on the server this is null.
  return publicRoadmaps.find((r) => r.slug === slug) ?? findCustom(slug);
}

/** Roadmaps that share an interest or shelf with this one, skills first for career roadmaps. */
export function relatedRoadmaps(r: PublicRoadmap, max = 3) {
  const mine = new Set(r.interests ?? []);
  const score = (o: PublicRoadmap) =>
    (o.interests ?? []).filter((i) => mine.has(i)).length * 2 + (o.group && o.group === r.group ? 1 : 0);
  return publicRoadmaps
    .filter((o) => o.slug !== r.slug)
    .map((o) => ({ o, s: score(o) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, max)
    .map((x) => x.o);
}

export function countTopics(sections: RoadmapSection[]) {
  return sections.reduce((n, s) => n + s.topics.length, 0);
}

/** Study hours summed from topic durations written in hours (stage projects are counted separately). */
export function studyHours(sections: RoadmapSection[]) {
  let total = 0;
  for (const s of sections)
    for (const t of s.topics) {
      const m = t.duration?.match(/^(\d+(?:\.\d+)?) hours?$/);
      if (m) total += parseFloat(m[1]);
    }
  return Math.round(total);
}

/** Weeks at a given weekly pace, rounded up. */
export function weeksAt(hours: number, perWeek = 10) {
  return Math.ceil(hours / perWeek);
}
