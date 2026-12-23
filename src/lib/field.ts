// A learner's main field: the roadmap they follow, and the quiz track for it if one exists.
// Weekly quizzes and monthly exams exist for the four tech career tracks only.

import type { LearnerProfile } from "@/types";
import { getPublicRoadmap } from "@/lib/roadmaps";
import { chosenCareerId, getCareer } from "@/lib/careers";
import { trackFor, type TrackKey } from "@/lib/engagement";

export type Field = { slug: string; title: string; track: TrackKey | null };

const QUIZ_TRACKS: readonly string[] = ["frontend", "ui-ux", "backend", "data-ai"];

/** True once a career, skill or custom roadmap was chosen: it then replaces a sample account's built-in roadmap. */
export const choseField = (profile: LearnerProfile | null | undefined) => Boolean(profile?.goals.some((g) => g.startsWith("Field: ") || g.startsWith("Career: ")));

/** Saved as a goal "Field: <roadmap slug>". Older profiles only have a track name in targetDomain. */
export function fieldOf(profile: LearnerProfile | null | undefined): Field {
  const career = getCareer(chosenCareerId(profile ?? null));
  const saved = profile?.goals.find((g) => g.startsWith("Field: "))?.slice(7);
  const slug =
    (career && getPublicRoadmap(career.roadmap) ? career.roadmap : undefined) ??
    (saved && getPublicRoadmap(saved) ? saved : undefined) ??
    trackFor(profile?.targetDomain);
  const roadmap = getPublicRoadmap(slug) ?? getPublicRoadmap("frontend")!;
  // Someone else's custom roadmap isn't in this browser, but its name is in their profile.
  const title = saved?.startsWith("my-") && saved !== roadmap.slug && !career ? profile?.targetDomain || roadmap.title : roadmap.title;
  return { slug: roadmap.slug, title, track: QUIZ_TRACKS.includes(roadmap.slug) ? (roadmap.slug as TrackKey) : null };
}
