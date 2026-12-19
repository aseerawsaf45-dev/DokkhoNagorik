// A learner's main field: the roadmap they follow, and the quiz track for it if one exists.
// Weekly quizzes and monthly exams exist for the four tech career tracks only.

import type { LearnerProfile } from "@/types";
import { getPublicRoadmap } from "@/lib/roadmaps";
import { chosenCareerId, getCareer } from "@/lib/careers";
import { trackFor, type TrackKey } from "@/lib/engagement";

export type Field = { slug: string; title: string; track: TrackKey | null };

const QUIZ_TRACKS: readonly string[] = ["frontend", "ui-ux", "backend", "data-ai"];

/** Saved as a goal "Field: <roadmap slug>". Older profiles only have a track name in targetDomain. */
export function fieldOf(profile: LearnerProfile | null | undefined): Field {
  const career = getCareer(chosenCareerId(profile ?? null));
  const saved = profile?.goals.find((g) => g.startsWith("Field: "))?.slice(7);
  const slug =
    (career && getPublicRoadmap(career.roadmap) ? career.roadmap : undefined) ??
    (saved && getPublicRoadmap(saved) ? saved : undefined) ??
    trackFor(profile?.targetDomain);
  const roadmap = getPublicRoadmap(slug) ?? getPublicRoadmap("frontend")!;
  return { slug: roadmap.slug, title: roadmap.title, track: QUIZ_TRACKS.includes(roadmap.slug) ? (roadmap.slug as TrackKey) : null };
}
