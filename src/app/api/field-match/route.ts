import { ApiError, Type } from "@google/genai";
import { GEMINI_MODEL, geminiClient, makeRateLimiter } from "@/lib/gemini";
import { publicRoadmaps } from "@/lib/roadmaps";

// AI step of the learner survey: the learner describes themselves in their own words (Bangla or
// English) and Gemini picks up to three of OUR roadmaps that fit, with reasons. It can only choose
// slugs from the catalogue (enforced by the schema and checked again here), and it may suggest
// level, scope and weekly hours only when the learner actually said something about them.
// Responds { status: "ok", result } or { status: "off" | "busy" | "error", message }.

const limited = makeRateLimiter(10 * 60 * 1000, 30);
const SLUGS = publicRoadmaps.map((r) => r.slug);
const CATALOGUE = publicRoadmaps.map((r) => ({ slug: r.slug, title: r.title, group: r.group ?? "", audience: r.audience, summary: r.summary }));

const SCHEMA = {
  type: Type.OBJECT,
  properties: {
    picks: {
      type: Type.ARRAY,
      description: "Up to three roadmaps, best fit first.",
      items: {
        type: Type.OBJECT,
        properties: {
          slug: { type: Type.STRING, enum: SLUGS },
          why: { type: Type.STRING, description: "Why it fits this person, 1-2 sentences, quoting what they said." },
        },
        required: ["slug", "why"],
      },
    },
    level: { type: Type.STRING, enum: ["new", "basics", "built", "unknown"], description: "Only if they said how much they already know." },
    scope: { type: Type.STRING, enum: ["freelance", "job", "business", "unknown"], description: "Only if they said what they want to do with the skill." },
    hoursPerWeek: { type: Type.INTEGER, description: "Hours a week they can learn, only if stated; else 0." },
    note: { type: Type.STRING, description: "One short sentence to the learner, in the language they wrote in." },
  },
  required: ["picks", "level", "scope", "hoursPerWeek", "note"],
};

const SYSTEM = `You help young people in Bangladesh choose a digital skill on DokkhoNagorik.
You get what a learner wrote about themselves (Bangla, English or a mix), their survey basics, and the platform's roadmap catalogue.
Choose 1 to 3 roadmaps from the catalogue only that best fit what they enjoy, their situation, their device and time. Prefer realistic starts: if they only have a phone or little time, say so in the reason.
Write each "why" and the "note" in the language the learner used. Be honest and plain, never promise income or jobs, no hype, no exclamation marks.
Use "unknown" or 0 for level, scope and hours unless the learner clearly said it. If the text is empty, off-topic or abusive, return no picks and a polite note asking them to describe what they enjoy.`;

const str = (v: unknown, max = 120) => (typeof v === "string" ? v.slice(0, max) : "");
const json = (status: number, body: unknown) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  if (limited(req)) return json(429, { status: "busy", message: "Too many requests. Try again in a few minutes." });
  let body: { about?: unknown; ageRange?: unknown; education?: unknown; occupation?: unknown };
  try {
    body = await req.json();
  } catch {
    return json(400, { status: "error", message: "The request couldn't be read." });
  }
  const about = str(body.about, 1200).trim();
  if (about.length < 10) return json(400, { status: "error", message: "Write a little more about yourself first." });

  const ai = geminiClient();
  if (!ai) return json(200, { status: "off", message: "AI suggestions aren't switched on for this server yet." });

  const learner = { about, ageRange: str(body.ageRange, 40), education: str(body.education, 80), occupation: str(body.occupation, 80) };
  try {
    const res = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [{ role: "user", parts: [{ text: JSON.stringify({ learner, catalogue: CATALOGUE }) }] }],
      config: {
        systemInstruction: SYSTEM,
        responseMimeType: "application/json",
        responseSchema: SCHEMA,
        maxOutputTokens: 4096,
        temperature: 0.4,
        abortSignal: req.signal,
      },
    });
    const p = JSON.parse(res.text ?? "") as { picks?: { slug?: string; why?: string }[]; level?: string; scope?: string; hoursPerWeek?: number; note?: string };
    const seen = new Set<string>();
    const picks = (p.picks ?? [])
      .filter((x) => x.slug && SLUGS.includes(x.slug) && !seen.has(x.slug) && seen.add(x.slug))
      .slice(0, 3)
      .map((x) => ({ slug: x.slug!, why: str(x.why, 400) }));
    const level = ["new", "basics", "built"].includes(p.level ?? "") ? p.level : null;
    const scope = ["freelance", "job", "business"].includes(p.scope ?? "") ? p.scope : null;
    const hours = typeof p.hoursPerWeek === "number" && p.hoursPerWeek >= 1 && p.hoursPerWeek <= 80 ? Math.round(p.hoursPerWeek) : null;
    return json(200, { status: "ok", result: { picks, level, scope, hoursPerWeek: hours, note: str(p.note, 300) } });
  } catch (error) {
    if (error instanceof ApiError && error.status === 429) return json(200, { status: "busy", message: "The AI is busy right now. Try again in a minute." });
    if (error instanceof ApiError && [400, 401, 403, 404].includes(error.status)) {
      console.error("Field match setup error", error.status, error.message);
      return json(200, { status: "off", message: "AI suggestions aren't working on this server right now." });
    }
    console.error("Field match error", error);
    return json(200, { status: "error", message: "The AI couldn't suggest a skill right now. Try again in a minute." });
  }
}
