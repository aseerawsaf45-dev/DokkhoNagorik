// Records the client lines and sample answers of Talk to clients with ElevenLabs into
// public/audio/talk. Run again after editing those lines; finished recordings are skipped:
//   node --env-file=.env.local scripts/talk-voices.mjs
import { build } from "esbuild";
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";

const { outputFiles } = await build({ entryPoints: ["src/lib/speaking.ts"], bundle: true, format: "esm", platform: "node", write: false, alias: { "@": "./src" } });
const { SPEAKING_TASKS, talkAudio } = await import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString("base64")}`);

// Clients on the marketplaces sound different, so their accents vary: British, American, Australian.
const CLIENTS = ["Xb7hH8MSUJpSbSDYk0k2", "cjVigY5qzO86Huf0OWal", "IKne3meq5aSn9XLyUdCD", "XrExE9yKIg1WjnnlVkGX", "onwK4e9ZLuTAKqWW03F9", "FGY2WhTYpPnrIDTdsKH5"];
const LEARNER = "EXAVITQu4vr4xnSDxMaL";
const DIR = "public/audio/talk";
mkdirSync(DIR, { recursive: true });

const jobs = SPEAKING_TASKS.flatMap((t, i) => [
  ...(t.prompt ? [{ text: t.prompt.text, file: talkAudio(t.id, "client", t.prompt.text), voice: CLIENTS[i % CLIENTS.length] }] : []),
  { text: t.example, file: talkAudio(t.id, "example", t.example), voice: LEARNER },
]);
let credits = 0;
const todo = jobs.filter((j) => !existsSync(`public${j.file}`));
const worker = async () => {
  for (let j = todo.shift(); j; j = todo.shift()) {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${j.voice}?output_format=mp3_44100_64`, {
      method: "POST",
      headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY.trim(), "Content-Type": "application/json" },
      body: JSON.stringify({ text: j.text, model_id: "eleven_multilingual_v2" }),
    });
    if (!r.ok) throw new Error(`${j.file}: ${r.status} ${(await r.text()).slice(0, 200)}`);
    credits += Number(r.headers.get("character-cost") ?? 0);
    writeFileSync(`public${j.file}`, Buffer.from(await r.arrayBuffer()));
  }
};
await Promise.all([worker(), worker()]);
const wanted = new Set(jobs.map((j) => j.file.split("/").pop()));
const old = readdirSync(DIR).filter((f) => !wanted.has(f));
console.log(`${jobs.length} recordings ready, ${credits} credits used.${old.length ? ` No longer used: ${old.join(", ")}` : ""}`);
