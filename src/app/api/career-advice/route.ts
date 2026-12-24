import { ApiError, Type } from "@google/genai";
import { GEMINI_MODEL, geminiClient, makeRateLimiter } from "@/lib/gemini";

// Personal career advice written by Gemini. The ranking itself comes from the transparent scoring in
// lib/careers.ts; the AI explains the top matches for this learner and suggests first steps.
// Responds { status: "ok", advice } or { status: "off" | "busy" | "error", message }.

const limited = makeRateLimiter(10 * 60 * 1000, 30);

type MatchIn = { id: string; title: string; field: string; kind: string; why: string; reasons: string[]; weeks: number };
type Body = {
  profile?: {
    ageRange?: string;
    educationLevel?: string;
    occupation?: string;
    interests?: string[];
    skills?: { name: string; level: string }[];
    goals?: string[];
    hoursPerWeek?: number;
  };
  matches?: MatchIn[];
};

const str = (v: unknown, max = 120) => (typeof v === "string" ? v.slice(0, max) : "");
const list = (v: unknown, n = 8) => (Array.isArray(v) ? v.slice(0, n).map((x) => str(x)).filter(Boolean) : []);

const SCHEMA = {
  type: Type.OBJECT,
  properties: {
    summary: { type: Type.STRING, description: "Two or three sentences to the learner about their direction." },
    careers: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          why: { type: Type.STRING, description: "Why this career fits this learner, 2 sentences." },
          watchOut: { type: Type.STRING, description: "One honest challenge to expect, 1 sentence." },
          firstSteps: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Three concrete first steps for the first two weeks." },
        },
        required: ["id", "why", "watchOut", "firstSteps"],
      },
    },
  },
  required: ["summary", "careers"],
};

const SYSTEM = `You are a career adviser on DokkhoNagorik, a learning platform for young people in Bangladesh who want digital careers.
You get a learner's survey answers and their top career matches, which were ranked by a simple scoring formula.
Write advice for this learner only, in plain English a Bangladeshi student understands. Be specific and practical, honest about difficulty, and never promise income or jobs.
Do not invent platform features. The platform offers: step-by-step roadmaps of free resources, a weekly quiz and two monthly exams for the Frontend, UI/UX, Backend, and Data and AI tracks, badges and level points, a verifiable certificate when both monthly exams average 7 or more out of 10, a portfolio, a project showcase with challenges, and an ATS-friendly CV.
First steps should be small and doable in two weeks at the learner's hours. No exclamation marks, no hype.`;

function json(status: number, body: unknown) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  if (limited(req)) return json(429, { status: "busy", message: "Too many requests. Try again in a few minutes." });

  let body: Body;
  try {
    body = await req.json();
  } catch {
    return json(400, { status: "error", message: "The request couldn't be read." });
  }
  const p = body.profile ?? {};
  const matches = (Array.isArray(body.matches) ? body.matches : []).slice(0, 3).map((m) => ({
    id: str(m?.id, 60),
    title: str(m?.title),
    field: str(m?.field, 40),
    kind: str(m?.kind, 20),
    why: str(m?.why, 300),
    reasons: list(m?.reasons, 5),
    weeks: typeof m?.weeks === "number" ? Math.round(m.weeks) : 0,
  }));
  if (!matches.length || matches.some((m) => !m.id)) return json(400, { status: "error", message: "No career matches were sent." });

  const ai = geminiClient(15_000);
  if (!ai) return json(200, { status: "off", message: "AI advice isn't switched on for this server yet." });

  const learner = {
    ageRange: str(p.ageRange, 40),
    education: str(p.educationLevel, 80),
    occupation: str(p.occupation, 80),
    interests: list(p.interests),
    skills: (Array.isArray(p.skills) ? p.skills : []).slice(0, 10).map((s) => `${str(s?.name, 60)} (${str(s?.level, 20)})`),
    goals: list(p.goals),
    hoursPerWeek: typeof p.hoursPerWeek === "number" ? Math.max(1, Math.min(80, Math.round(p.hoursPerWeek))) : 10,
  };

  try {
    const res = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [{ role: "user", parts: [{ text: JSON.stringify({ learner, topMatches: matches }) }] }],
      config: {
        systemInstruction: SYSTEM,
        responseMimeType: "application/json",
        responseSchema: SCHEMA,
        maxOutputTokens: 6144,
        temperature: 0.6,
        abortSignal: req.signal,
      },
    });
    const parsed = JSON.parse(res.text ?? "") as {
      summary?: string;
      careers?: { id?: string; why?: string; watchOut?: string; firstSteps?: string[] }[];
    };
    const known = new Set(matches.map((m) => m.id));
    const careers = (parsed.careers ?? [])
      .filter((c) => c.id && known.has(c.id))
      .map((c) => ({
        id: c.id!,
        why: str(c.why, 600),
        watchOut: str(c.watchOut, 400),
        firstSteps: (c.firstSteps ?? []).slice(0, 4).map((s) => str(s, 300)),
      }));
    if (!parsed.summary || !careers.length) throw new Error("Empty advice");
    return json(200, { status: "ok", advice: { summary: str(parsed.summary, 800), careers }, model: GEMINI_MODEL });
  } catch (error) {
    if (error instanceof ApiError && error.status === 429) {
      return json(200, { status: "busy", message: "The AI has hit its free usage limit for now. Try again in a minute." });
    }
    if (error instanceof ApiError && [400, 401, 403, 404].includes(error.status)) {
      console.error("Career advice setup error", error.status, error.message);
      return json(200, { status: "off", message: "AI advice isn't working on this server: check GEMINI_API_KEY and GEMINI_MODEL." });
    }
    console.error("Career advice error", error);
    return json(200, { status: "error", message: "The AI couldn't write advice right now. Try again in a minute." });
  }
}
