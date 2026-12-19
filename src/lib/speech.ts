// What the "Listen" button reads for a roadmap topic. Shared by the server route and the
// browser fallback so both say the same thing.

import type { RoadmapTopic } from "@/lib/roadmaps";

const sentence = (s: string) => {
  const t = s.trim();
  return /[.!?]$/.test(t) ? t : `${t}.`;
};

export function topicSpeech(topic: RoadmapTopic): string {
  const parts = [sentence(topic.title), sentence(topic.summary)];
  if (topic.concepts?.length) parts.push(`Key ideas: ${topic.concepts.join(", ")}.`);
  if (topic.checks?.length) parts.push(`You're ready when you can: ${topic.checks.map(sentence).join(" ")}`);
  return parts.join(" ");
}

/** Short, stable hash so a changed topic gets fresh audio instead of a stale cached copy. */
export function textHash(text: string): string {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}
