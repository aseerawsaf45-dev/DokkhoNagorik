// Server helpers shared by the two coach routes.
import { ApiError, type Content } from "@google/genai";
import { FACT_KEYS, type ChatMessage, type Facts } from "@/lib/coach";

export const json = (status: number, body: unknown) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
export const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
export const strs = (v: unknown, n: number, max: number) => (Array.isArray(v) ? v.map((x) => str(x, max)).filter(Boolean).slice(0, n) : []);

export function cleanFacts(v: unknown): Facts {
  const out: Facts = {};
  const o = (v ?? {}) as Record<string, unknown>;
  for (const k of FACT_KEYS) {
    const s = str(o[k], 400);
    if (s) out[k] = s;
  }
  return out;
}

const plainText = (s: string) => s.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim();

/** Keep only facts whose quote really appears in something the learner wrote, so the AI can't invent any. */
export function quotedFacts(v: unknown, messages: ChatMessage[]): Facts {
  const said = messages.filter((m) => m.role === "user").map((m) => plainText(m.content));
  const out: Record<string, string> = {};
  for (const f of Array.isArray(v) ? (v as Record<string, unknown>[]) : []) {
    const quote = plainText(str(f?.quote, 600));
    if (quote && said.some((s) => s.includes(quote))) out[str(f.key, 30)] = str(f.note, 400);
  }
  return cleanFacts(out);
}

export function cleanMessages(v: unknown): ChatMessage[] {
  if (!Array.isArray(v)) return [];
  return (v as Partial<ChatMessage>[])
    .slice(-60)
    .filter((m) => (m?.role === "user" || m?.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .map((m) => ({ role: m.role!, content: m.content!.trim().slice(0, 2000) }));
}

export function toContents(messages: ChatMessage[]): Content[] {
  const out: { role: string; text: string }[] = [];
  for (const m of messages) {
    const role = m.role === "assistant" ? "model" : "user";
    const last = out[out.length - 1];
    if (last?.role === role) last.text += `\n\n${m.content}`;
    else out.push({ role, text: m.content });
  }
  while (out.length && out[0].role !== "user") out.shift();
  return out.map((m) => ({ role: m.role, parts: [{ text: m.text }] }));
}

export function aiFailure(where: string, error: unknown) {
  if (error instanceof ApiError && error.status === 429) return json(200, { status: "busy", message: "The AI is busy right now. Try again in a minute." });
  console.error(`${where} error`, error instanceof ApiError ? `${error.status} ${error.message}` : error);
  if (error instanceof ApiError && [400, 401, 403, 404].includes(error.status)) return json(200, { status: "off", message: "The AI coach isn't working on this server right now." });
  return json(200, { status: "error", message: "The coach couldn't answer that time. Try again." });
}

/** Bangla script or Banglish means Bangla; otherwise English. Decided here because the AI got it wrong. */
export function languageOf(text: string): "Bangla" | "English" {
  if (/[\u0980-\u09FF]{3}/.test(text)) return "Bangla";
  const count = (re: RegExp) => (text.match(re) ?? []).length;
  const banglish = count(/\b(ami|amar|amake|kori|korte|korsi|korchi|kore|korbo|chai|parbo|pari|ache|ase|achi|nai|valo|bhalo|ar|theke|jonno|kintu|kaj|shikhte|dite|ekta|kono|porashona|pori)\b/gi);
  const english = count(/\b(i|i'm|the|my|am|is|are|and|to|want|have|for|of|in|with|but|can|don't|know|not|work|working)\b/gi);
  return banglish > english ? "Bangla" : "English";
}
