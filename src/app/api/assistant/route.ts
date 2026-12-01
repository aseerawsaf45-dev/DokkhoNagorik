import { ApiError, FinishReason, GoogleGenAI, type Content } from "@google/genai";
import { ASSISTANT_SYSTEM_PROMPT } from "@/lib/assistantPrompt";

// Streams the assistant's reply as plain text, using Google Gemini.
// Set GEMINI_API_KEY in .env.local (free key from Google AI Studio). Optionally set GEMINI_MODEL.
// The client keeps the conversation and sends it each turn.

const MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";
const MAX_TURNS = 24; // messages kept from the end of the conversation
const MAX_CHARS = 6000; // per message
const RATE_LIMIT = { windowMs: 10 * 60 * 1000, max: 30 }; // per IP, per server instance

const NOT_SET_UP = "The assistant isn't set up on this server yet: add GEMINI_API_KEY to .env.local and restart the server.";

const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > RATE_LIMIT.max;
}

type IncomingMessage = { role?: unknown; content?: unknown };

/** Validate the client's history into alternating user/model turns that end with the user. */
function toContents(input: unknown): Content[] | null {
  if (!Array.isArray(input) || input.length === 0) return null;
  const cleaned: { role: "user" | "model"; text: string }[] = [];
  for (const m of input.slice(-MAX_TURNS) as IncomingMessage[]) {
    if ((m.role !== "user" && m.role !== "assistant") || typeof m.content !== "string") return null;
    const text = m.content.trim().slice(0, MAX_CHARS);
    if (!text) continue;
    const role = m.role === "assistant" ? "model" : "user";
    const last = cleaned[cleaned.length - 1];
    if (last && last.role === role) last.text += `\n\n${text}`;
    else cleaned.push({ role, text });
  }
  while (cleaned.length && cleaned[0].role !== "user") cleaned.shift();
  if (!cleaned.length || cleaned[cleaned.length - 1].role !== "user") return null;
  return cleaned.map((m) => ({ role: m.role, parts: [{ text: m.text }] }));
}

function plain(status: number, message: string) {
  return new Response(message, { status, headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return plain(429, "You've sent a lot of questions in a short time. Wait a few minutes and try again.");
  }

  let body: { messages?: unknown };
  try {
    body = await req.json();
  } catch {
    return plain(400, "The request couldn't be read. Refresh the page and try again.");
  }
  const contents = toContents(body.messages);
  if (!contents) return plain(400, "Type a question to get started.");

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return plain(200, NOT_SET_UP);

  const ai = new GoogleGenAI({ apiKey });
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sentText = false;
      let finish: FinishReason | undefined;
      try {
        const response = await ai.models.generateContentStream({
          model: MODEL,
          contents,
          config: {
            systemInstruction: ASSISTANT_SYSTEM_PROMPT,
            maxOutputTokens: 8192,
            abortSignal: req.signal,
          },
        });

        for await (const chunk of response) {
          const text = chunk.text;
          if (text) {
            sentText = true;
            controller.enqueue(encoder.encode(text));
          }
          finish = chunk.candidates?.[0]?.finishReason ?? finish;
        }

        if (
          finish === FinishReason.SAFETY ||
          finish === FinishReason.PROHIBITED_CONTENT ||
          finish === FinishReason.BLOCKLIST
        ) {
          controller.enqueue(
            encoder.encode(
              `${sentText ? "\n\n" : ""}I can't help with that one. Ask me about learning, freelancing, pricing or hiring and I'll do my best.`
            )
          );
        } else if (finish === FinishReason.MAX_TOKENS) {
          controller.enqueue(encoder.encode("\n\n(The answer was cut off. Ask me to continue.)"));
        } else if (!sentText) {
          controller.enqueue(encoder.encode("No answer came back. Try asking again."));
        }
        controller.close();
      } catch (error) {
        if (req.signal.aborted) {
          controller.close();
          return;
        }
        let message = "The assistant is unavailable right now. Try again in a minute.";
        if (error instanceof ApiError) {
          if (error.status === 400 || error.status === 401 || error.status === 403) {
            message = NOT_SET_UP.replace("add GEMINI_API_KEY", "check GEMINI_API_KEY and GEMINI_MODEL in");
            console.error("Assistant setup error", error.status, error.message);
          } else if (error.status === 429) {
            message = "The assistant has hit its usage limit for now. Try again in a minute.";
          } else {
            console.error("Assistant API error", error.status, error.message);
          }
        } else {
          console.error("Assistant error", error);
        }
        controller.enqueue(encoder.encode(`${sentText ? "\n\n" : ""}${message}`));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
