// Server only: writes a roadmap for a goal our catalogue doesn't cover. The AI writes every topic for
// that goal and may point to one of our topics, whose checked lessons are then attached. The AI never
// supplies links: each topic also gets a search link we build, labelled as a search.
import { Type } from "@google/genai";
import { skillRoadmaps } from "@/lib/roadmaps/skills";
import { cleanCustom } from "@/lib/roadmaps/custom";
import type { PublicRoadmap, RoadmapTopic } from "@/lib/roadmaps/types";
import { topicSpeech } from "@/lib/speech";
import { signSpeech } from "@/lib/voiceProof";

const TOPICS = new Map<string, RoadmapTopic>(skillRoadmaps.flatMap((r) => r.sections.flatMap((s) => s.topics.map((t) => [t.id, t] as const))));
export const LIBRARY = skillRoadmaps.map((r) => `${r.title}: ${r.sections.flatMap((s) => s.topics.map((t) => `${t.id} = ${t.title}`)).join("; ")}`);

const S = (description: string) => ({ type: Type.STRING, description });
const L = (description: string, min: number, max: number) => ({ type: Type.ARRAY, minItems: String(min), maxItems: String(max), items: { type: Type.STRING }, description });
export const CUSTOM_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    why: S("In the language named by \"language\": 2 or 3 sentences to the learner on why this exact goal suits them, using only what they said. If their device or time limits it, say so kindly. Do not promise income."),
    summary: S("2 sentences: what they will learn and make, in order."),
    outcomes: L("What they can do at the end.", 3, 5),
    tools: L("Tools and equipment, cheapest workable option first. Only what fits their device.", 1, 6),
    stages: {
      type: Type.ARRAY, minItems: "3", maxItems: "4",
      items: {
        type: Type.OBJECT,
        properties: {
          title: S("2 to 5 words."),
          summary: S("One sentence."),
          topics: {
            type: Type.ARRAY, minItems: "3", maxItems: "4",
            items: {
              type: Type.OBJECT,
              properties: {
                libraryId: S("An id from the library, only if that topic's lessons teach the basic skill behind this one, such as editing on a phone. Otherwise empty."),
                sameSkill: { type: Type.BOOLEAN, description: "true only if a learner who opens the library topic's lessons would learn this very topic. A shared word is not enough: consent forms for people do not teach animal ethics." },
                title: S("2 to 6 words."),
                summary: S("One or two sentences: what it is and why it matters for this goal."),
                hours: { type: Type.INTEGER, description: "Study and practice hours, 3 to 8." },
                concepts: L("Key ideas.", 3, 5),
                checks: L("What they can do when ready. Concrete.", 2, 3),
                search: S("Best YouTube search words for a free lesson, in English, 3 to 7 words."),
              },
              required: ["title", "summary", "hours", "concepts", "checks", "search", "libraryId", "sameSkill"],
            },
          },
          project: {
            type: Type.OBJECT,
            properties: { title: S("Short title."), brief: S("1 or 2 sentences. Possible with their device, money and place."), deliverables: L("Finished things that can be shown as text or pictures.", 2, 3), weeks: { type: Type.INTEGER, description: "1 or 2." } },
            required: ["title", "brief", "deliverables", "weeks"],
          },
        },
        required: ["title", "summary", "topics", "project"],
      },
    },
  },
  required: ["why", "summary", "outcomes", "tools", "stages"],
};

export const CUSTOM_RULES = `Write a learning roadmap for exactly the goal given as "goal", for this one learner. The goal is their choice: do not swap it for a neighbouring one that is easier, faster or better paid.
- Order the stages from first steps to work they can show other people. The last stage covers finding an audience, clients or a job in that field, in Bangladesh and online.
- Fit their device, time, money, level and place. If the device limits the goal, plan honest ways to do it anyway and name the limit in a topic.
- Write every topic about this goal, not about a general field. For wildlife photography on a phone that means finding and approaching animals, working without a long zoom, fast movement and early light, not product shots or portraits. At least half of the topics must be things a general course would not teach.
- libraryId only adds our checked lessons to a topic you wrote. Most topics will have none. Use each id once.
- Include safety, law, consent and ethics where the field needs them, such as permits, wildlife, health or other people's privacy. Tell them to check the current official rule instead of stating one you are unsure of.
- Do not invent organisations, websites, courses, prices, laws, statistics or income. No links.
- Except "why", write everything in plain English that a Bangladeshi student understands. No hype, no exclamation marks.`;

type Raw = { why?: string; summary?: string; outcomes?: unknown; tools?: unknown; stages?: { title?: string; summary?: string; topics?: { libraryId?: string; sameSkill?: boolean; title?: string; summary?: string; hours?: number; concepts?: unknown; checks?: unknown; search?: string }[]; project?: { title?: string; brief?: string; deliverables?: unknown; weeks?: number } }[] };
export const customComplete = (v: Raw) => Boolean(v.why) && (v.stages?.length ?? 0) >= 3 && v.stages!.every((s) => (s.topics?.length ?? 0) >= 2 && Boolean(s.project?.title));

export function toRoadmap(raw: Raw, title: string, bangla: string): PublicRoadmap | null {
  const used = new Set<string>();
  const made = cleanCustom({
    slug: `my-${crypto.randomUUID().slice(0, 8)}`,
    title,
    bangla,
    summary: raw.summary,
    outcomes: raw.outcomes,
    tools: raw.tools,
    sections: (raw.stages ?? []).map((s, i) => ({
      id: `s${i + 1}`,
      title: s.title,
      summary: s.summary,
      topics: (s.topics ?? []).map((t, j) => {
        const match = t.sameSkill === true ? TOPICS.get((t.libraryId ?? "").trim()) : undefined;
        const ours = match && !used.has(match.id) ? match : undefined;
        if (ours) used.add(ours.id);
        const q = (t.search || `${title} ${t.title ?? ""}`).slice(0, 100);
        return {
          id: `s${i + 1}-t${j + 1}`,
          title: t.title,
          summary: t.summary,
          duration: `${Math.max(2, Math.min(10, Math.round(Number(t.hours) || 4)))} hours`,
          level: "core",
          concepts: t.concepts,
          checks: t.checks,
          resources: [...(ours?.resources ?? []).slice(0, 3), { title: `Search YouTube: ${q}`, url: `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`, kind: "Video" }],
        };
      }),
      project: s.project && { ...s.project, duration: s.project.weeks === 2 ? "2 weeks" : "1 week" },
    })),
  });
  // Cleaned twice, so the signed text is exactly what the browser will hold.
  const roadmap = cleanCustom(made);
  for (const t of roadmap?.sections.flatMap((s) => s.topics) ?? []) {
    const voice = signSpeech(topicSpeech(t));
    if (voice) t.voice = voice;
  }
  return roadmap;
}
