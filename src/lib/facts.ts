// Keeps AI rewrites and corrections from changing a learner's own prices, dates and days.

/** Bangla digits as 0-9, without thousands commas. */
export const latin = (s: string) => s.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d))).replace(/(\d),(?=\d)/g, "$1");

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
/** Numbers, weekdays and months in a text, with "two" and "2" counted as the same. */
const facts = (s: string) => {
  const t = latin(s.replace(/^\s*[\d০-৯]+[.)]\s/gm, ""));
  const words = t.match(/\b(?:(?:mon|tues|wednes|thurs|fri|satur|sun)day|january|february|april|june|july|august|september|october|november|december)\b/gi) ?? [];
  return new Set([...(t.match(/\d+/g) ?? []), ...words.map((x) => x.toLowerCase())]);
};
/** The learner's own prices, dates and days that a rewrite dropped or changed. */
export const lostFacts = (message: string, learner: string) => {
  const kept = facts(message.replace(/\[[^\]]*\]/g, ""));
  const spelled = new Set(message.toLowerCase().match(/[a-z]+/g) ?? []);
  return [...facts(learner)].filter((f) => !kept.has(f) && !spelled.has(NUMBER_WORDS[Number(f)] ?? ""));
};
