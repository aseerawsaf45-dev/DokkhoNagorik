// Turns a learner's survey answers into every learning opportunity the site really has for them:
// their main roadmap, short skill roadmaps, free courses, practice briefs and challenges.
import type { LearnerProfile } from "@/types";
import { publicRoadmaps, type PublicRoadmap, type RoadmapResource, type StageProject } from "@/lib/roadmaps";
import { fieldOf } from "@/lib/field";

/** Kinds of learning opportunity we can show. Every one maps to something that exists on the site. */
export const WANTS = [
  { value: "skills", label: "Short skills", hint: "Add skills like design, marketing or Excel next to your main path" },
  { value: "bangla", label: "Lessons in Bangla", hint: "Show Bangla-language courses first where there are good ones" },
  { value: "certificates", label: "Certificates", hint: "Pass our skill checks and exams for a certificate anyone can verify" },
  { value: "projects", label: "Practice projects", hint: "Briefs to build real work for your portfolio" },
  { value: "challenges", label: "Challenges and showcase", hint: "Monthly challenges, votes and feedback from other learners" },
  { value: "english", label: "English for work", hint: "Emails, proposals and client messages first, then speaking" },
  { value: "paid", label: "Freelancing", hint: "Learn to find clients, price your work and get paid" },
] as const;
/** Shown in the survey: challenges need other learners' entries, so they wait until that part opens. */
export const SURVEY_WANTS = WANTS.filter((w) => w.value !== "challenges");
export type Want = (typeof WANTS)[number]["value"];

export const DEVICES = [
  { value: "phone", label: "Mostly a phone" },
  { value: "computer", label: "A computer" },
  { value: "both", label: "Both" },
] as const;
export type Device = (typeof DEVICES)[number]["value"];

/** Survey interests whose roadmap is named differently from the interest. */
const EXTRA: Record<string, string[]> = {
  "Office and Spreadsheets": ["spreadsheets"],
  "AI Tools": ["ai-at-work"],
  "English Communication": ["english-for-work"],
  Freelancing: ["freelancing"],
  Programming: ["frontend", "backend"],
  "UI/UX Design": ["ui-ux"],
  "Data Analytics": ["data-ai"],
};

export function wantsOf(profile: LearnerProfile | null): Want[] {
  const saved = (profile?.goals ?? []).filter((g) => g.startsWith("Want: ")).map((g) => g.slice(6) as Want);
  // Profiles made before this question existed get everything.
  return saved.length ? saved : WANTS.map((w) => w.value);
}

export type FoundResource = RoadmapResource & { roadmap: string; slug: string };
export type FoundProject = StageProject & { roadmap: string; slug: string };

export type Opportunities = {
  main: PublicRoadmap | null;
  skills: PublicRoadmap[];
  moreRoles: PublicRoadmap[];
  resources: FoundResource[];
  projects: FoundProject[];
  wants: Want[];
};

export function opportunitiesFor(profile: LearnerProfile | null): Opportunities {
  const wants = wantsOf(profile);
  const interests = profile?.interests ?? [];
  const main = profile ? publicRoadmaps.find((r) => r.slug === fieldOf(profile).slug) ?? null : null;

  const wanted = new Set<string>();
  for (const i of interests) for (const slug of EXTRA[i] ?? []) wanted.add(slug);
  for (const r of publicRoadmaps) if (r.interests?.some((i) => interests.includes(i))) wanted.add(r.slug);
  if (wants.includes("english")) wanted.add("english-for-work");
  if (wants.includes("paid")) wanted.add("freelancing");
  if (main) wanted.delete(main.slug);

  const kind = (r: PublicRoadmap) => r.kind ?? "role";
  const skills = wants.includes("skills") || wants.includes("english") || wants.includes("paid")
    ? publicRoadmaps.filter((r) => kind(r) === "skill" && wanted.has(r.slug))
    : [];
  const moreRoles = publicRoadmaps.filter((r) => kind(r) === "role" && wanted.has(r.slug));

  // Free courses and docs from the roadmaps that fit, Bangla first if asked for.
  const seen = new Set<string>();
  const resources: FoundResource[] = [];
  for (const r of [main, ...skills].filter(Boolean) as PublicRoadmap[]) {
    for (const s of r.sections)
      for (const t of s.topics)
        for (const res of t.resources ?? []) {
          if (seen.has(res.url)) continue;
          seen.add(res.url);
          resources.push({ ...res, roadmap: r.title, slug: r.slug });
        }
  }
  const bangla = wants.includes("bangla");
  const rank = (x: FoundResource) => (bangla && x.bangla ? 0 : 1) + (x.kind === "Course" ? 0 : 0.5);
  resources.sort((a, b) => rank(a) - rank(b));

  const projects: FoundProject[] = [];
  if (wants.includes("projects"))
    for (const r of [main, ...skills].filter(Boolean) as PublicRoadmap[])
      for (const s of r.sections) if (s.project) projects.push({ ...s.project, roadmap: r.title, slug: r.slug });

  return { main, skills, moreRoles, resources, projects, wants };
}
