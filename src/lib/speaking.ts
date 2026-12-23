// Talking to clients: the spoken English of freelance work, not exam English. Short situations from
// client calls that the learner answers out loud. Simple words are fine; being understood is the goal. The AI (/api/speaking)
// writes down what it heard and checks it against each task's own points. Recordings are never
// stored by us; only the written-down words and the feedback are saved, privately, with the account.

import { COACH_EVENT } from "@/lib/coach";
import { textHash } from "@/lib/speech";

export type SpeakingTask = {
  id: string;
  title: string;
  bn: string;
  /** Roadmap topics (any roadmap) this task practises. */
  topics: string[];
  situation: string;
  /** What the other person says first, when there is someone to answer. */
  prompt?: { from: string; text: string };
  /** What the answer must do. The AI checks each one. */
  points: string[];
  phrases: string[];
  example: string;
  /** Rough length in seconds. */
  seconds: [number, number];
};

export type SpeakingStage = { id: string; title: string; bn: string; line: string; tasks: SpeakingTask[] };

export const SPEAKING_STAGES: SpeakingStage[] = [
  {
    id: "start",
    title: "Win the client's trust",
    bn: "ক্লায়েন্টের আস্থা অর্জন",
    line: "Say who you are and what you can do, in simple words.",
    tasks: [
      {
        id: "introduce",
        title: "Say who you are",
        bn: "নিজের পরিচয় দিন",
        topics: ["ew-calls", "ew-pronunciation", "ew-interview"],
        situation: "You join a video call with a new client. Introduce yourself in under a minute. Use your real skill, even if you're still learning it.",
        prompt: { from: "Client", text: "Hi, nice to meet you. Could you tell me a little about yourself?" },
        points: ["Greets the client", "Says your name and what you do or are learning", "Mentions one thing you have made or practised", "Ends by passing the talk back, such as with a question"],
        phrases: ["Nice to meet you too.", "I'm learning…", "Recently I made…", "Could you tell me about your project?"],
        example: "Hi, nice to meet you too. I'm Tania, and I'm from Khulna. I'm learning graphic design, mostly logos and social media posts. Recently I made a set of posts for my cousin's bakery. Could you tell me a little about your project?",
        seconds: [15, 45],
      },
      {
        id: "explain-work",
        title: "Explain one piece of your work",
        bn: "নিজের একটি কাজ বুঝিয়ে বলুন",
        topics: ["ew-interview"],
        situation: "The client is looking at one piece of your work. Practice work is fine: just say it's practice.",
        prompt: { from: "Client", text: "This looks interesting. What did you do here, and why?" },
        points: ["Says what the work is", "Says who it was for, or that it was practice", "Explains one choice you made and the reason", "Is easy to follow from start to end"],
        phrases: ["This is a practice project for…", "The problem was…", "I chose… because…", "If I did it again, I would…"],
        example: "This is a practice project for a small tea shop. The old menu was hard to read, so I used bigger text and fewer colours. I chose green because the shop sells local tea. If I did it again, I'd add photos.",
        seconds: [20, 60],
      },
    ],
  },
  {
    id: "calls",
    title: "On a client call",
    bn: "ক্লায়েন্টের সঙ্গে কলে",
    line: "Ask, update and answer clearly when there's no time to look words up.",
    tasks: [
      {
        id: "ask-again",
        title: "Ask someone to repeat",
        bn: "আবার বলতে অনুরোধ করুন",
        topics: ["ew-calls", "ew-listening"],
        situation: "The client spoke fast and you missed the date. Ask politely, then check what you did understand.",
        prompt: { from: "Client", text: "So we need the banner first, and the rest by the, uh, end of the week after next, okay?" },
        points: ["Says politely that you missed something", "Says exactly what you want repeated", "Repeats back the part you understood"],
        phrases: ["Sorry, I didn't catch the date.", "Could you say that once more, please?", "So the banner comes first. Is that right?"],
        example: "Sorry, I didn't catch the date. Could you say it once more, please? I understood that you need the banner first. Is that right?",
        seconds: [8, 30],
      },
      {
        id: "call-update",
        title: "Give a quick update",
        bn: "কাজের আপডেট দিন",
        topics: ["ew-calls"],
        situation: "You're making five social media posts. Three are finished, and you need the client's logo file to finish the other two.",
        prompt: { from: "Client", text: "Hi! How is the work going?" },
        points: ["Says what is finished", "Says what is left", "Asks for the logo file", "Says what happens next"],
        phrases: ["It's going well.", "Three posts are ready.", "To finish the other two, I need…", "Once I have it, I'll…"],
        example: "Hi! It's going well. Three posts are ready, and two are left. To finish them, I need your logo file. Could you send it today? Once I have it, I'll finish the last two and send you everything together.",
        seconds: [12, 40],
      },
      {
        id: "say-late",
        title: "Say the work will be late",
        bn: "দেরি হবে বলুন",
        topics: ["ew-calls"],
        situation: "You promised a video for Thursday, but you need until Saturday. Tell the client on the call.",
        prompt: { from: "Client", text: "We're still good for Thursday, right?" },
        points: ["Says clearly that Thursday isn't possible", "Apologises once", "Gives a short reason", "Gives the new day"],
        phrases: ["I'm sorry, I need two more days.", "The editing is taking longer than I planned.", "You'll have it on Saturday."],
        example: "I'm sorry, but I need two more days. The editing is taking longer than I planned, and I want to check the sound properly. You'll have the video on Saturday. Does that work for you?",
        seconds: [10, 40],
      },
      {
        id: "talk-price",
        title: "Answer a question about price",
        bn: "দামের প্রশ্নের উত্তর দিন",
        topics: ["ew-calls"],
        situation: "You asked for 8,000 taka to design a menu. Stay polite. Keep your price, or lower it by doing less work.",
        prompt: { from: "Client", text: "Eight thousand is a bit high for me. Can you do it for less?" },
        points: ["Stays polite", "Says what the price includes", "Offers a real choice, such as less work for less money", "Ends with a question"],
        phrases: ["I understand.", "The price covers…", "If you need a lower price, I could…", "Which would you prefer?"],
        example: "I understand. The price covers the full menu, both sides, and two rounds of changes. If you need a lower price, I could design just one side for five thousand. Which would you prefer?",
        seconds: [12, 45],
      },
    ],
  },
  {
    id: "changes",
    title: "Changes, limits and the next job",
    bn: "পরিবর্তন, সীমা ও পরের কাজ",
    line: "Keep a client happy without working for free.",
    tasks: [
      {
        id: "unclear-feedback",
        title: "Ask what they want changed",
        bn: "কী বদলাতে চান জেনে নিন",
        topics: ["ew-calls"],
        situation: "The client doesn't like your logo but hasn't said why. Stay calm and find out what to change.",
        prompt: { from: "Client", text: "Hmm, I don't really like it. Can you make it better?" },
        points: ["Stays calm and polite", "Asks what exactly they don't like", "Gives them something easy to choose from, such as colour, shape or text", "Says what you will do next"],
        phrases: ["Thanks for telling me.", "Which part doesn't feel right to you?", "Is it the colour, the shape or the text?", "I'll send you a new version by…"],
        example: "Thanks for telling me. Which part doesn't feel right to you? Is it the colour, the shape or the text? If you have a logo you like, please send it to me. Then I'll make a new version for you.",
        seconds: [10, 40],
      },
      {
        id: "extra-work-call",
        title: "Say that extra work costs extra",
        bn: "বাড়তি কাজের বাড়তি দাম বলুন",
        topics: ["ew-calls"],
        situation: "You agreed on five posts. Now the client wants three more for the same price. Say yes to the work, but not for free.",
        prompt: { from: "Client", text: "Oh, and can you add three more posts? It's quick for you, right?" },
        points: ["Stays friendly", "Says the agreement was for five posts", "Says the three extra posts cost more", "Asks if they want to go ahead"],
        phrases: ["I'd be happy to.", "We agreed on five posts.", "The three extra posts would cost…", "Shall I go ahead?"],
        example: "I'd be happy to make them. We agreed on five posts, so the three extra ones would cost a little more. I can send you the price today. Shall I go ahead?",
        seconds: [10, 40],
      },
      {
        id: "next-job",
        title: "Finish well and ask for the next job",
        bn: "ভালোভাবে শেষ করুন, পরের কাজ চান",
        topics: ["ew-calls"],
        situation: "The client is happy with the finished work. Thank them, ask for a review, and tell them you're free for more work.",
        prompt: { from: "Client", text: "This is great, thank you! I'm very happy with it." },
        points: ["Thanks the client", "Asks politely for a review", "Says you're available for more work"],
        phrases: ["I'm glad you like it.", "Could you leave a short review?", "If you need anything else, …"],
        example: "I'm glad you like it, and thank you for the clear feedback. Could you leave a short review when you have a minute? It really helps me. And if you need more designs, I'm free from next week.",
        seconds: [10, 35],
      },
    ],
  },
];

export const SPEAKING_TASKS = SPEAKING_STAGES.flatMap((s) => s.tasks);
export const getSpeakingTask = (id: string) => SPEAKING_TASKS.find((t) => t.id === id);
export const speakingTasksFor = (topicId: string) => SPEAKING_TASKS.filter((t) => t.topics.includes(topicId));

/**
 * The recorded ElevenLabs voice for a line, made by scripts/talk-voices.mjs and shipped with the site.
 * The name holds a hash of the words: after an edit the old file no longer matches, and the device's
 * own voice reads the line until the script is run again.
 */
export const talkAudio = (id: string, part: "client" | "example", text: string) => `/audio/talk/${id}-${part}-${textHash(text)}.mp3`;

export const MIN_SECONDS = 3;
export const MAX_SECONDS = 90;
/** Base64 characters. 90 seconds at the 32 kbps we ask for is about 0.5 million; some phones record larger. */
export const MAX_AUDIO = 4_000_000;

export type SpeakingVerdict = "ready" | "close" | "again";
export const SPEAKING_VERDICT: Record<SpeakingVerdict, { title: string; bn: string }> = {
  ready: { title: "Clear and complete", bn: "পরিষ্কার ও সম্পূর্ণ হয়েছে" },
  close: { title: "Nearly there", bn: "আর একটু ঠিক করলেই হবে" },
  again: { title: "Say it once more", bn: "আরেকবার বলুন" },
};
export type SpeakingFeedback = {
  verdict: SpeakingVerdict;
  /** What the AI heard. */
  heard: string;
  good: string;
  points: { text: string; met: boolean; note: string }[];
  fixes: { wrong: string; better: string; why: string }[];
  /** Words from `heard` that were hard to make out. */
  unclear: string[];
  next: string;
  /** Words a minute, worked out from the recording's length. */
  pace: number;
  lang: "en" | "bn";
};

// ---- Saved work (private: goes with the learner's account, never on the public profile) ----
export type SavedSpeaking = { feedback?: SpeakingFeedback; tries: number; ready?: boolean };
export type SpeakingState = Record<string, SavedSpeaking>;
export const speakingKey = (userId: string) => `dn-speaking-${userId}`;

export function readSpeaking(userId: string): SpeakingState {
  try {
    const v = JSON.parse(localStorage.getItem(speakingKey(userId)) ?? "{}");
    return v && typeof v === "object" && !Array.isArray(v) ? v : {};
  } catch {
    return {};
  }
}
export function writeSpeaking(userId: string, s: SpeakingState) {
  try {
    localStorage.setItem(speakingKey(userId), JSON.stringify(s));
  } catch {} // storage full or blocked: the page still works until it closes
  window.dispatchEvent(new Event(COACH_EVENT)); // the private save listens to this
}
