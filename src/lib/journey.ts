// The learner's whole journey in one place: talk, opportunities, choose, roadmap, plan, learn,
// quiz, task, skilled. Every step is worked out from what the learner has really done.
// A stage of a roadmap is "proven" when its AI quiz is passed and its task passes the AI review.
// These results live with the learner's own data, so they can be edited by someone determined:
// don't issue certificates from them until quizzes and reviews are stored by the server.

import { chosenCareerId, getCareer } from "@/lib/careers";
import { canBuild, COACH_EVENT, readCoach } from "@/lib/coach";
import { fieldOf } from "@/lib/field";
import { mockStore } from "@/lib/mockStore";
import { getPublicRoadmap, type PublicRoadmap, type RoadmapSection } from "@/lib/roadmaps";

export type TaskFeedback = {
  passed: boolean;
  good: string;
  items: { text: string; met: boolean; note: string }[];
  improve: string[];
  lang: "en" | "bn";
};
export type SavedTask = { text: string; feedback?: TaskFeedback; tries: number; passed?: boolean };
export type SavedQuiz = { best: number; total: number };
export type JourneyState = { tasks: Record<string, SavedTask>; quizzes: Record<string, SavedQuiz> };

export const MIN_WORK = 40;
export const MAX_WORK = 6000;
export const MAX_IMAGES = 3;
/** Base64 characters for one picture, after the page has made it smaller. */
export const MAX_IMAGE = 1_500_000;

export const stageKey = (slug: string, sectionId: string) => `${slug}/${sectionId}`;
const journeyKey = (userId: string) => `dn-journey-${userId}`;

export function readJourney(userId: string): JourneyState {
  try {
    const v = JSON.parse(localStorage.getItem(journeyKey(userId)) ?? "{}") as Partial<JourneyState> | null;
    return { tasks: v?.tasks ?? {}, quizzes: v?.quizzes ?? {} };
  } catch {
    return { tasks: {}, quizzes: {} };
  }
}
function writeJourney(userId: string, s: JourneyState) {
  try {
    localStorage.setItem(journeyKey(userId), JSON.stringify(s));
  } catch {} // storage full or blocked: the page still works until it closes
  window.dispatchEvent(new Event(COACH_EVENT)); // the private save listens to this
}
export function saveTask(userId: string, key: string, task: SavedTask) {
  const s = readJourney(userId);
  writeJourney(userId, { ...s, tasks: { ...s.tasks, [key]: task } });
}
export function saveQuiz(userId: string, key: string, score: number, total: number) {
  const s = readJourney(userId);
  const old = s.quizzes[key];
  if (old && old.best / old.total >= score / total) return;
  writeJourney(userId, { ...s, quizzes: { ...s.quizzes, [key]: { best: score, total } } });
}
export const quizPassed = (q: SavedQuiz | undefined) => Boolean(q && q.total > 0 && q.best / q.total >= 0.8);

export type StageProof = { section: RoadmapSection; key: string; topicsDone: number; quiz: boolean; task: boolean };
export function stageProofs(userId: string, roadmap: PublicRoadmap): StageProof[] {
  const s = readJourney(userId);
  let statuses: Record<string, string> = {};
  try {
    statuses = JSON.parse(localStorage.getItem(`dn-roadmap:${roadmap.slug}`) ?? "{}") ?? {};
  } catch {}
  return roadmap.sections.map((section) => {
    const key = stageKey(roadmap.slug, section.id);
    return {
      section,
      key,
      topicsDone: section.topics.filter((t) => statuses[t.id] === "done").length,
      quiz: quizPassed(s.quizzes[key]),
      task: Boolean(s.tasks[key]?.passed),
    };
  });
}

export type JourneyStep = { id: string; title: string; bn: string; line: string; href: string; cta: string; done: boolean };
export type Journey = { steps: JourneyStep[]; next: JourneyStep | null; skill: string | null };

export function journeyOf(userId: string): Journey {
  const profile = mockStore.getLearnerProfile(userId);
  const coach = readCoach(userId);
  const career = getCareer(chosenCareerId(profile ?? null));
  const chosen = Boolean(career || profile?.goals.some((g) => g.startsWith("Field: ")) || profile?.targetDomain);
  const roadmap = chosen ? getPublicRoadmap(fieldOf(profile).slug) ?? null : null;
  const proofs = roadmap ? stageProofs(userId, roadmap) : [];
  // The stage to work on: the first one that isn't proven yet.
  const now = proofs.find((p) => !(p.quiz && p.task)) ?? null;
  const proven = proofs.filter((p) => p.quiz && p.task).length;
  const topics = roadmap?.sections.reduce((n, s) => n + s.topics.length, 0) ?? 0;
  const topicsDone = proofs.reduce((n, p) => n + p.topicsDone, 0);
  const planned = Boolean(coach.applied || localStorage.getItem(`dn-ai-plan-${userId}`));
  const stage = now ? `Stage ${proofs.indexOf(now) + 1}: ${now.section.title}` : "";
  const all = proofs.length > 0 && !now;

  const steps: JourneyStep[] = [
    { id: "talk", title: "Talk", bn: "কথা বলুন", line: "Tell the AI about yourself, in Bangla or English.", href: "/learner/coach", cta: "Talk to the AI coach", done: chosen || canBuild(coach.facts) },
    { id: "opportunities", title: "See your opportunities", bn: "সুযোগ দেখুন", line: "Careers, skills and free courses that fit you.", href: profile ? "/learner/opportunities" : "/learner/coach", cta: "See opportunities", done: chosen },
    { id: "choose", title: "Choose a career or skill", bn: "ক্যারিয়ার বা দক্ষতা বাছুন", line: chosen && roadmap ? `You chose ${career?.title ?? roadmap.title}.` : "The AI suggests. You decide.", href: "/learner/careers", cta: "Compare and choose", done: chosen },
    { id: "roadmap", title: "Get your roadmap", bn: "রোডম্যাপ নিন", line: roadmap ? `${roadmap.title}: ${topics} topics with free lessons.` : "What to learn, in order, with free lessons.", href: "/learner/roadmap", cta: "Open your roadmap", done: Boolean(roadmap) },
    { id: "plan", title: "Make your plan", bn: "পরিকল্পনা করুন", line: "Your next weeks, fitted to your time and device.", href: "/learner/plan", cta: "Make your plan", done: planned },
    { id: "learn", title: "Learn", bn: "শিখুন", line: roadmap ? `${topicsDone} of ${topics} topics done.${stage ? ` Now: ${stage}.` : ""}` : "Finish topics and your progress is tracked.", href: "/learner/roadmap", cta: "Continue learning", done: all || Boolean(now && now.topicsDone === now.section.topics.length) },
    { id: "quiz", title: "Check what you know", bn: "যাচাই করুন", line: roadmap ? `${proofs.filter((p) => p.quiz).length} of ${proofs.length} stage quizzes passed.` : "A short AI quiz for each stage.", href: now ? `/learner/assessments?stage=${now.section.id}#ai-quiz-title` : "/learner/assessments", cta: "Take the stage quiz", done: all || Boolean(now?.quiz) },
    { id: "task", title: "Do a real task", bn: "বাস্তব কাজ করুন", line: roadmap ? `${proofs.filter((p) => p.task).length} of ${proofs.length} tasks passed.` : "Make something, and the AI reviews it.", href: now ? `/learner/practice?stage=${now.section.id}` : "/learner/practice", cta: "Do the stage task", done: all || Boolean(now?.task) },
    { id: "skilled", title: "Skilled", bn: "দক্ষ", line: roadmap ? `${proven} of ${proofs.length} stages proven.` : "Pass every stage's quiz and task.", href: "/learner/practice", cta: "See your proof", done: all },
  ];
  return { steps, next: steps.find((s) => !s.done) ?? null, skill: roadmap?.title ?? null };
}
