// Career options a learner can choose after the survey. Each one sits on a roadmap track.
// Pay figures are typical Bangladeshi ranges for the demo, in BDT per month, not guarantees.

import type { LearnerProfile } from "@/types";
import { publicRoadmaps, studyHours, type RoadmapSection } from "@/lib/roadmaps";
import type { TrackKey } from "@/lib/engagement";

export type CareerKind = "job" | "freelance";

export type Career = {
  id: string;
  title: string;
  bn: string;
  track: TrackKey;
  kind: CareerKind;
  why: string;
  demand: "High" | "Growing" | "Steady";
  /** Typical monthly income in BDT: when you start, after 1 year, after 3 years. */
  pay: { start: number; year1: number; year3: number };
  /** Survey interests that point to this career. */
  interests: string[];
};

export const CAREERS: Career[] = [
  {
    id: "frontend-freelancer",
    title: "Freelance web developer",
    bn: "ফ্রিল্যান্স ওয়েব ডেভেলপার",
    track: "frontend",
    kind: "freelance",
    why: "Small businesses and online shops need sites, landing pages and dashboards built.",
    demand: "High",
    pay: { start: 20000, year1: 45000, year3: 110000 },
    interests: ["Programming", "UI/UX Design", "Business and Entrepreneurship"],
  },
  {
    id: "frontend-job",
    title: "Junior React developer",
    bn: "জুনিয়র রিঅ্যাক্ট ডেভেলপার",
    track: "frontend",
    kind: "job",
    why: "The most common entry-level web role at Dhaka software firms.",
    demand: "High",
    pay: { start: 30000, year1: 45000, year3: 90000 },
    interests: ["Programming", "Engineering and Technical Skills"],
  },
  {
    id: "uiux-freelancer",
    title: "Freelance UI/UX designer",
    bn: "ফ্রিল্যান্স ইউআই/ইউএক্স ডিজাইনার",
    track: "ui-ux",
    kind: "freelance",
    why: "Startups and agencies hire per screen or per flow, at home and abroad.",
    demand: "Growing",
    pay: { start: 18000, year1: 40000, year3: 100000 },
    interests: ["UI/UX Design", "Graphic Design", "Research"],
  },
  {
    id: "uiux-job",
    title: "Product designer",
    bn: "প্রোডাক্ট ডিজাইনার",
    track: "ui-ux",
    kind: "job",
    why: "Fintech, e-commerce and logistics teams are hiring designers.",
    demand: "Growing",
    pay: { start: 30000, year1: 50000, year3: 95000 },
    interests: ["UI/UX Design", "Research", "Business and Entrepreneurship"],
  },
  {
    id: "backend-freelancer",
    title: "Freelance API developer",
    bn: "ফ্রিল্যান্স এপিআই ডেভেলপার",
    track: "backend",
    kind: "freelance",
    why: "Businesses need booking, payment and inventory systems behind their apps.",
    demand: "Steady",
    pay: { start: 25000, year1: 55000, year3: 130000 },
    interests: ["Programming", "Engineering and Technical Skills"],
  },
  {
    id: "backend-job",
    title: "Junior backend engineer",
    bn: "জুনিয়র ব্যাকএন্ড ইঞ্জিনিয়ার",
    track: "backend",
    kind: "job",
    why: "Software exporters in Dhaka hire for Node.js and Laravel every month.",
    demand: "High",
    pay: { start: 32000, year1: 50000, year3: 100000 },
    interests: ["Programming", "Engineering and Technical Skills", "Finance"],
  },
  {
    id: "data-freelancer",
    title: "Freelance data analyst",
    bn: "ফ্রিল্যান্স ডেটা অ্যানালিস্ট",
    track: "data-ai",
    kind: "freelance",
    why: "Shops and NGOs need reports and dashboards from messy spreadsheets.",
    demand: "Growing",
    pay: { start: 20000, year1: 45000, year3: 100000 },
    interests: ["Data Analytics", "Finance", "Research", "Business and Entrepreneurship"],
  },
  {
    id: "data-job",
    title: "Junior data or AI engineer",
    bn: "জুনিয়র ডেটা/এআই ইঞ্জিনিয়ার",
    track: "data-ai",
    kind: "job",
    why: "Telecom, fintech and health startups are building data and AI teams.",
    demand: "High",
    pay: { start: 35000, year1: 55000, year3: 120000 },
    interests: ["Data Analytics", "Programming", "Research", "Engineering and Technical Skills"],
  },
];

export function getCareer(id: string | undefined): Career | undefined {
  return CAREERS.find((c) => c.id === id);
}

/** The career the learner chose, stored in goals as "Career: <id>". */
export function chosenCareerId(profile: LearnerProfile | null): string | undefined {
  return profile?.goals.find((g) => g.startsWith("Career: "))?.slice(8);
}

const TRACK_DOMAIN: Record<TrackKey, string> = {
  frontend: "Frontend",
  "ui-ux": "UI/UX Design",
  backend: "Backend",
  "data-ai": "Data and AI",
};

/** Date the learner started their current career timeline, stored in goals as "Started: yyyy-mm-dd". */
export function startedOn(profile: LearnerProfile | null): Date | null {
  const raw = profile?.goals.find((g) => g.startsWith("Started: "))?.slice(9);
  const d = raw ? new Date(`${raw}T00:00:00`) : null;
  return d && !isNaN(d.getTime()) ? d : null;
}

/** Profile with the career chosen: sets the track, records the choice and (for a new choice) the start date. */
export function withCareer(profile: LearnerProfile, career: Career, today = new Date()): LearnerProfile {
  const same = chosenCareerId(profile) === career.id;
  const ymd = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const started = same && startedOn(profile) ? null : `Started: ${ymd}`;
  const goals = profile.goals.filter((g) => !g.startsWith("Career: ") && (started ? !g.startsWith("Started: ") : true));
  return {
    ...profile,
    targetDomain: TRACK_DOMAIN[career.track],
    goals: [`Career: ${career.id}`, ...(started ? [started] : []), ...goals],
  };
}

export type CareerMatch = {
  career: Career;
  score: number;
  reasons: string[];
  weeks: number;
  hours: number;
};

function tagged(goals: string[], prefix: string) {
  return goals.find((g) => g.startsWith(`${prefix}: `))?.slice(prefix.length + 2);
}

/**
 * Rank careers for a learner. Simple, explainable rules so every score comes with its reasons:
 * the field they picked, their interests, job vs freelancing, and how long it takes at their pace.
 */
export function matchCareers(profile: LearnerProfile, pickedTrack: TrackKey): CareerMatch[] {
  const scope = tagged(profile.goals, "Scope");
  const perWeek = Math.max(1, profile.hoursPerWeek);

  return CAREERS.map((career) => {
    let score = 40;
    const reasons: string[] = [];

    if (career.track === pickedTrack) {
      score += 25;
      reasons.push("The field you said you want to learn");
    }
    const shared = career.interests.filter((i) => profile.interests.includes(i));
    if (shared.length) {
      score += Math.min(20, shared.length * 8);
      reasons.push(`Fits your interest in ${shared.slice(0, 2).join(" and ")}`);
    }
    if ((scope === "freelance" && career.kind === "freelance") || (scope === "job" && career.kind === "job")) {
      score += 10;
      reasons.push(career.kind === "freelance" ? "Matches your goal to freelance" : "Matches your goal to get a job");
    } else if (scope === "business" && career.kind === "freelance") {
      score += 6;
      reasons.push("Freelancing is a good first step to your own business");
    }

    const roadmap = publicRoadmaps.find((r) => r.slug === career.track);
    const hours = roadmap ? studyHours(roadmap.sections) : 0;
    // Same week count the timeline shows: study topics plus stage projects at this pace.
    const weeks = roadmap ? buildTimeline(roadmap.sections, perWeek).totalWeeks : 0;
    if (weeks <= 26) {
      score += 5;
      reasons.push(`Job-ready in about ${Math.round(weeks / 4.3)} months at your pace`);
    }
    if (career.demand === "High") score += 3;

    return { career, score: Math.min(98, score), reasons, weeks, hours };
  }).sort((a, b) => b.score - a.score);
}

// ---------------------------------------------------------------------------
// Timeline: the roadmap laid out week by week at the learner's pace
// ---------------------------------------------------------------------------

export type TimelineStage = {
  id: string;
  title: string;
  summary: string;
  startWeek: number;
  endWeek: number;
  topics: { id: string; title: string; hours: number; week: number }[];
  project?: { title: string; weeks: number; startWeek: number };
};

export function buildTimeline(sections: RoadmapSection[], hoursPerWeek: number): { stages: TimelineStage[]; totalWeeks: number } {
  const perWeek = Math.max(1, hoursPerWeek);
  let used = 0; // hours used so far
  const weekOf = (h: number) => Math.floor(h / perWeek) + 1;

  const stages = sections.map((s) => {
    const startWeek = weekOf(used);
    const topics = s.topics.map((t) => {
      const m = t.duration?.match(/^(\d+(?:\.\d+)?) hours?$/);
      const hours = m ? parseFloat(m[1]) : 4;
      const week = weekOf(used);
      used += hours;
      return { id: t.id, title: t.title, hours, week };
    });
    let project: TimelineStage["project"];
    if (s.project) {
      const pw = parseInt(s.project.duration, 10) || 1;
      // A project starts on a fresh week and takes its stated weeks.
      used = Math.ceil(used / perWeek) * perWeek;
      project = { title: s.project.title, weeks: pw, startWeek: weekOf(used) };
      used += pw * perWeek;
    }
    const endWeek = Math.max(startWeek, weekOf(Math.max(0, used - 0.01)));
    return { id: s.id, title: s.title, summary: s.summary, startWeek, endWeek, topics, project };
  });

  return { stages, totalWeeks: stages.length ? stages[stages.length - 1].endWeek : 0 };
}
