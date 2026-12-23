// Client messages for earners: what to write, from a real job post or a client's message.
// The AI (src/app/api/client-message) may use only what is in EarnerFacts and the person's own lines.
import { mockStore } from "@/lib/mockStore";
import { getPublicRoadmap } from "@/lib/roadmaps";
import { fieldOf } from "@/lib/field";
import { stageProofs } from "@/lib/journey";
import { COACH_EVENT } from "@/lib/coach";

export type MessageKind = { id: string; title: string; bn: string; incoming: string; needsIncoming: boolean; hint: string; ask: string };
export const MESSAGE_KINDS: MessageKind[] = [
  { id: "proposal", title: "Proposal", bn: "প্রস্তাব", incoming: "Paste the job post", needsIncoming: true, hint: "For example: why you want this job, your price, when you can start", ask: "A proposal for this job post. Open with the client's own need, not with the writer. Say how the writer would do it in 2 or 3 steps, point to the most relevant real work, ask one good question and end with a next step. 90 to 170 words. No subject line." },
  { id: "first-email", title: "First email", bn: "প্রথম ইমেইল", incoming: "Who is it for, and what do they do?", needsIncoming: true, hint: "For example: how you found them, what you could improve for them", ask: "A first email to a possible client who hasn't asked for anything. Short and respectful: one true reason for writing to them, one useful idea, one easy question. 60 to 110 words. With a subject line." },
  { id: "follow-up", title: "Follow up", bn: "উত্তর না পেলে", incoming: "Paste your last message to them", needsIncoming: true, hint: "For example: when you sent it, anything new since then", ask: "A polite follow-up to a client who hasn't replied. The pasted text is the writer's own earlier message. Add something useful, no pressure or guilt, and make it easy to say no. 40 to 80 words." },
  { id: "price", title: "Price talk", bn: "দাম নিয়ে কথা", incoming: "Paste what the client wrote about the price", needsIncoming: true, hint: "For example: your price, the lowest you accept, what you could leave out", ask: "A reply about price. Stay friendly and firm, explain what the price covers, and offer less work for less money instead of a plain discount. Never reveal the writer's lowest price to the client. 60 to 120 words." },
  { id: "update", title: "Progress or delay", bn: "কাজের অগ্রগতি বা দেরি", incoming: "The client's last message, if there is one", needsIncoming: false, hint: "For example: what is done, what is left, the new date and the reason", ask: "A progress update. If the work is late, say so in the first sentence, give the new date and what the client gets meanwhile, without long excuses. 50 to 100 words." },
  { id: "payment", title: "Payment reminder", bn: "পেমেন্টের কথা", incoming: "The client's last message, if there is one", needsIncoming: false, hint: "For example: what you delivered, the amount, the due date", ask: "A calm, polite payment reminder with the work, amount and due date, and one clear request. No threats. 40 to 90 words. With a subject line." },
  { id: "review", title: "Ask for a review", bn: "রিভিউ চাওয়া", incoming: "The client's last message, if there is one", needsIncoming: false, hint: "For example: what you finished for them, where they can leave a review", ask: "A thank-you that asks for an honest review. Never offer anything in return and never ask for a certain rating. 40 to 80 words." },
  { id: "reply", title: "Other reply", bn: "অন্য উত্তর", incoming: "Paste the client's message", needsIncoming: true, hint: "Say what you want to answer, in Bangla or English", ask: "A reply to the client's message that answers every question they asked, in order. As short as possible." },
];
export const CHANGES = [
  { id: "shorter", label: "Shorter", ask: "Make it about a third shorter. Keep the most useful parts." },
  { id: "warmer", label: "Friendlier", ask: "Make it warmer and more natural, still professional." },
  { id: "formal", label: "More formal", ask: "Make it more formal and polished, still in plain words." },
];
export const MAX_INCOMING = 6000;
export const MAX_NOTE = 1500;

export type EarnerFacts = { name: string; title: string; about: string; skills: string[]; portfolio: { title: string; what: string; result: string; link: string }[]; passedTasks: string[] };

/** Everything true we know about this earner. Skills count only as listed; nothing is guessed. */
export function earnerFacts(userId: string, name: string): EarnerFacts {
  const earner = mockStore.getEarnerProfile(userId);
  const learner = mockStore.getLearnerProfile(userId);
  const roadmap = learner ? getPublicRoadmap(fieldOf(learner).slug) : null;
  return {
    name,
    title: earner?.title ?? "",
    about: earner?.bio ?? "",
    skills: (earner?.skills ?? []).map((s) => `${s.name} (${s.level})`),
    portfolio: mockStore.getPortfolioProjects(userId).slice(0, 6).map((p) => ({ title: p.title, what: p.description, result: p.keyOutcomes, link: p.projectUrl || p.githubUrl || "" })),
    passedTasks: roadmap ? stageProofs(userId, roadmap).filter((p) => p.task && p.section.project).map((p) => `${p.section.project!.title} (${roadmap.title})`) : [],
  };
}

export type MessageHelp = { wants: string[]; ask: string[]; warnings: { quote: string; why: string }[]; message: string; /** The post is a scam: warnings only, no message. */ scam?: boolean };
export type MessageDesk = { kind: string; incoming: string; note: string; help: MessageHelp | null };
export const EMPTY_DESK: MessageDesk = { kind: "proposal", incoming: "", note: "", help: null };
const key = (userId: string) => `dn-client-messages-${userId}`;
export function readDesk(userId: string): MessageDesk {
  try {
    return { ...EMPTY_DESK, ...JSON.parse(localStorage.getItem(key(userId)) ?? "{}") };
  } catch {
    return EMPTY_DESK;
  }
}
export function writeDesk(userId: string, d: MessageDesk) {
  try {
    localStorage.setItem(key(userId), JSON.stringify(d));
  } catch {} // storage full or blocked: the page still works until it closes
  window.dispatchEvent(new Event(COACH_EVENT)); // the private save listens to this
}

type Reply = { status?: string; message?: string; help?: MessageHelp; meaning?: string };
async function post(body: Record<string, unknown>): Promise<Reply> {
  let d: Reply;
  try {
    d = await (await fetch("/api/client-message", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })).json();
  } catch {
    throw new Error("Couldn't reach the AI. Check your connection and try again.");
  }
  if (d.status !== "ok") throw new Error(d.message || "The AI couldn't write this right now. Try again.");
  return d;
}
export const askForMessage = async (body: Record<string, unknown>) => (await post(body)).help!;
/** What a message says, in Bangla, including the person's own changes. */
export const explainMessage = async (message: string) => (await post({ explain: message })).meaning!;
