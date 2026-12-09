// Front page content (skills first). People, stories and numbers here are prototype samples,
// not real users or results: the page labels them as such.

/** Intro video: a YouTube link or a public Google Drive share link. Empty shows a placeholder. */
export const INTRO_VIDEO_URL = "https://drive.google.com/file/d/1x3h7Kl5FcAcauJCTTg6H_8LdbMRUfVuH/view?usp=sharing";

export const aboutStats = [
  { value: 50, suffix: "+", label: "digital skills to learn" },
  { value: 70, suffix: "+", label: "talent success stories" },
  { value: 4, suffix: "", label: "step-by-step career roadmaps" },
  { value: 0, prefix: "৳", suffix: "", label: "to start learning" },
];

export type TopSkill = {
  name: string;
  bn: string;
  blurb: string;
  weeks: string;
  href: string;
  tag?: "Trending" | "New";
};

export const topSkills: TopSkill[] = [
  { name: "AI video making", bn: "এআই ভিডিও", blurb: "Script, generate and edit short videos with AI tools for YouTube, Reels and brands.", weeks: "2–4 weeks", href: "/explore-skills", tag: "Trending" },
  { name: "UI/UX design", bn: "ইউআই/ইউএক্স", blurb: "Design screens people can use without help, from wireframe to Figma prototype.", weeks: "16–20 weeks", href: "/roadmaps/ui-ux" },
  { name: "Frontend development", bn: "ফ্রন্টএন্ড", blurb: "Build fast websites and shops with HTML, React and Next.js.", weeks: "18–24 weeks", href: "/roadmaps/frontend" },
  { name: "Data & AI", bn: "ডেটা ও এআই", blurb: "Turn spreadsheets into dashboards, then build simple AI features with Python.", weeks: "20–26 weeks", href: "/roadmaps/data-ai", tag: "Trending" },
  { name: "Backend development", bn: "ব্যাকএন্ড", blurb: "APIs, databases and servers that keep an app running.", weeks: "18–24 weeks", href: "/roadmaps/backend" },
  { name: "Digital marketing", bn: "ডিজিটাল মার্কেটিং", blurb: "SEO, Facebook ads and content that bring real enquiries to local businesses.", weeks: "6–8 weeks", href: "/explore-skills" },
  { name: "Graphic design", bn: "গ্রাফিক ডিজাইন", blurb: "Logos, social posts and packaging with Figma and Adobe tools.", weeks: "8–10 weeks", href: "/explore-skills" },
  { name: "Prompt engineering", bn: "প্রম্পট ইঞ্জিনিয়ারিং", blurb: "Get reliable work out of AI assistants for writing, research and code.", weeks: "2–3 weeks", href: "/explore-skills", tag: "New" },
];

export type Talent = {
  name: string;
  handle: string;
  city: string;
  skill: string;
  level: number;
  badges: string[];
  projects: number;
};

/** Linked to the demo profiles at /u/[handle]. */
export const topTalents: Talent[] = [
  { name: "Maliha Chowdhury", handle: "maliha", city: "Chattogram", skill: "UI/UX design", level: 7, badges: ["Beast", "Verified skill"], projects: 9 },
  { name: "Sabbir Hossain", handle: "sabbir-hossain", city: "Dhaka", skill: "Frontend development", level: 6, badges: ["Rapid learner", "30-day streak"], projects: 7 },
  { name: "Arifur Rahman", handle: "arif", city: "Rajshahi", skill: "Backend development", level: 5, badges: ["Verified skill"], projects: 5 },
  { name: "Tanvir Ahmed", handle: "tanvir-ahmed", city: "Khulna", skill: "AI video making", level: 3, badges: ["Rapid learner"], projects: 2 },
];

export const journey = [
  { title: "Tell us about you", body: "A 3-minute survey about your interests, the time you have and the goal you want to reach.", bn: "সার্ভে" },
  { title: "Pick a career", body: "See the careers that fit you, what each one can earn in Bangladesh and how long it takes.", bn: "ক্যারিয়ার" },
  { title: "Follow your roadmap", body: "A week-by-week timeline with free resources, practice tasks and a skill check at each stage.", bn: "রোডম্যাপ" },
  { title: "Show your proof", body: "Earn badges and certificates with a validation link, and download an ATS-friendly CV.", bn: "প্রমাণ" },
];

export const stories = [
  {
    name: "Rakib H.",
    city: "Bogura",
    skill: "AI video making",
    quote:
      "I learned AI video making in two weeks with DokkhoNagorik's free resources. Now I run a YouTube channel and have a portfolio I'm proud of.",
    outcome: "YouTube channel + 6 portfolio videos",
  },
  {
    name: "Sumaiya A.",
    city: "Sylhet",
    skill: "UI/UX design",
    quote:
      "The roadmap told me exactly what to learn next. My portfolio case study got me my first internship interview.",
    outcome: "Internship at a Dhaka startup",
  },
  {
    name: "Imran K.",
    city: "Khulna",
    skill: "Digital marketing",
    quote:
      "I used to guess. Now I run ads for two local shops in my area, and the CV the site made got past the job portal filters.",
    outcome: "2 local clients in 2 months",
  },
];

export const trending = [
  { title: "30-day AI video challenge", kind: "Challenge", detail: "Post one AI-made short every day. Top 10 get featured.", ends: "Ends in 12 days", people: 412 },
  { title: "Redesign a local shop's Facebook page", kind: "Campaign", detail: "A practice brief judged by senior designers.", ends: "Ends in 5 days", people: 186 },
  { title: "Bangla data dashboard sprint", kind: "Challenge", detail: "Build a dashboard from open Bangladesh data in one weekend.", ends: "Starts Friday", people: 97 },
];

export const smeOpportunities = [
  { title: "Product reels for an online clothing shop", business: "Fashion shop, Mirpur", budget: 12000, skill: "AI video making" },
  { title: "Landing page for a tutoring centre", business: "Coaching centre, Khulna", budget: 18000, skill: "Frontend development" },
  { title: "Monthly sales dashboard", business: "Grocery supplier, Chattogram", budget: 15000, skill: "Data & AI" },
];

export const smeReviews = [
  { quote: "We hired from the verified list and saw her portfolio first. No guessing.", who: "Owner, home decor shop" },
  { quote: "Small project, clear milestones, paid only when we approved the work.", who: "Manager, courier startup" },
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
    a: "The assistant answers questions about your roadmap, suggests what to learn next from your progress, and helps you write your CV and portfolio case studies.",
  },
  {
    q: "What do I get at the end?",
    a: "Badges and levels as you go, a certificate with a public validation link for each skill you pass, a portfolio page and an ATS-friendly CV you can download.",
  },
  {
    q: "Can I earn while I learn?",
    a: "As a bonus, small businesses post paid projects. Once your skill is verified you can apply, but learning stays the main focus.",
  },
];
