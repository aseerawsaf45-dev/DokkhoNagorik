// Front page content (skills first). Numbers are counted from the platform's own content, and every
// person shown is a demo account that opens and works. Nothing here is an invented user or result.
import { CAREERS } from "@/lib/careers";
import { countTopics, publicRoadmaps, studyHours, weeksAt } from "@/lib/roadmaps";

/** Intro video: a YouTube link or a public Google Drive share link. Empty shows a placeholder. */
export const INTRO_VIDEO_URL = "https://drive.google.com/file/d/1x3h7Kl5FcAcauJCTTg6H_8LdbMRUfVuH/view?usp=sharing";

function freeResources() {
  const urls = new Set<string>();
  for (const r of publicRoadmaps) for (const sec of r.sections) for (const t of sec.topics) for (const x of t.resources ?? []) urls.add(x.url);
  return urls.size;
}

/** Counted from what is actually on the platform. */
export const aboutStats = [
  { value: CAREERS.length, suffix: "", label: "career paths, each with a Bangladesh pay range" },
  { value: publicRoadmaps.length, suffix: "", label: "full step-by-step roadmaps" },
  { value: publicRoadmaps.reduce((n, r) => n + countTopics(r.sections), 0), suffix: "", label: "roadmap topics, each with a skill check" },
  { value: freeResources(), suffix: "", label: "free learning resources linked" },
];

/** Weeks for a public roadmap at 10 study hours a week, or null if the skill has no roadmap yet. */
export function roadmapWeeks(href: string) {
  const slug = href.match(/^\/roadmaps\/(.+)$/)?.[1];
  const r = publicRoadmaps.find((x) => x.slug === slug);
  return r ? weeksAt(studyHours(r.sections)) : null;
}

export type TopSkill = {
  name: string;
  bn: string;
  blurb: string;
  weeks: string;
  href: string;
};

export const topSkills: TopSkill[] = [
  { name: "Video editing", bn: "ভিডিও এডিটিং", blurb: "Edit short videos for YouTube, Reels and brands: cuts, sound, captions and export.", weeks: "", href: "/roadmaps/video-editing" },
  { name: "UI/UX design", bn: "ইউআই/ইউএক্স", blurb: "Design screens people can use without help, from wireframe to Figma prototype.", weeks: "16–20 weeks", href: "/roadmaps/ui-ux" },
  { name: "Frontend development", bn: "ফ্রন্টএন্ড", blurb: "Build fast websites and shops with HTML, React and Next.js.", weeks: "18–24 weeks", href: "/roadmaps/frontend" },
  { name: "Data & AI", bn: "ডেটা ও এআই", blurb: "Turn spreadsheets into dashboards, then build simple AI features with Python.", weeks: "20–26 weeks", href: "/roadmaps/data-ai" },
  { name: "Backend development", bn: "ব্যাকএন্ড", blurb: "APIs, databases and servers that keep an app running.", weeks: "18–24 weeks", href: "/roadmaps/backend" },
  { name: "Digital marketing", bn: "ডিজিটাল মার্কেটিং", blurb: "SEO, Facebook ads and content that bring real enquiries to local businesses.", weeks: "", href: "/roadmaps/digital-marketing" },
  { name: "Graphic design", bn: "গ্রাফিক ডিজাইন", blurb: "Logos, social posts and packaging with Canva and free tools like GIMP and Inkscape.", weeks: "", href: "/roadmaps/graphic-design" },
  { name: "AI tools at work", bn: "কাজে এআই", blurb: "Prompt AI assistants well for writing, research and code, and check what they give you.", weeks: "", href: "/roadmaps/ai-at-work" },
];

export type Talent = {
  name: string;
  handle: string;
  city: string;
  skill: string;
  level: number;
  badges: string[];
};

/** Linked to the demo profiles at /u/[handle]. */
export const topTalents: Talent[] = [
  { name: "Maliha Chowdhury", handle: "maliha", city: "Dhaka", skill: "Frontend development", level: 7, badges: ["Beast", "Certified"] },
  { name: "Sabbir Hossain", handle: "sabbir-hossain", city: "Dhaka", skill: "UI/UX design", level: 6, badges: ["Rapid learner", "30-day streak"] },
  { name: "Arifur Rahman", handle: "arif", city: "Dhaka", skill: "Backend development", level: 5, badges: ["Certified"] },
  { name: "Tanvir Ahmed", handle: "tanvir-ahmed", city: "Dhaka", skill: "AI video making", level: 3, badges: ["First step"] },
];

export const journey = [
  { title: "Tell us about you", body: "A 3-minute survey about your interests, the time you have and the goal you want to reach.", bn: "সার্ভে" },
  { title: "Pick a career", body: "See the careers that fit you, what each one can earn in Bangladesh and how long it takes.", bn: "ক্যারিয়ার" },
  { title: "Follow your roadmap", body: "A week-by-week timeline with free resources, practice tasks and a skill check at each stage.", bn: "রোডম্যাপ" },
  { title: "Show your proof", body: "Earn badges and certificates with a validation link, and download an ATS-friendly CV.", bn: "প্রমাণ" },
];

export const homeFaqs = [
  {
    q: "Is it really free to learn?",
    a: "Yes. Roadmaps, free resources, the survey and the skill checks cost nothing. Paid features, if we add them, will never lock the basics.",
  },
  {
    q: "I'm a complete beginner. Where do I start?",
    a: "Take the 3-minute survey after you sign up. It suggests careers that fit your interests and time, and starts you on the first week of that roadmap.",
  },
  {
    q: "How does the AI help me?",
    a: "The AI assistant answers your questions about skills, roadmaps, portfolios, pricing and freelancing, in Bangla or English. Career matching ranks careers with a scoring method you can see, then the AI reads your survey and writes personal advice for your top matches: why each fits, what to watch out for, and your first steps. The AI parts use Google Gemini.",
  },
  {
    q: "What do I get at the end?",
    a: "Badges and levels as you go, a certificate with a public validation link for each skill you pass, a portfolio page and an ATS-friendly CV you can download.",
  },
  {
    q: "Can I earn while I learn?",
    a: "As a bonus, small businesses can post paid projects with milestone payments. Once your skill is verified you can apply. In this prototype the businesses and payments are demo accounts and simulated payments.",
  },
];

export const faqPrototype = {
  q: "Is this a live service?",
  a: "This is a working prototype for the Little Hope AI competition. Learning, career matching, roadmaps, badges, certificates, the CV and the showcase all work. Accounts and data are saved in your browser, payments are simulated, and the people you see are demo accounts you can sign in as.",
};
