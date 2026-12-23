// Career paths: everything one career needs, made of skill roadmaps in learning order.
// A career path = many skills. A skill = one roadmap, useful on its own. Progress is saved per
// roadmap, so a skill someone already learned counts in every career that includes it.
import { getCareer, type Career } from "./careers";
import { countTopics, getPublicRoadmap, studyHours, type PublicRoadmap } from "./roadmaps";

export type PathPart = { roadmap: string; why: string };
export type DemandFact = { skill: string; growth: number };

export type CareerPath = {
  id: string;
  title: string;
  bn: string;
  group: PathGroup;
  /** One line: what this person does for a living. */
  line: string;
  /** The craft itself, in order. */
  craft: PathPart[];
  /** Skills that widen what you can offer. */
  widen: PathPart[];
  /** Finding work, and growing into a business. */
  business: PathPart[];
  /** Jobs and services this path leads to (ids in careers.ts). The first is saved when a learner starts the path. */
  careers: string[];
  /** Growth in freelancer earnings on Upwork, 2025 against 2024. Only published figures. */
  demand?: DemandFact[];
  /** Ranked by Upwork among its ten most in-demand skills in a category. */
  topTen?: string[];
  /** What is getting harder, said plainly. */
  caution?: string;
  /** The caution rests on BD_SOURCE; otherwise it is our own judgement and is shown as advice. */
  cautionSourced?: boolean;
};

export const PATH_GROUPS = ["Create", "Design", "Market and sell", "Build software", "Data and AI", "Organise and support"] as const;
export type PathGroup = (typeof PATH_GROUPS)[number];

export const UPWORK_SOURCE = {
  name: "Upwork In-Demand Skills 2026",
  url: "https://finance.yahoo.com/news/upwork-demand-skills-2026-demand-140000289.html",
  note: "Growth in freelancer earnings on Upwork, 2025 against 2024, on work from US clients.",
};
export const BD_SOURCE = {
  name: "LightCastle Partners, August 2026",
  url: "https://lightcastlepartners.com/insights/2026/08/bangladesh-freelance-economy-ai-value-tiers/",
};

const FREELANCE: PathPart = { roadmap: "freelancing", why: "Find clients, price your work and get paid" };
const ENGLISH: PathPart = { roadmap: "english-for-work", why: "Write emails and proposals first, then speak with clients" };
const AGENCY: PathPart = { roadmap: "running-agency", why: "Later: build a team and a business" };
const SALES: PathPart = { roadmap: "sales-outreach", why: "Reach clients yourself instead of waiting" };
const AI_WORK: PathPart = { roadmap: "ai-at-work", why: "Work faster and check what AI gives you" };

export const CAREER_PATHS: CareerPath[] = [
  {
    id: "video", title: "Video creator and editor", bn: "ভিডিও ক্রিয়েটর ও এডিটর", group: "Create",
    line: "Plan, film and edit videos for brands, creators and your own channel.",
    craft: [
      { roadmap: "scripting-filming", why: "Idea, script and shooting on a phone" },
      { roadmap: "video-editing", why: "Cuts, sound, colour, captions and export" },
      { roadmap: "motion-graphics", why: "Moving titles, logos and explainers" },
      { roadmap: "ai-video", why: "AI shots, used and labelled honestly" },
    ],
    widen: [
      { roadmap: "capcut", why: "Fast short videos on a phone" },
      { roadmap: "premiere-pro", why: "The editor many agencies use" },
      { roadmap: "davinci-resolve", why: "Professional colour with free software" },
      { roadmap: "voice-over", why: "Record and clean your own narration" },
      { roadmap: "social-media-management", why: "Post, plan and read results" },
    ],
    business: [FREELANCE, ENGLISH, SALES, AGENCY],
    careers: ["video-editor", "youtube-editor", "promo-video", "content-creator", "ai-video", "colourist"],
    demand: [{ skill: "AI video generation and editing", growth: 329 }],
    topTen: ["Video editing", "Video production"],
  },
  {
    id: "motion", title: "Motion designer", bn: "মোশন ডিজাইনার", group: "Create",
    line: "Animate logos, explainers and ads for agencies and startups.",
    craft: [
      { roadmap: "graphic-design", why: "Layout, colour and type come first" },
      { roadmap: "motion-graphics", why: "Timing, animation and professional tools" },
      { roadmap: "video-editing", why: "Put animation into finished videos" },
    ],
    widen: [
      { roadmap: "after-effects", why: "Go deep in the main motion program" },
      { roadmap: "illustrator", why: "Draw artwork ready to animate" },
      { roadmap: "ai-video", why: "Make source footage and backgrounds" },
      { roadmap: "scripting-filming", why: "Write the explainer you will animate" },
    ],
    business: [FREELANCE, ENGLISH, AGENCY],
    careers: ["motion-graphics"],
    topTen: ["3D animation", "Video production"],
  },
  {
    id: "photo", title: "Photographer and retoucher", bn: "ফটোগ্রাফার ও রিটাচার", group: "Create",
    line: "Shoot and edit product, food and people photos for shops and brands.",
    craft: [
      { roadmap: "mobile-photography", why: "Light, framing and client shoots on a phone" },
      { roadmap: "photo-editing", why: "Clean backgrounds, colour and retouching" },
    ],
    widen: [
      { roadmap: "photoshop", why: "Go deep in professional retouching" },
      { roadmap: "scripting-filming", why: "Offer short product videos too" },
      { roadmap: "graphic-design", why: "Turn photos into finished posts" },
      { roadmap: "ecommerce", why: "Know what online shops need" },
    ],
    business: [FREELANCE, SALES, AGENCY],
    careers: ["product-photographer", "photo-editor"],
    demand: [{ skill: "AI image generation and editing", growth: 95 }],
    topTen: ["Image editing"],
    caution: "Simple background removal is now often done by AI. Shooting, lighting and careful retouching are safer to build on.",
  },
  {
    id: "audio", title: "Voice and audio producer", bn: "ভয়েস ও অডিও প্রডিউসার", group: "Create",
    line: "Record, edit and deliver voice-overs, podcasts and audio for video.",
    craft: [
      { roadmap: "voice-over", why: "Home recording, delivery and clean audio" },
      { roadmap: "scripting-filming", why: "Scripts that sound natural" },
    ],
    widen: [
      { roadmap: "video-editing", why: "Edit video podcasts and add sound to video" },
      { roadmap: "translation-subtitling", why: "Offer Bangla and English versions" },
    ],
    business: [ENGLISH, FREELANCE],
    careers: ["voice-over", "podcast-editor"],
    caution: "AI voices compete for simple narration. A natural Bangla voice, acting and audio editing are harder to replace.",
  },
  {
    id: "brand", title: "Graphic and brand designer", bn: "গ্রাফিক ও ব্র্যান্ড ডিজাইনার", group: "Design",
    line: "Create logos, brand kits, posts and presentations for businesses.",
    craft: [
      { roadmap: "graphic-design", why: "Design basics, tools and brand kits" },
      { roadmap: "photo-editing", why: "Prepare photos properly" },
      { roadmap: "presentation-design", why: "Company decks and templates" },
    ],
    widen: [
      { roadmap: "illustrator", why: "Logos and print-ready files" },
      { roadmap: "photoshop", why: "Photo work and composites" },
      { roadmap: "motion-graphics", why: "Bring a brand to life" },
      { roadmap: "social-media-management", why: "Design for how posts are used" },
      AI_WORK,
    ],
    business: [FREELANCE, ENGLISH, SALES, AGENCY],
    careers: ["graphic-designer", "logo-designer", "social-designer", "presentation-designer"],
    demand: [{ skill: "Logo design", growth: 44 }],
    topTen: ["Graphic design", "Presentation design", "Brand identity design"],
    cautionSourced: true,
    caution: "Clients still pay for good logo design, but cheap, template-style logos are among the freelance jobs falling fastest. Aim for full brand work.",
  },
  {
    id: "product-design", title: "UI/UX designer", bn: "ইউআই/ইউএক্স ডিজাইনার", group: "Design",
    line: "Design websites and apps people can use without help.",
    craft: [
      { roadmap: "ui-ux", why: "Research, Figma, design systems and testing" },
      { roadmap: "web-basics", why: "Design what developers can build" },
    ],
    widen: [
      { roadmap: "presentation-design", why: "Explain your design to clients" },
      { roadmap: "graphic-design", why: "Icons, brand and visuals" },
      { roadmap: "project-management", why: "Work well with product teams" },
    ],
    business: [ENGLISH, FREELANCE, AGENCY],
    careers: ["uiux-designer", "product-designer"],
    topTen: ["UX/UI design", "Web design"],
  },
  {
    id: "cad", title: "CAD drafter", bn: "ক্যাড ড্রাফটার", group: "Design",
    line: "Draw building plans and parts for engineers, architects and factories.",
    craft: [
      { roadmap: "autocad-drafting", why: "Drawing standards, 2D plans and printing" },
      { roadmap: "spreadsheets", why: "Quantities and material lists" },
    ],
    widen: [
      { roadmap: "project-management", why: "Follow site and client deadlines" },
      { roadmap: "presentation-design", why: "Present drawings to clients" },
    ],
    business: [FREELANCE, ENGLISH],
    careers: ["autocad-drafter"],
    topTen: ["Product and industrial design"],
  },
  {
    id: "marketing", title: "Digital marketer", bn: "ডিজিটাল মার্কেটার", group: "Market and sell",
    line: "Bring businesses real customers through search, social, ads and email.",
    craft: [
      { roadmap: "digital-marketing", why: "Channels, ads and measuring results" },
      { roadmap: "social-media-management", why: "Run pages people follow" },
      { roadmap: "seo", why: "Get found on Google" },
      { roadmap: "content-writing", why: "Words that sell honestly" },
    ],
    widen: [
      { roadmap: "ugc-ads", why: "Make creator-style and AI ads" },
      { roadmap: "graphic-design", why: "Make your own posts and ads" },
      { roadmap: "spreadsheets", why: "Budgets and reports" },
      { roadmap: "ai-automation", why: "Automate leads and reports" },
    ],
    business: [SALES, FREELANCE, ENGLISH, AGENCY],
    careers: ["digital-marketer", "ads-specialist", "social-media-manager", "seo-specialist", "ugc-creator"],
    demand: [{ skill: "Social media strategy", growth: 36 }, { skill: "Display advertising", growth: 26 }, { skill: "Brand strategy", growth: 26 }],
    topTen: ["Social media marketing", "SEO", "Search engine marketing", "Email marketing"],
    cautionSourced: true,
    caution: "Simple social posts are among the freelance jobs falling fastest. Build strategy and results you can show.",
  },
  {
    id: "ecommerce", title: "Online store owner or manager", bn: "অনলাইন স্টোর মালিক বা ম্যানেজার", group: "Market and sell",
    line: "Run your own online shop, or manage stores for others.",
    craft: [
      { roadmap: "ecommerce", why: "Products, orders, payments and delivery" },
      { roadmap: "mobile-photography", why: "Product photos that are true to life" },
      { roadmap: "social-media-management", why: "Bring people to the shop" },
      { roadmap: "digital-marketing", why: "Ads and repeat customers" },
    ],
    widen: [
      { roadmap: "photo-editing", why: "Clean, consistent product images" },
      { roadmap: "wordpress", why: "Your own website and WooCommerce" },
      { roadmap: "spreadsheets", why: "Stock, costs and profit" },
      { roadmap: "ai-automation", why: "Orders and replies without copying by hand" },
    ],
    business: [ENGLISH, FREELANCE, AGENCY],
    careers: ["ecommerce-manager"],
    demand: [{ skill: "Ecommerce management", growth: 130 }, { skill: "Supply chain and logistics project management", growth: 37 }],
    topTen: ["Ecommerce management", "Ecommerce website development"],
  },
  {
    id: "sales", title: "Sales and lead specialist", bn: "সেলস ও লিড স্পেশালিস্ট", group: "Market and sell",
    line: "Find customers, start conversations and close honest deals for companies.",
    craft: [
      { roadmap: "sales-outreach", why: "Leads, messages, calls and offers" },
      { roadmap: "english-for-work", why: "Calls and messages in English" },
      { roadmap: "spreadsheets", why: "Clean lists and results" },
    ],
    widen: [
      { roadmap: "digital-marketing", why: "Understand where leads come from" },
      { roadmap: "presentation-design", why: "Offers and pitch decks" },
      { roadmap: "ai-automation", why: "Follow up without forgetting" },
    ],
    business: [FREELANCE, AGENCY],
    careers: ["lead-specialist"],
    topTen: ["Sales and business development", "Lead generation", "Telemarketing"],
  },
  {
    id: "writing", title: "Writer and translator", bn: "লেখক ও অনুবাদক", group: "Market and sell",
    line: "Write, translate and edit for websites, brands and videos in Bangla and English.",
    craft: [
      { roadmap: "content-writing", why: "Clear writing, web pages and sales copy" },
      { roadmap: "seo", why: "Writing that people can find" },
      { roadmap: "translation-subtitling", why: "Bangla and English, subtitles and tools" },
    ],
    widen: [
      { roadmap: "scripting-filming", why: "Scripts for video" },
      { roadmap: "social-media-management", why: "Plan and publish, not only write" },
      AI_WORK,
    ],
    business: [ENGLISH, FREELANCE, AGENCY],
    careers: ["content-writer", "copywriter", "translator"],
    topTen: ["Manual transcription"],
    cautionSourced: true,
    caution: "Basic copywriting is among the freelance jobs falling fastest. Choose a subject you know well, add research, scripts or SEO, and edit better than a machine.",
  },
  {
    id: "web", title: "Full-stack web developer", bn: "ফুল-স্ট্যাক ওয়েব ডেভেলপার", group: "Build software",
    line: "Build complete web apps: what people see and what runs behind it.",
    craft: [
      { roadmap: "web-basics", why: "HTML, CSS and first JavaScript" },
      { roadmap: "git-github", why: "Save and share code safely" },
      { roadmap: "frontend", why: "React and Next.js apps" },
      { roadmap: "backend", why: "APIs, databases and payments" },
    ],
    widen: [
      { roadmap: "vibe-coding", why: "Build faster with AI, safely" },
      { roadmap: "software-testing", why: "Ship work that doesn't break" },
      { roadmap: "ui-ux", why: "Build screens people understand" },
      AI_WORK,
    ],
    business: [ENGLISH, FREELANCE, AGENCY],
    careers: ["web-developer", "react-developer", "backend-developer", "ai-app-builder"],
    demand: [{ skill: "AI integration", growth: 178 }, { skill: "AI chatbot development", growth: 71 }],
    topTen: ["Full-stack development", "Front-end development", "Back-end development"],
  },
  {
    id: "wordpress", title: "Business website builder", bn: "বিজনেস ওয়েবসাইট নির্মাতা", group: "Build software",
    line: "Build and look after websites and shops for small businesses, mostly without code.",
    craft: [
      { roadmap: "web-basics", why: "Enough code to fix things" },
      { roadmap: "wordpress", why: "Sites, shops, speed and safety" },
      { roadmap: "seo", why: "Sites that get found" },
    ],
    widen: [
      { roadmap: "graphic-design", why: "Sites that look right" },
      { roadmap: "ecommerce", why: "Set up shops that can sell" },
      { roadmap: "content-writing", why: "Fill pages clients leave empty" },
    ],
    business: [FREELANCE, SALES, ENGLISH, AGENCY],
    careers: ["wordpress-developer"],
    topTen: ["Web design", "CMS development", "Ecommerce website development"],
  },
  {
    id: "qa", title: "Software tester", bn: "সফটওয়্যার টেস্টার", group: "Build software",
    line: "Find problems before users do, by hand and with automated tests.",
    craft: [
      { roadmap: "software-testing", why: "Test cases, bug reports and automation" },
      { roadmap: "web-basics", why: "Understand what you test" },
      { roadmap: "git-github", why: "Work the way teams work" },
    ],
    widen: [
      { roadmap: "python-basics", why: "Scripts for test data and checks" },
      { roadmap: "project-management", why: "Sprints and releases" },
    ],
    business: [ENGLISH, FREELANCE],
    careers: ["qa-tester"],
    topTen: ["Manual testing", "Scripting and automation"],
  },
  {
    id: "data", title: "Data analyst", bn: "ডেটা অ্যানালিস্ট", group: "Data and AI",
    line: "Turn messy numbers into answers a business can act on.",
    craft: [
      { roadmap: "spreadsheets", why: "Clean data, formulas and pivot tables" },
      { roadmap: "python-basics", why: "Work with files too big for a sheet" },
      { roadmap: "data-ai", why: "SQL, statistics, charts and models" },
    ],
    widen: [
      { roadmap: "presentation-design", why: "Explain what the numbers mean" },
      { roadmap: "git-github", why: "Keep analysis safe and shareable" },
      AI_WORK,
    ],
    business: [ENGLISH, FREELANCE],
    careers: ["data-analyst", "excel-specialist", "ai-engineer"],
    demand: [{ skill: "AI data annotation and labelling", growth: 154 }, { skill: "Generative AI modelling", growth: 21 }],
    topTen: ["Data analytics", "Data visualisation", "Data processing"],
  },
  {
    id: "automation", title: "AI automation specialist", bn: "এআই অটোমেশন স্পেশালিস্ট", group: "Data and AI",
    line: "Save businesses hours by connecting their apps and adding AI safely.",
    craft: [
      { roadmap: "ai-at-work", why: "What AI can and can't do" },
      { roadmap: "spreadsheets", why: "Where most business data lives" },
      { roadmap: "ai-automation", why: "Workflows, AI steps and handover" },
      { roadmap: "python-basics", why: "When no-code isn't enough" },
    ],
    widen: [
      { roadmap: "project-management", why: "Understand a business before building" },
      { roadmap: "data-ai", why: "Go deeper into AI" },
    ],
    business: [SALES, FREELANCE, ENGLISH, AGENCY],
    careers: ["automation-specialist"],
    demand: [{ skill: "AI integration", growth: 178 }, { skill: "AI chatbot development", growth: 71 }],
    topTen: ["Scripting and automation", "Marketing automation"],
    caution: "Tools here change every few months. Learn how to understand a process, not just one app.",
  },
  {
    id: "operations", title: "Virtual assistant to operations manager", bn: "ভার্চুয়াল অ্যাসিস্ট্যান্ট থেকে অপারেশনস ম্যানেজার", group: "Organise and support",
    line: "Start with office support, then run projects and systems for busy clients.",
    craft: [
      { roadmap: "virtual-assistant", why: "Email, calendars, research and support" },
      { roadmap: "spreadsheets", why: "Lists, records and reports" },
      { roadmap: "english-for-work", why: "Daily contact with clients" },
      { roadmap: "project-management", why: "Run projects, not only tasks" },
    ],
    widen: [
      AI_WORK,
      { roadmap: "ai-automation", why: "Automate the work you repeat" },
      { roadmap: "ecommerce", why: "Manage online stores" },
    ],
    business: [FREELANCE, AGENCY],
    careers: ["virtual-assistant", "project-coordinator", "data-entry"],
    demand: [{ skill: "Ecommerce management", growth: 130 }, { skill: "Medical virtual assistance", growth: 44 }],
    topTen: ["General virtual assistance", "Digital project management", "Data entry"],
    cautionSourced: true,
    caution: "Simple data entry is among the freelance jobs falling fastest. Use it as a first step, then move to projects and automation.",
  },
];

export const pathParts = (p: CareerPath): PathPart[] => [...p.craft, ...p.widen, ...p.business];

export function getPath(id: string): CareerPath | undefined {
  return CAREER_PATHS.find((p) => p.id === id);
}

export function pathOfCareer(careerId: string | undefined): CareerPath | undefined {
  return careerId ? CAREER_PATHS.find((p) => p.careers.includes(careerId)) : undefined;
}

export const pathsWithSkill = (slug: string) => CAREER_PATHS.filter((p) => pathParts(p).some((x) => x.roadmap === slug));

export const pathJobs = (p: CareerPath): Career[] => p.careers.map(getCareer).filter((c): c is Career => !!c);

/** Study hours and topics for some parts. */
export function partTotals(parts: PathPart[]) {
  const maps = parts.map((x) => getPublicRoadmap(x.roadmap)).filter((r): r is PublicRoadmap => !!r);
  return {
    hours: maps.reduce((n, r) => n + studyHours(r.sections), 0),
    topics: maps.reduce((n, r) => n + countTopics(r.sections), 0),
  };
}
