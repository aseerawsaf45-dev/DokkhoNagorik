import { ApiError, Type } from "@google/genai";
import { GEMINI_MODEL, geminiClient, makeRateLimiter } from "@/lib/gemini";
import { getPublicRoadmap } from "@/lib/roadmaps";
import { cleanCustom } from "@/lib/roadmaps/custom";

// AI practice quiz for one stage of one of OUR roadmaps. Two passes keep wrong answer keys out:
//  1. Gemini writes multiple-choice questions grounded only in that stage's topics (summary, key
//     ideas, "ready when" checks).
//  2. A separate call answers each question blind; any question where the two disagree is dropped.
// Practice only: no points toward exams or certificates.
// POST { roadmap, section, lang: "en" | "bn" } → { status: "ok", questions } or { status, message }.

const limited = makeRateLimiter(10 * 60 * 1000, 24);
const WANT = 5;

const GEN_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          options: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Exactly 4 options, one clearly correct." },
          answer: { type: Type.INTEGER, description: "Index 0-3 of the correct option." },
          explanation: { type: Type.STRING, description: "One sentence on why the answer is right." },
          topic: { type: Type.STRING, description: "Title of the topic the question tests." },
        },
        required: ["question", "options", "answer", "explanation", "topic"],
      },
    },
  },
  required: ["questions"],
};

const CHECK_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    answers: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          n: { type: Type.INTEGER },
          answer: { type: Type.INTEGER, description: "Index 0-3 of the single best option, or -1 if none or more than one is correct." },
        },
        required: ["n", "answer"],
      },
    },
  },
  required: ["answers"],
};

const genSystem = (lang: "en" | "bn", count: number) => `You write practice quizzes for DokkhoNagorik, a skills platform for young people in Bangladesh.
Write ${count} multiple-choice questions that test ONLY what the given roadmap stage teaches (its topics, key ideas and "ready when" checks). Do not test facts the material does not cover, prices, dates, version numbers or brand trivia.
Prefer practical, scenario questions ("You need to..., what do you do?") over definitions. Exactly 4 options each, one clearly correct, three plausible but wrong. Vary the position of the correct option. Spread questions across different topics.
${lang === "bn" ? "Write questions, options and explanations in clear, simple Bangla. Keep software and tool names and technical terms in English." : "Write in plain English a Bangladeshi student understands."}
No trick questions, no "all of the above", no exclamation marks.`;

const CHECK_SYSTEM = `You are checking a quiz. For each numbered question, choose the single best option index (0-3) using careful reasoning. If no option is correct, or more than one is equally correct, answer -1.`;

const json = (status: number, body: unknown) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

type Q = { question: string; options: string[]; answer: number; explanation: string; topic: string };

export async function POST(req: Request) {
  if (limited(req)) return json(429, { status: "busy", message: "You've made several quizzes in a short time. Try again in a few minutes." });
  let body: { custom?: unknown; roadmap?: unknown; section?: unknown; lang?: unknown };
  try {
    body = await req.json();
  } catch {
    return json(400, { status: "error", message: "The request couldn't be read." });
  }
  const roadmap = getPublicRoadmap(str(body.roadmap, 80)) ?? cleanCustom(body?.custom);
  const section = roadmap?.sections.find((s) => s.id === str(body.section, 80));
  if (!roadmap || !section) return json(404, { status: "error", message: "That roadmap stage wasn't found." });
  const lang = body.lang === "bn" ? "bn" : "en";

  const ai = geminiClient(20_000);
  if (!ai) return json(200, { status: "off", message: "AI quizzes aren't switched on for this server yet." });

  const material = {
    roadmap: roadmap.title,
    stage: section.title,
    stageSummary: section.summary,
    topics: section.topics.map((t) => ({ title: t.title, summary: t.summary, keyIdeas: t.concepts ?? [], readyWhen: t.checks ?? [] })),
  };

  try {
    // Pass 1: write a few extra so the check can drop some and still leave a full quiz.
    const gen = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [{ role: "user", parts: [{ text: JSON.stringify(material) }] }],
      config: { systemInstruction: genSystem(lang, WANT + 2), responseMimeType: "application/json", responseSchema: GEN_SCHEMA, maxOutputTokens: 8192, temperature: 0.8, abortSignal: req.signal },
    });
    const raw = (JSON.parse(gen.text ?? "") as { questions?: Partial<Q>[] }).questions ?? [];
    const shaped: Q[] = raw
      .map((q) => ({
        question: str(q.question, 400),
        options: Array.isArray(q.options) ? q.options.map((o) => str(o, 200)) : [],
        answer: typeof q.answer === "number" ? q.answer : -1,
        explanation: str(q.explanation, 400),
        topic: str(q.topic, 120),
      }))
      .filter(
        (q) =>
          q.question &&
          q.explanation &&
          q.options.length === 4 &&
          q.options.every(Boolean) &&
          new Set(q.options.map((o) => o.toLowerCase())).size === 4 &&
          q.answer >= 0 &&
          q.answer <= 3
      );
    if (!shaped.length) throw new Error("No usable questions");

    // Pass 2: answer blind (no key, no explanation); keep only questions where both agree.
    const check = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [{ role: "user", parts: [{ text: JSON.stringify(shaped.map((q, n) => ({ n, question: q.question, options: q.options }))) }] }],
      config: { systemInstruction: CHECK_SYSTEM, responseMimeType: "application/json", responseSchema: CHECK_SCHEMA, maxOutputTokens: 8192, temperature: 0, abortSignal: req.signal },
    });
    const verdict = new Map(((JSON.parse(check.text ?? "") as { answers?: { n: number; answer: number }[] }).answers ?? []).map((a) => [a.n, a.answer]));
    const kept = shaped.filter((q, n) => verdict.get(n) === q.answer).slice(0, WANT);
    if (kept.length < 3) throw new Error(`Only ${kept.length} questions passed the check`);

    return json(200, { status: "ok", questions: kept, written: shaped.length, passed: shaped.filter((q, n) => verdict.get(n) === q.answer).length });
  } catch (error) {
    if (error instanceof ApiError && error.status === 429) return json(200, { status: "busy", message: "The AI is busy right now. Try again in a minute." });
    if (error instanceof ApiError && [400, 401, 403, 404].includes(error.status)) {
      console.error("AI quiz setup error", error.status, error.message);
      return json(200, { status: "off", message: "AI quizzes aren't working on this server right now." });
    }
    console.error("AI quiz error", error);
    return json(200, { status: "error", message: "The AI couldn't write a good quiz this time. Try again." });
  }
}
