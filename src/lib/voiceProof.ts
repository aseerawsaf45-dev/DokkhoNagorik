// Server only. A learner's own roadmap isn't stored on the server, so /api/listen can't look its text
// up. Instead the server signs the text it wrote, and later reads aloud only text with its signature.
// That keeps the ElevenLabs credits for our lessons, not for whatever someone types.
import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export function signSpeech(text: string): string {
  const key = process.env.ELEVENLABS_API_KEY?.trim();
  return key ? createHmac("sha256", `dokkho-voice:${key}`).update(text).digest("hex").slice(0, 32) : "";
}

export function isSigned(text: string, proof: string): boolean {
  const real = signSpeech(text);
  return real.length === 32 && proof.length === 32 && timingSafeEqual(Buffer.from(real), Buffer.from(proof.replace(/[^a-f0-9]/g, "0")));
}

export const longHash = (text: string) => createHash("sha256").update(text).digest("hex");
