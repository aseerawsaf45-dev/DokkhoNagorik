import { getPublicRoadmap } from "@/lib/roadmaps";
import { makeRateLimiter } from "@/lib/gemini";
import { textHash, topicSpeech } from "@/lib/speech";

// Reads a roadmap topic aloud with ElevenLabs. Only text from our own roadmaps can be spoken, so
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

type EdgeCache = { match(r: Request): Promise<Response | undefined>; put(r: Request, res: Response): Promise<void> };
const edgeCache = (): EdgeCache | null =>
  (globalThis as unknown as { caches?: { default?: EdgeCache } }).caches?.default ?? null;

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

  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_64`, {
    method: "POST",
    headers: { "xi-api-key": key, "Content-Type": "application/json", Accept: "audio/mpeg" },
    body: JSON.stringify({ text, model_id: MODEL }),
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
