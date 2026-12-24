import { ApiError, Type } from "@google/genai";
import { GEMINI_MODEL, geminiClient, makeRateLimiter } from "@/lib/gemini";
import { getPublicRoadmap, type PublicRoadmap } from "@/lib/roadmaps";
import { cleanCustom } from "@/lib/roadmaps/custom";
import { edgeCache, explainCacheKey, explainMaterial, explainSpeech, rememberExplain } from "@/lib/explainCache";
import { signSpeech } from "@/lib/voiceProof";

// "Explain simply" for one topic of OUR roadmaps, in English or Bangla. Only catalogue topics are
// accepted, and the AI explains only what the topic's own text covers. Answers are cached at the
// edge per topic, language and topic text, so each one is written about once and then served fast.
// A learner's own AI-made roadmap is sent with POST { custom, topic, lang } and never cached.
// GET ?roadmap=&topic=&lang=en|bn → { status: "ok", explain } or { status, message }.

const limited = makeRateLimiter(10 * 60 * 1000, 60);

const SCHEMA = {
  type: Type.OBJECT,
  properties: {
    simple: { type: Type.STRING, description: "The idea in 3-5 short sentences, as if to a smart 16-year-old who has never heard of it." },
    example: { type: Type.STRING, description: "One everyday example from life in Bangladesh (a shop, a family, a phone, Dhaka traffic, a tea stall...) that makes the idea click." },
    terms: {
      type: Type.ARRAY,
      description: "Up to 4 key terms from the topic, each explained in one plain sentence.",
      items: { type: Type.OBJECT, properties: { term: { type: Type.STRING }, meaning: { type: Type.STRING } }, required: ["term", "meaning"] },
    },
    mistake: { type: Type.STRING, description: "One common beginner mistake and how to avoid it." },
    tryIt: { type: Type.STRING, description: "A 10-minute hands-on exercise using only free tools the topic mentions, or none." },
  },
  required: ["simple", "example", "terms", "mistake", "tryIt"],
};

const system = (lang: "en" | "bn") => `You are a patient teacher on DokkhoNagorik, a skills platform for young people in Bangladesh.
Explain one roadmap topic simply. Stay within what the topic's text covers; do not add facts you are unsure of, prices, dates or version numbers.
${lang === "bn" ? "Write in clear, simple, natural Bangla (not word-for-word translation). Keep software names, tool names and technical terms in English, and in 'terms' give the English term with its Bangla meaning." : "Write in plain English a Bangladeshi student understands. Short sentences."}
No hype, no exclamation marks.`;

const json = (status: number, body: unknown, cache = false) =>
  Response.json(body, { status, headers: { "Cache-Control": cache ? "public, max-age=604800" : "no-store" } });
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function GET(req: Request) {
  const url = new URL(req.url);
  const roadmap = getPublicRoadmap(url.searchParams.get("roadmap") ?? "");
  return explainTopic(req, roadmap, url.searchParams.get("topic"), url.searchParams.get("lang") === "bn" ? "bn" : "en", true);
}

export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as { custom?: unknown; topic?: unknown; lang?: unknown };
  return explainTopic(req, cleanCustom(b?.custom), str(b?.topic, 80), b?.lang === "bn" ? "bn" : "en", false);
}

async function explainTopic(req: Request, roadmap: PublicRoadmap | null, topicId: string | null, lang: "en" | "bn", shared: boolean) {
  const url = new URL(req.url);
  const topic = roadmap?.sections.flatMap((s) => s.topics).find((t) => t.id === topicId);
  if (!roadmap || !topic) return json(404, { status: "error", message: "That topic wasn't found." });

  const material = explainMaterial(roadmap, topic);
  const cacheKey = explainCacheKey(url.origin, roadmap, topic, lang);
  const cache = shared ? edgeCache() : undefined;
  const hit = await cache?.match(cacheKey).catch(() => undefined);
  if (hit) return new Response(hit.body, { status: 200, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

  if (limited(req)) return json(429, { status: "busy", message: "Too many requests. Try again in a few minutes." });
  const ai = geminiClient(15_000);
  if (!ai) return json(200, { status: "off", message: "AI explanations aren't switched on for this server yet." });

  try {
    const res = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [{ role: "user", parts: [{ text: JSON.stringify(material) }] }],
      config: { systemInstruction: system(lang), responseMimeType: "application/json", responseSchema: SCHEMA, maxOutputTokens: 8192, temperature: 0.4, abortSignal: req.signal },
    });
    const p = JSON.parse(res.text ?? "") as { simple?: string; example?: string; mistake?: string; tryIt?: string; terms?: { term?: string; meaning?: string }[] };
    const explain = {
      simple: str(p.simple, 1200),
      example: str(p.example, 600),
      terms: (p.terms ?? []).filter((t) => t.term && t.meaning).slice(0, 4).map((t) => ({ term: str(t.term, 80), meaning: str(t.meaning, 300) })),
      mistake: str(p.mistake, 500),
      tryIt: str(p.tryIt, 500),
    };
    if (!explain.simple) throw new Error("Empty explanation");
    // Explanations are kept for a week, so Bangla in English letters must never get in.
    if (lang === "bn" && (explain.simple.match(/[\u0980-\u09ff]/g)?.length ?? 0) < explain.simple.length * 0.4) throw new Error("Explanation isn't in Bangla script");
    if (shared) rememberExplain(cacheKey, explain);
    // The edge keeps it for a week; browsers always ask the server, so what a learner sees is the
    // same copy the Listen route checks selections against.
    await cache?.put(cacheKey, json(200, { status: "ok", explain, lang }, true)).catch(() => {});
    return json(200, { status: "ok", explain, lang, ...(!shared && { voice: signSpeech(explainSpeech(explain)) }) });
  } catch (error) {
    if (error instanceof ApiError && error.status === 429) return json(200, { status: "busy", message: "The AI is busy right now. Try again in a minute." });
    if (error instanceof ApiError && [400, 401, 403, 404].includes(error.status)) {
      console.error("Explain setup error", error.status, error.message);
      return json(200, { status: "off", message: "AI explanations aren't working on this server right now." });
    }
    console.error("Explain error", error);
    return json(200, { status: "error", message: "The AI couldn't explain this right now. Try again." });
  }
}
