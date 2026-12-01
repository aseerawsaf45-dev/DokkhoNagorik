// Landing page content. Client names are descriptive placeholders, not real brands.

export type Milestone = {
  id: string;
  title: string;
  amount: number;
  status: "released" | "review" | "held";
};

export const heroProject = {
  title: "Courier dispatch dashboard",
  client: "Example project for a Dhaka logistics startup",
  earner: "Nusrat",
  milestones: [
    { id: "m1", title: "Research and user flows", amount: 9500, status: "released" },
    { id: "m2", title: "Design system in Figma", amount: 11000, status: "released" },
    { id: "m3", title: "High-fidelity screens", amount: 12000, status: "review" },
    { id: "m4", title: "Prototype and handoff", amount: 5500, status: "held" },
  ] as Milestone[],
};

export const steps = [
  {
    title: "Take the skill check",
    body: "A 40-minute practical task in your field, marked against the same rubric businesses use. You see exactly where you stand.",
    detail: "Free, and you can retake it after 14 days",
  },
  {
    title: "Follow your roadmap",
    body: "Your results become a roadmap of the topics you're missing, each with free material to learn from and a time estimate.",
    detail: "160 to 260 hours, depending on the field",
  },
  {
    title: "Ship a practice brief",
    body: "Complete a real commercial brief, reviewed line by line by a senior. It becomes a verified case study on your public profile.",
    detail: "Reviewed within 72 hours",
  },
  {
    title: "Get paid for funded work",
    body: "Apply to projects where the client has already paid into escrow. Each approved milestone lands in bKash, Nagad or your bank the same day.",
    detail: "No withdrawal fee",
  },
];

export const comparison = [
  {
    q: "When is the money secured?",
    elsewhere: "After you deliver, if the client pays at all",
    here: "Before you start. The full budget sits in escrow.",
  },
  {
    q: "Who can apply?",
    elsewhere: "Anyone with a profile, often hundreds per job",
    here: "Only people who passed the skill check for that brief",
  },
  {
    q: "How do you get paid?",
    elsewhere: "International transfer, currency fees, days of waiting",
    here: "bKash, Nagad or BEFTN to your bank, same day as approval",
  },
  {
    q: "What do you keep afterwards?",
    elsewhere: "A star rating",
    here: "A verified case study a business can actually read",
  },
];

export const projects = [
  {
    id: "REC-2026-084",
    client: "Dhaka logistics startup",
    title: "Courier dispatch and tracking dashboard",
    category: "Design",
    budget: 38000,
    timeframe: "2–3 weeks",
    skills: ["Figma", "Design systems", "Logistics UX"],
  },
  {
    id: "REC-2026-091",
    client: "Online grocery, Gulshan",
    title: "Dark-store inventory manager",
    category: "Frontend",
    budget: 45000,
    timeframe: "3–4 weeks",
    skills: ["React", "TypeScript", "Tailwind"],
  },
  {
    id: "REC-2026-098",
    client: "Home services platform",
    title: "Provider matching and scheduling API",
    category: "Backend",
    budget: 52000,
    timeframe: "4 weeks",
    skills: ["Node.js", "PostgreSQL", "Redis"],
  },
  {
    id: "REC-2026-104",
    client: "B2B retail supplier, Chattogram",
    title: "Wholesale ordering app for shopkeepers",
    category: "Mobile",
    budget: 60000,
    timeframe: "4–5 weeks",
    skills: ["React Native", "Offline sync"],
  },
  {
    id: "REC-2026-112",
    client: "Edtech company, Mirpur",
    title: "Low-bandwidth video player with quizzes",
    category: "Frontend",
    budget: 32000,
    timeframe: "2 weeks",
    skills: ["Next.js", "HLS.js", "WCAG 2.1"],
  },
  {
    id: "REC-2026-118",
    client: "Telehealth clinic network",
    title: "Bangla symptom triage service",
    category: "Data & AI",
    budget: 55000,
    timeframe: "3 weeks",
    skills: ["Python", "FastAPI", "NLP"],
  },
];

export const projectCategories = ["All", "Design", "Frontend", "Backend", "Mobile", "Data & AI"];

export const domainRates = [
  { key: "design", name: "UI/UX and product design", rate: 850 },
  { key: "frontend", name: "Frontend engineering", rate: 1050 },
  { key: "backend", name: "Backend and cloud", rate: 1250 },
  { key: "ai", name: "AI and full-stack", rate: 1450 },
];

export const personas = [
  {
    who: "A final-year CSE student in Sylhet",
    now: "Has finished plenty of tutorials but never shipped anything for a paying client.",
    path: "Takes the frontend skill check, works through the gaps it finds, and turns the practice brief into a first case study.",
  },
  {
    who: "A self-taught designer in Rajshahi",
    now: "Gets small logo jobs through Facebook groups, often paid late or not at all.",
    path: "Applies only to briefs that are already funded, so every approved milestone is paid the same day.",
  },
  {
    who: "An operations lead at a Dhaka startup",
    now: "Needs a dispatch dashboard built but can't justify a full-time hire.",
    path: "Posts a brief, funds the milestones, reads case studies instead of CVs, and pays only for approved work.",
  },
];

export const faqs = [
  {
    q: "How do I know I'll be paid?",
    a: "A business must pay the full project budget into escrow before the brief is visible to earners. When they approve a milestone, that portion is released to your bKash, Nagad or bank account the same day. If they don't respond within 7 days of your submission, it's released automatically.",
  },
  {
    q: "Do I have to pass the skill check to apply?",
    a: "Yes. Each brief lists the skill check it requires. It keeps applicant pools small, so businesses read every application and you aren't competing with hundreds of strangers.",
  },
  {
    q: "Which payout methods work?",
    a: "bKash and Nagad personal accounts, and BEFTN or NPSB transfers to any scheduled bank in Bangladesh. There's no fee to withdraw.",
  },
  {
    q: "Can a business hire a whole team?",
    a: "Yes. A squad package matches a designer, a frontend engineer and a backend engineer to one brief, under a single set of milestones.",
  },
  {
    q: "What happens if there's a dispute?",
    a: "Either side can pause a milestone. A reviewer reads the brief, the submission and the rubric, and decides within 5 working days. Funds stay in escrow until then.",
  },
];

export const taka = (n: number) => `৳${n.toLocaleString("en-IN")}`;
