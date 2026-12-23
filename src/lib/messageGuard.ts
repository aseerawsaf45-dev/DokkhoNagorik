// Keeps AI-written messages honest before a person sends them to a client.
import { Type } from "@google/genai";
import { latin } from "@/lib/facts";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Second pass over the rewrite: the AI only lists what the learner never said, and the code swaps
// those exact words for blanks, so nothing else in the message can change.
export const ADDED_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    added: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          text: { type: Type.STRING, description: "The shortest run of words in the rewrite that holds the added detail, copied exactly. Never text already in square brackets." },
          kind: { type: Type.STRING, enum: ["fact", "wording"], description: "fact: the learner could be held to it, or it could be untrue. wording: only a way of saying something." },
          blank: { type: Type.STRING, description: "What the learner should fill in, 2 to 6 words, without brackets, such as: what is not included" },
        },
        required: ["text", "kind", "blank"],
      },
    },
  },
  required: ["added"],
};
export type Added = { text?: string; kind?: string; blank?: string }[];
/** Swaps each added fact for a blank. Returns null if one can't be found, since it would stay in the message. */
export const blankOut = (draft: string, added: Added) => {
  let out = draft;
  for (const x of added.filter((y) => y.kind === "fact")) {
    const text = str(x.text, 600);
    if (!text || /^\[[^\]]*\]$/.test(text)) continue;
    if (/[[\]]/.test(text) || !out.includes(text)) return null;
    const blank = `[${str(x.blank, 60).replace(/[[\]]/g, "") || "fill in"}]`;
    out = out
      .split(/(\[[^\]]*\])/)
      .map((part, i) => (i % 2 ? part : part.replaceAll(text, () => blank)))
      .join("");
  }
  return out;
};

/** Blanks out numbers (prices, dates, percentages) that neither the learner nor the task gave. */
export const maskNewNumbers = (message: string, source: string) => {
  const known = new Set(latin(source).match(/\d+/g) ?? []);
  const isNew = (n: string) => !known.has(latin(n));
  const NUM = /[\d০-৯]+(?:,[\d০-৯]+)*/g;
  return message
    .split("\n")
    .map((line) => {
      const list = line.match(/^\s*\d+[.)]\s/)?.[0] ?? ""; // list numbering isn't a fact
      const rest = line
        .slice(list.length)
        .replace(/\[[^\]]*\]/g, (b) => ((b.match(NUM) ?? []).some(isNew) ? "[fill in]" : b))
        .replace(NUM, (n) => (isNew(n) ? "[number]" : n));
      return list + rest;
    })
    .join("\n");
};
