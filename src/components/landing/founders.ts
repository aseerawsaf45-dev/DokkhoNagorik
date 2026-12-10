// Founder page content. Replace every [FILL IN] with the founders' own words. Anything still marked
// [FILL IN] is hidden on the page, so it never shows a placeholder or an invented biography.
// photo: put an image in /public/founders/ and set e.g. "/founders/rohan.jpg"; without it a monogram shows.

export type Founder = {
  name: string;
  /** Founder or co-founder, as the team gave it. */
  title: string;
  /** Post in the company. */
  role: string;
  /** What they're responsible for. */
  responsibilities: string[];
  /** What they study. Empty if not given. */
  field: string;
  /** Year of study, as the team gave it. Empty if not given. */
  year: string;
  /** "Aura": the one word the team would use for this person. */
  aura: string;
  /** "Fire": what drives them to build DokkhoNagorik. */
  fire: string;
  bio: string;
  photo?: string;
};

// Titles from Rohan on 2026-12-10 (Rohan founder, the others co-founders). Posts and
// responsibilities were proposed by Claude at Rohan's request: edit them freely. All three study at KUET
// (Khulna University of Engineering & Technology).
export const UNIVERSITY = "KUET";

/** "Textile Engineering, final year, KUET" from whatever is filled in. */
export function studyLine(f: Founder) {
  const what = [f.field, f.year && (f.field ? f.year.toLowerCase() : f.year)].filter(Boolean).join(", ");
  return what ? `${what}, ${UNIVERSITY}` : `${UNIVERSITY} student`;
}
export const founders: Founder[] = [
  {
    name: "K.I. Rohan",
    title: "Founder",
    role: "Chief Executive Officer (CEO)",
    responsibilities: ["Vision and strategy", "Partnerships and funding", "Product direction", "Pitching and team lead"],
    field: "",
    year: "Third year",
    aura: "[FILL IN: one word]",
    fire: "[FILL IN: what drives Rohan, one sentence]",
    bio: "[FILL IN: two or three sentences about Rohan, in Rohan's own words.]",
  },
  {
    name: "Aseer Awsaf",
    title: "Co-Founder",
    role: "Chief Technology Officer (CTO)",
    responsibilities: ["Platform and engineering", "AI features", "Data and security", "Roadmap content quality"],
    field: "Textile Engineering",
    year: "Final year",
    aura: "[FILL IN: one word]",
    fire: "[FILL IN: what drives Aseer, one sentence]",
    bio: "[FILL IN: two or three sentences about Aseer, in Aseer's own words.]",
  },
  {
    name: "A.K.M Rakin Rayeesh",
    title: "Co-Founder",
    role: "Chief Operating Officer (COO)",
    responsibilities: ["Operations", "Learner and business community", "Outreach to universities and SMEs", "Research and impact"],
    field: "Urban and Regional Planning",
    // Year not confirmed yet (the team mentioned "Druto" in third year; check if that is Rakin).
    year: "",
    aura: "[FILL IN: one word]",
    fire: "[FILL IN: what drives Rakin, one sentence]",
    bio: "[FILL IN: two or three sentences about Rakin, in Rakin's own words.]",
  },
];

export const foundingStory =
  "[FILL IN: why the three of you started DokkhoNagorik, in three or four sentences. What did you see happening to young people in Bangladesh?]";
