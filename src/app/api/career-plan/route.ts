import { ApiError, Type } from "@google/genai";
import { GEMINI_MODEL, geminiClient, makeRateLimiter } from "@/lib/gemini";
import { getPublicRoadmap } from "@/lib/roadmaps";
import { cleanCustom } from "@/lib/roadmaps/custom";
import { buildTimeline, getCareer } from "@/lib/careers";

// AI career plan: the next 4 weeks of a learner's roadmap, day by day. The schedule itself (which
// topics and projects fall in which week) comes from buildTimeline, the same code as the Timeline
// page, so the AI cannot add or move topics. Gemini only turns those weeks into daily sessions
// fitted to the learner's hours, device, level and goal, with a weekly proof and one tip.
// POST { roadmap, career?, hoursPerWeek, fromWeek, level?, scope?, device? } → { status: "ok", plan }.

const limited = makeRateLimiter(10 * 60 * 1000, 24);
const WEEKS = 4;

const SCHEMA = {
  type: Type.OBJECT,
  properties: {
    summary: { type: Type.STRING, description: "Two sentences to the learner about these 4 weeks." },
    weeks: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          week: { type: Type.INTEGER },
          goal: { type: Type.STRING, description: "One sentence: what they can do by the end of the week." },
          sessions: {
            type: Type.ARRAY,
            description: "Study sessions for the week, at most 6, using only this week's topics and project.",
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.STRING, enum: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] },
                minutes: { type: Type.INTEGER },
                task: { type: Type.STRING, description: "One concrete thing to do, naming the topic." },
              },
              required: ["day", "minutes", "task"],
            },
          },
          proof: { type: Type.STRING, description: "What to have finished and saved to show at the end of the week." },
          tip: { type: Type.STRING, description: "One practical tip for this learner's situation." },
        },
        required: ["week", "goal", "sessions", "proof", "tip"],
      },
    },
    earningStep: { type: Type.STRING, description: "One honest, small step toward their goal (job, freelancing or business) they can take within these 4 weeks, or empty." },
  },
  required: ["summary", "weeks", "earningStep"],
};

const SYSTEM = `You are a study coach on DokkhoNagorik, a skills platform for young people in Bangladesh.
You get a learner's situation and the exact topics and projects scheduled for their next weeks. Write a realistic day-by-day plan for each week.
Rules: use only the topics and projects listed for that week; do not add new topics, courses, websites or tools beyond those named in the material. The week in Bangladesh starts on Saturday and Friday is usually a rest day. Total minutes per week should be close to the learner's hours a week. Fit tasks to their device (a phone-only learner cannot install desktop software). Be honest, never promise income or jobs, no hype, no exclamation marks. Plain English a Bangladeshi student understands.`;

const json = (status: number, body: unknown) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const DAYS = ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export async function POST(req: Request) {
  if (limited(req)) return json(429, { status: "busy", message: "You've made several plans in a short time. Try again in a few minutes." });
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return json(400, { status: "error", message: "The request couldn't be read." });
  }
  const roadmap = getPublicRoadmap(str(b.roadmap, 80)) ?? cleanCustom(b?.custom);
  if (!roadmap) return json(404, { status: "error", message: "That roadmap wasn't found." });
  const career = getCareer(str(b.career, 80));
  const hoursPerWeek = typeof b.hoursPerWeek === "number" ? Math.max(1, Math.min(60, Math.round(b.hoursPerWeek))) : 10;

  const { stages, totalWeeks } = buildTimeline(roadmap.sections, hoursPerWeek);
  const fromWeek = typeof b.fromWeek === "number" ? Math.max(1, Math.min(totalWeeks || 1, Math.round(b.fromWeek))) : 1;
  const toWeek = Math.min(totalWeeks, fromWeek + WEEKS - 1);
  const schedule = [];
  for (let w = fromWeek; w <= toWeek; w++) {
    const topics = stages.flatMap((s) =>
      s.topics
        .filter((t) => t.week === w)
        .map((t) => {
          const full = roadmap.sections.find((x) => x.id === s.id)?.topics.find((x) => x.id === t.id);
          return { stage: s.title, title: t.title, hours: t.hours, summary: full?.summary ?? "", readyWhen: full?.checks ?? [] };
        })
    );
    const projects = stages
      .filter((s) => s.project && w >= s.project.startWeek && w < s.project.startWeek + s.project.weeks)
      .map((s) => {
        const p = roadmap.sections.find((x) => x.id === s.id)?.project;
        return { title: p?.title ?? s.project!.title, brief: p?.brief ?? "", deliverables: p?.deliverables ?? [] };
      });
    schedule.push({ week: w, topics, projects });
  }
  if (!schedule.length) return json(400, { status: "error", message: "There are no weeks left to plan on this roadmap." });

  const ai = geminiClient(25_000);
  if (!ai) return json(200, { status: "off", message: "AI plans aren't switched on for this server yet." });

  const learner = {
    roadmap: roadmap.title,
    careerGoal: career?.title ?? null,
    hoursPerWeek,
    level: str(b.level, 20) || "unknown",
    goal: str(b.scope, 20) || "unknown",
    device: str(b.device, 20) || "unknown",
    tools: roadmap.tools ?? [],
    weekOfTotal: `${fromWeek} of ${totalWeeks}`,
  };

  try {
    const res = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [{ role: "user", parts: [{ text: JSON.stringify({ learner, schedule }) }] }],
      config: { systemInstruction: SYSTEM, responseMimeType: "application/json", responseSchema: SCHEMA, maxOutputTokens: 12288, temperature: 0.5, abortSignal: req.signal },
    });
    const p = JSON.parse(res.text ?? "") as {
      summary?: string;
      earningStep?: string;
      weeks?: { week?: number; goal?: string; proof?: string; tip?: string; sessions?: { day?: string; minutes?: number; task?: string }[] }[];
    };
    const weeks = schedule
      .map((s) => {
        const w = (p.weeks ?? []).find((x) => x.week === s.week);
        if (!w) return null;
        const sessions = (w.sessions ?? [])
          .filter((x) => x.day && DAYS.includes(x.day) && x.task)
          .slice(0, 7)
          .map((x) => ({ day: x.day!, minutes: Math.max(10, Math.min(300, Math.round(x.minutes ?? 60))), task: str(x.task, 300) }))
          .sort((a, c) => DAYS.indexOf(a.day) - DAYS.indexOf(c.day));
        return {
          week: s.week,
          topics: s.topics.map((t) => t.title),
          projects: s.projects.map((x) => x.title),
          goal: str(w.goal, 300),
          sessions,
          proof: str(w.proof, 300),
          tip: str(w.tip, 300),
        };
      })
      .filter((w): w is NonNullable<typeof w> => !!w && w.sessions.length > 0);
    if (!weeks.length || !p.summary) throw new Error("Empty plan");
    return json(200, {
      status: "ok",
      plan: { roadmap: roadmap.slug, career: career?.id ?? null, hoursPerWeek, fromWeek, totalWeeks, summary: str(p.summary, 600), earningStep: str(p.earningStep, 400), weeks, made: new Date().toISOString() },
    });
  } catch (error) {
    if (error instanceof ApiError && error.status === 429) return json(200, { status: "busy", message: "The AI is busy right now. Try again in a minute." });
    if (error instanceof ApiError && [400, 401, 403, 404].includes(error.status)) {
      console.error("Career plan setup error", error.status, error.message);
      return json(200, { status: "off", message: "AI plans aren't working on this server right now." });
    }
    console.error("Career plan error", error);
    return json(200, { status: "error", message: "The AI couldn't write your plan this time. Try again." });
  }
}
