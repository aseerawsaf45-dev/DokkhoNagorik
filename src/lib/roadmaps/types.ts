// Roadmap data model. Public tracks live in one file per track next to this one.

export type TopicStatus = "todo" | "doing" | "done" | "skipped";

export type RoadmapResource = {
  title: string;
  url: string;
  kind: "Docs" | "Course" | "Article" | "Video" | "Practice" | "Book";
  /** Bangla-language resource. */
  bangla?: boolean;
};

/** core: everyone needs it. recommended: most jobs expect it. optional: useful, skip if short on time. */
export type TopicLevel = "core" | "recommended" | "optional";

export type RoadmapTopic = {
  id: string;
  title: string;
  /** One or two sentences: what it is and why a working engineer or designer needs it. */
  summary: string;
  /** Always "N hours" for study topics so total study time can be summed. */
  duration?: string;
  level?: TopicLevel;
  /** @deprecated use level: "optional". Kept for learner roadmaps. */
  optional?: boolean;
  /** Key concepts to learn, 3-7 short phrases. */
  concepts?: string[];
  /** "You're ready when you can…" checks, 2-4 concrete abilities. */
  checks?: string[];
  resources?: RoadmapResource[];
  /** Learner roadmaps only: personal note saved with the topic. */
  notes?: string;
  /** AI-made roadmaps only: the server's signature that it wrote this topic, so it may be read aloud. */
  voice?: string;
};

export type StageProject = {
  title: string;
  brief: string;
  deliverables: string[];
  duration: string;
};

export type RoadmapSection = {
  id: string;
  title: string;
  summary: string;
  topics: RoadmapTopic[];
  /** A hands-on project that closes the stage. */
  project?: StageProject;
};

/** role: a full path to a job. skill: one skill you can add to any path. */
export type RoadmapKind = "role" | "skill";

/** start: learn it first. grow: once the basics are solid. pro: what studios and senior freelancers use. */
export type SoftwareStage = "start" | "grow" | "pro";

export type SkillSoftware = {
  name: string;
  stage: SoftwareStage;
  /** Free to use (a free plan or free version counts). */
  free?: boolean;
  /** Works on a phone. */
  phone?: boolean;
  /** One short line: what you use it for. */
  use: string;
};

/** Shelves on the roadmaps page, in display order. */
export const ROADMAP_GROUPS = [
  "Video and animation",
  "Photo and audio",
  "Design",
  "Writing and language",
  "Marketing and sales",
  "Office and admin",
  "Web and software",
  "Data and AI",
  "Engineering drawing",
  "Career skills",
] as const;
export type RoadmapGroup = (typeof ROADMAP_GROUPS)[number];

export type PublicRoadmap = {
  slug: string;
  /** Defaults to "role". */
  kind?: RoadmapKind;
  /** Shelf on the roadmaps page. */
  group?: RoadmapGroup;
  /** Survey interests this roadmap serves, using the exact survey labels. */
  interests?: string[];
  title: string;
  bangla: string;
  audience: string;
  summary: string;
  /** What someone should know before starting, one sentence. */
  prerequisites?: string;
  /** What you can do at the end, 3-5 items. */
  outcomes?: string[];
  /** Tools you'll install and use. */
  tools?: string[];
  /** Software this skill teaches, from first tool to professional level. */
  software?: SkillSoftware[];
  sections: RoadmapSection[];
};

export function topicLevel(t: RoadmapTopic): TopicLevel {
  return t.level ?? (t.optional ? "optional" : "core");
}
