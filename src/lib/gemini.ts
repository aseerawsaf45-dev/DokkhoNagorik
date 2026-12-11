// Server-only helpers shared by the AI routes. The key comes from GEMINI_API_KEY in .env.local
// (free key from Google AI Studio). GEMINI_MODEL is optional; the default alias always points at
// Google's current Flash model, so it keeps working when models are renamed.

import { GoogleGenAI } from "@google/genai";

export const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-flash-latest";

export function geminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  return apiKey ? new GoogleGenAI({ apiKey }) : null;
}

/** Simple per-IP limiter, per server instance. */
export function makeRateLimiter(windowMs: number, max: number) {
  const hits = new Map<string, number[]>();
  return (req: Request) => {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const now = Date.now();
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
    recent.push(now);
    hits.set(ip, recent);
    if (hits.size > 5000) hits.clear(); // keep memory bounded
    return recent.length > max;
  };
}
