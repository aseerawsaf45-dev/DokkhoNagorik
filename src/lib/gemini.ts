// Server-only helpers shared by the AI routes. The key comes from GEMINI_API_KEY in .env.local
// (or a Cloudflare secret). It is a Google Cloud API key bound to the team's service account, so
// it runs in Vertex AI mode; AI Studio keys don't work with it. Set GEMINI_VERTEX=false only to go
// back to an AI Studio key. GEMINI_MODEL is optional.

import { GoogleGenAI } from "@google/genai";

const vertex = process.env.GEMINI_VERTEX?.trim().toLowerCase() !== "false";

export const GEMINI_MODEL = process.env.GEMINI_MODEL?.trim() || (vertex ? "gemini-3-flash-preview" : "gemini-flash-latest");

export function geminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return vertex ? new GoogleGenAI({ vertexai: true, apiKey }) : new GoogleGenAI({ apiKey });
}

/** Simple per-IP limiter, per server instance. */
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
