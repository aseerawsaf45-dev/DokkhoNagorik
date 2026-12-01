// Public skill roadmaps. Each topic links to free, stable learning material.
import type { PublicRoadmap, RoadmapSection } from "./types";
import { frontendRoadmap } from "./frontend";
import { uiUxRoadmap } from "./ui-ux";
import { backendRoadmap } from "./backend";
import { dataAiRoadmap } from "./data-ai";

export * from "./types";

export const publicRoadmaps: PublicRoadmap[] = [frontendRoadmap, uiUxRoadmap, backendRoadmap, dataAiRoadmap];

export function getPublicRoadmap(slug: string) {
  return publicRoadmaps.find((r) => r.slug === slug) ?? null;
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
