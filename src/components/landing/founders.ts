// Founder page content. Replace every [FILL IN] with the founders' own words. Anything still marked
// [FILL IN] is hidden on the page, so it never shows a placeholder or an invented biography.
// photo: put an image in /public/founders/ and set e.g. "/founders/rohan.jpg"; without it a monogram shows.

export type Founder = {
  name: string;
  role: string;
  short: string;
  /** "Aura": the one word the team would use for this person. */
  aura: string;
  /** "Fire": what drives them to build DokkhoNagorik. */
  fire: string;
  bio: string;
  focus: string[];
  photo?: string;
};

export const founders: Founder[] = [
  {
    name: "Rohan",
    role: "Chief Executive Officer",
    short: "CEO",
    aura: "[FILL IN: one word]",
    fire: "[FILL IN: what drives Rohan, one sentence]",
    bio: "[FILL IN: two or three sentences about Rohan's background and what they lead at DokkhoNagorik.]",
    focus: ["Vision and partnerships", "Product direction", "Pitching"],
  },
  {
    name: "Aseer",
    role: "Chief Technology Officer",
    short: "CTO",
    aura: "[FILL IN: one word]",
    fire: "[FILL IN: what drives Aseer, one sentence]",
    bio: "[FILL IN: two or three sentences about Aseer's background and what they lead at DokkhoNagorik.]",
    focus: ["Platform and AI", "Engineering", "Data and security"],
  },
  {
    name: "Druto",
    role: "Chief Operating Officer",
    short: "COO",
    aura: "[FILL IN: one word]",
    fire: "[FILL IN: what drives Druto, one sentence]",
    bio: "[FILL IN: two or three sentences about Druto's background and what they lead at DokkhoNagorik.]",
    focus: ["Operations", "Learner and SME community", "Quality of reviews"],
  },
];

export const foundingStory =
  "[FILL IN: why the three of you started DokkhoNagorik, in three or four sentences. What did you see happening to young people in Bangladesh?]";
