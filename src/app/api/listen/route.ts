import { getPublicRoadmap } from "@/lib/roadmaps";
import { makeRateLimiter } from "@/lib/gemini";
import { textHash, topicSpeech } from "@/lib/speech";
import { explainCacheKey, explainSpeech, findExplain } from "@/lib/explainCache";
import { isSigned, longHash } from "@/lib/voiceProof";

// Reads a roadmap topic aloud with ElevenLabs. Only text from our own roadmaps, or text this server
// wrote and signed for a learner's own roadmap (lib/voiceProof), can be spoken, so
// nobody can use the site's ElevenLabs credits for their own text. Audio is cached (Cloudflare's
// edge cache plus the browser), so each topic is generated about once.
// Set ELEVENLABS_API_KEY in .env.local or as a Cloudflare secret. ELEVENLABS_VOICE_ID and
// ELEVENLABS_MODEL are optional.

const VOICE = process.env.ELEVENLABS_VOICE_ID?.trim() || "JBFqnCBsd6RMkjVDRZzb";
const MODEL = process.env.ELEVENLABS_MODEL?.trim() || "eleven_flash_v2_5";
const rateLimited = makeRateLimiter(10 * 60 * 1000, 40); // per IP, per server instance

function plain(status: number, message: string) {
  return new Response(message, { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}

const edgeCache = () => (globalThis as unknown as { caches?: { default?: { match(r: Request): Promise<Response | undefined>; put(r: Request, res: Response): Promise<void> } } }).caches?.default ?? null;
// Bangla needs ElevenLabs v3: the faster models mispronounce it (checked by transcribing their audio back).
const BANGLA_MODEL = "eleven_v3";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const roadmap = getPublicRoadmap(url.searchParams.get("roadmap") ?? "");
  const topic = roadmap?.sections.flatMap((s) => s.topics).find((t) => t.id === url.searchParams.get("topic"));
  if (!roadmap || !topic) return plain(404, "That topic doesn't exist.");

  const key = process.env.ELEVENLABS_API_KEY?.trim();
  if (!key) return plain(503, "Audio isn't set up on this server.");

  const text = topicSpeech(topic);
  const cacheKey = new Request(`${url.origin}/api/listen/${roadmap.slug}/${topic.id}/${textHash(text + VOICE + MODEL)}.mp3`);
  const cache = edgeCache();
  const hit = await cache?.match(cacheKey).catch(() => undefined);
  if (hit) return hit;

  if (rateLimited(req)) return plain(429, "You've played a lot of audio in a short time. Try again in a few minutes.");
  return speak(key, text, MODEL, cacheKey);
}

async function speak(key: string, text: string, model: string, cacheKey: Request) {
  const cache = edgeCache();
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_64`, {
    method: "POST",
    headers: { "xi-api-key": key, "Content-Type": "application/json", Accept: "audio/mpeg" },
    body: JSON.stringify({ text, model_id: model }),
  }).catch(() => null);

  if (!res?.ok) {
    console.error("ElevenLabs failed", res?.status, (await res?.text().catch(() => ""))?.slice(0, 300));
    return plain(502, "Audio couldn't be made right now.");
  }

  const audio = new Response(await res.arrayBuffer(), {
    headers: { "Content-Type": "audio/mpeg", "Cache-Control": "public, max-age=2592000, immutable" },
  });
  await cache?.put(cacheKey, audio.clone()).catch(() => {});
  return audio;
}

const norm = (s: string) => s.replace(/\s+/g, " ").trim();

/**
 * POST { roadmap, topic, lang, text }: reads part of a topic's AI explanation (or its own text)
 * aloud. The text must appear in that explanation as the server stored it, so the voice can't be
 * used for anything else. For a learner's own roadmap, send proofs [{ text, voice }] instead: the
 * text must appear in something this server signed.
 */
export async function POST(req: Request) {
  let b: { roadmap?: unknown; topic?: unknown; lang?: unknown; text?: unknown; proofs?: unknown };
  try {
    b = await req.json();
  } catch {
    return plain(400, "The request couldn't be read.");
  }
  const proofs = Array.isArray(b.proofs) ? (b.proofs.slice(0, 3) as { text?: unknown; voice?: unknown }[]) : null;
  const roadmap = proofs ? null : getPublicRoadmap(typeof b.roadmap === "string" ? b.roadmap : "");
  const topic = roadmap?.sections.flatMap((s) => s.topics).find((t) => t.id === b.topic);
  if (!proofs && (!roadmap || !topic)) return plain(404, "That topic doesn't exist.");
  const lang = b.lang === "bn" ? "bn" : "en";
  // A selection can span several blocks; drop the small headings and keep the lines to read.
  const LABELS = new Set(["Example", "Common mistake", "Try it in 10 minutes", "উদাহরণ", "সাধারণ ভুল", "১০ মিনিটে চেষ্টা করো"]);
  const parts = (typeof b.text === "string" ? b.text : "").split(/\n+/).map(norm).filter((l) => l && !LABELS.has(l));
  const text = parts.join("\n").slice(0, 3000);
  if (text.length < 2) return plain(400, "Select some text first.");

  const key = process.env.ELEVENLABS_API_KEY?.trim();
  if (!key) return plain(503, "Audio isn't set up on this server.");

  const url = new URL(req.url);
  let ours: string[] = [];
  if (roadmap && topic) {
    const explain = await findExplain(explainCacheKey(url.origin, roadmap, topic, lang));
    ours = [explain ? explainSpeech(explain) : "", topicSpeech(topic)];
  } else {
    ours = (proofs ?? []).flatMap((p) => (typeof p?.text === "string" && typeof p.voice === "string" && p.text.length < 12_000 && isSigned(p.text, p.voice) ? [p.text] : []));
  }
  const allowed = norm(ours.join(" "));
  if (!parts.every((l) => allowed.includes(l))) return plain(403, "Only text from this lesson can be read aloud.");

  const model = lang === "bn" ? BANGLA_MODEL : MODEL;
  const cacheKey = new Request(`${url.origin}/api/listen/said/${roadmap && topic ? `${roadmap.slug}/${topic.id}/${textHash(text + VOICE + model)}` : `own/${longHash(text + VOICE + model)}`}.mp3`);
  const hit = await edgeCache()?.match(cacheKey).catch(() => undefined);
  if (hit) return hit;
  if (rateLimited(req)) return plain(429, "You've played a lot of audio in a short time. Try again in a few minutes.");
  return speak(key, text, model, cacheKey);
}
