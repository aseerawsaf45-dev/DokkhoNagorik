// Server-only helpers shared by the AI routes. The key comes from GEMINI_API_KEY in .env.local
// (or a Cloudflare secret). It is a Google Cloud API key bound to the team's service account, so
// it runs in Vertex AI mode; AI Studio keys don't work with it. Set GEMINI_VERTEX=false only to go
// back to an AI Studio key. GEMINI_MODEL is optional.

import { GoogleGenAI, type GenerateContentParameters, type GenerateContentResponse } from "@google/genai";
import { firstAnswer } from "@/lib/aiFallback";

const vertex = process.env.GEMINI_VERTEX?.trim().toLowerCase() !== "false";

export const GEMINI_MODEL = process.env.GEMINI_MODEL?.trim() || (vertex ? "gemini-3-flash-preview" : "gemini-flash-latest");

/** Used in this order when GEMINI_MODEL is busy, slow or withdrawn. Both were checked with the team's key. */
const BACKUPS = (process.env.GEMINI_BACKUP_MODELS ?? (vertex ? "gemini-3.5-flash,gemini-3.5-flash-lite" : "")).split(",").map((m) => m.trim()).filter((m) => m && m !== GEMINI_MODEL);
const MODELS = [GEMINI_MODEL, ...BACKUPS];

// The smallest backup sometimes writes Bangla in English letters unless told not to.
const SCRIPT = "\nWhenever you write Bangla, use Bangla script (বাংলা অক্ষর), never Bangla words in English letters. Only names of software, tools and technical terms may stay in English.";
const forBackup = (s: NonNullable<GenerateContentParameters["config"]>["systemInstruction"]) => (typeof s === "string" ? s + SCRIPT : s);

type Client = {
  models: {
    generateContent(p: GenerateContentParameters): Promise<GenerateContentResponse>;
    generateContentStream(p: GenerateContentParameters): Promise<AsyncGenerator<GenerateContentResponse>>;
  };
};

/**
 * The AI, with backups (lib/aiFallback). `slowAfter`: how long this request may normally take, in
 * milliseconds, before a backup model is asked as well. Long pieces of writing need more.
 */
export function geminiClient(slowAfter = 10_000): Client | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  const ai = vertex ? new GoogleGenAI({ vertexai: true, apiKey }) : new GoogleGenAI({ apiKey });
  const ask = <T,>(p: GenerateContentParameters, start: (p: GenerateContentParameters) => Promise<T>) =>
    firstAnswer({ models: MODELS, slowAfter, signal: p.config?.abortSignal, start: (model, abortSignal) => start({ ...p, model, config: { ...p.config, abortSignal, ...(model !== GEMINI_MODEL && { systemInstruction: forBackup(p.config?.systemInstruction) }) } }) });
  return {
    models: {
      generateContent: (p) => ask(p, (q) => ai.models.generateContent(q)),
      // A stream counts as answered at its first piece; after that it stays with that model.
      generateContentStream: async (p) => {
        const { first, stream } = await ask(p, async (q) => {
          const stream = await ai.models.generateContentStream(q);
          return { first: await stream.next(), stream };
        });
        return (async function* () {
          if (first.done) return;
          yield first.value;
          yield* stream;
        })();
      },
    },
  };
}

/** Simple per-IP limiter, per server instance. Keep limits roomy: a class or an event shares one address. */
export function makeRateLimiter(windowMs: number, max: number) {
  const hits = new Map<string, number[]>();
  return (req: Request) => {
    const ip = req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const now = Date.now();
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
    recent.push(now);
    hits.set(ip, recent);
    if (hits.size > 5000) hits.clear(); // keep memory bounded
    return recent.length > max;
  };
}
