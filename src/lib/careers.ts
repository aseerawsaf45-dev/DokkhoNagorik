// Career options a learner can choose. Each one follows a roadmap on the site.
// Pay figures are copied from public rate guides and salary sites, each with its source and the
// date we checked. They are mostly international rates: beginners in Bangladesh usually start lower.

import type { LearnerProfile } from "@/types";
import { getPublicRoadmap, studyHours, type RoadmapGroup, type RoadmapSection } from "@/lib/roadmaps";

export type CareerKind = "job" | "freelance";

export type PaySource = { name: string; url: string };
export type CareerPay = {
  /** Entry-level freelance rate per hour, in US dollars, as the source states it. */
  hourlyUSD?: [number, number];
  hourlyLabel?: string;
  /** A typical project price, in US dollars, and what the project is. */
  projectUSD?: [number, number];
  projectNote?: string;
  /** Bangladesh salary: median per month in taka, from the source's own monthly figure. */
  bdMedianMonthlyBDT?: number;
  bdNote?: string;
  sources: PaySource[];
};

export type Career = {
  id: string;
  title: string;
  bn: string;
  /** Slug of the roadmap this career follows. */
  roadmap: string;
  /** Other roadmaps worth adding. */
  alsoLearn?: string[];
  category: RoadmapGroup;
  kind: CareerKind;
  why: string;
  pay: CareerPay;
  /** Survey interests that point to this career. */
  interests: string[];
};

export const PAY_CHECKED = "December 2026";

const TWINE = (path: string): PaySource => ({ name: "Twine rate guide", url: `https://www.twine.net/blog/${path}` });
const ARC = (path: string): PaySource => ({ name: "Arc.dev freelance rates", url: `https://arc.dev/freelance-developer-rates/${path}` });
const EFA: PaySource = { name: "Editorial Freelancers Association rates", url: "https://www.the-efa.org/rates/" };
const LEVELS_SWE: PaySource = { name: "Levels.fyi, software engineers in Bangladesh", url: "https://www.levels.fyi/t/software-engineer/locations/bangladesh" };
const LEVELS_PD: PaySource = { name: "Levels.fyi, product designers in Bangladesh", url: "https://www.levels.fyi/t/product-designer/locations/bangladesh" };
const LEVELS_DS: PaySource = { name: "Levels.fyi, data scientists in Bangladesh", url: "https://www.levels.fyi/t/data-scientist/locations/bangladesh" };

const VIDEO_RATES = TWINE("video-editor-rates-guide/");

export const CAREERS: Career[] = [
  // Video and animation
  { id: "video-editor", title: "Freelance video editor", bn: "ফ্রিল্যান্স ভিডিও এডিটর", roadmap: "video-editing", alsoLearn: ["motion-graphics", "freelancing"], category: "Video and animation", kind: "freelance",
    why: "Brands, creators and online shops need a steady flow of edited videos for Facebook, YouTube and ads.",
    pay: { hourlyUSD: [15, 30], hourlyLabel: "entry level", projectUSD: [400, 2000], projectNote: "a 2 to 5 minute interview video", sources: [VIDEO_RATES] },
    interests: ["Video Editing"] },
  { id: "youtube-editor", title: "YouTube video editor", bn: "ইউটিউব ভিডিও এডিটর", roadmap: "video-editing", alsoLearn: ["motion-graphics"], category: "Video and animation", kind: "freelance",
    why: "Creators hire editors to cut long videos, add captions and keep a weekly upload schedule.",
    pay: { projectUSD: [300, 1500], projectNote: "an 8 to 12 minute YouTube edit", sources: [VIDEO_RATES] },
    interests: ["Video Editing"] },
  { id: "promo-video", title: "Promo and ad video creator", bn: "প্রোমো ও অ্যাড ভিডিও নির্মাতা", roadmap: "video-editing", alsoLearn: ["ai-video", "digital-marketing"], category: "Video and animation", kind: "freelance",
    why: "Every product launch and sale needs short ads. Businesses pay for videos that sell, not just look good.",
    pay: { projectUSD: [250, 1200], projectNote: "a 15 to 30 second ad", sources: [VIDEO_RATES] },
    interests: ["Video Editing", "Digital Marketing"] },
  { id: "content-creator", title: "Short-video content creator", bn: "শর্ট ভিডিও কন্টেন্ট ক্রিয়েটর", roadmap: "video-editing", alsoLearn: ["social-media-management", "voice-over"], category: "Video and animation", kind: "freelance",
    why: "Reels, Shorts and TikToks for your own channel or for brands that want a regular presence.",
    pay: { projectUSD: [50, 400], projectNote: "editing one 15 to 60 second reel", sources: [VIDEO_RATES] },
    interests: ["Video Editing", "Social Media Management"] },
  { id: "motion-graphics", title: "Motion graphics artist", bn: "মোশন গ্রাফিক্স আর্টিস্ট", roadmap: "motion-graphics", alsoLearn: ["graphic-design", "video-editing"], category: "Video and animation", kind: "freelance",
    why: "Animated logos, explainer videos and ad graphics are in demand from agencies and startups.",
    pay: { hourlyUSD: [20, 40], hourlyLabel: "entry level", projectUSD: [200, 1000], projectNote: "a logo animation", sources: [TWINE("cost-to-hire-a-motion-graphic-designer/")] },
    interests: ["Motion Graphics", "Video Editing", "Graphic Design"] },
  { id: "ai-video", title: "AI video creator", bn: "এআই ভিডিও ক্রিয়েটর", roadmap: "ai-video", alsoLearn: ["video-editing"], category: "Video and animation", kind: "freelance",
    why: "Businesses want quick product visuals and promo clips. Editors who use AI well, and say when they do, deliver faster.",
    pay: { sources: [] },
    interests: ["AI Video and Images", "AI Tools", "Video Editing"] },

  // Photo and audio
  { id: "voice-over", title: "Voice-over artist", bn: "ভয়েস-ওভার আর্টিস্ট", roadmap: "voice-over", alsoLearn: ["english-for-work"], category: "Photo and audio", kind: "freelance",
    why: "Ads, explainers, audiobooks and e-learning need clear voices in Bangla and English.",
    pay: { hourlyUSD: [50, 100], hourlyLabel: "beginner, international rates", projectUSD: [200, 200], projectNote: "a short commercial", sources: [TWINE("voiceover-artists-hourly-rates/")] },
    interests: ["Voice-over and Audio", "English Communication"] },
  { id: "podcast-editor", title: "Podcast and audio editor", bn: "পডকাস্ট ও অডিও এডিটর", roadmap: "voice-over", alsoLearn: ["video-editing"], category: "Photo and audio", kind: "freelance",
    why: "Podcasters and course makers hire editors to clean, cut and mix their recordings every week.",
    pay: { hourlyUSD: [25, 50], hourlyLabel: "basic editing and mixing", sources: [TWINE("podcast-production-hourly-rates/")] },
    interests: ["Voice-over and Audio"] },
  { id: "product-photographer", title: "Product photographer", bn: "প্রোডাক্ট ফটোগ্রাফার", roadmap: "mobile-photography", alsoLearn: ["photo-editing", "ecommerce"], category: "Photo and audio", kind: "freelance",
    why: "Online shops sell with photos. Clean product shots, even from a phone, are paid work.",
    pay: { projectUSD: [50, 150], projectNote: "per image, white-background product shot", sources: [TWINE("how-much-does-product-photography-cost/")] },
    interests: ["Photography", "E-commerce"] },
  { id: "photo-editor", title: "Photo editor and retoucher", bn: "ফটো এডিটর ও রিটাচার", roadmap: "photo-editing", alsoLearn: ["mobile-photography", "graphic-design"], category: "Photo and audio", kind: "freelance",
    why: "Background removal, colour correction and product clean-up are steady remote work for shops and studios.",
    pay: { sources: [] },
    interests: ["Photo Editing", "Photography", "Graphic Design"] },

  // Design
  { id: "graphic-designer", title: "Freelance graphic designer", bn: "ফ্রিল্যান্স গ্রাফিক ডিজাইনার", roadmap: "graphic-design", alsoLearn: ["freelancing"], category: "Design", kind: "freelance",
    why: "Posters, social posts, packaging and print work for shops, events and agencies.",
    pay: { hourlyUSD: [25, 50], hourlyLabel: "entry level", sources: [TWINE("freelance-graphic-designer-hourly-rates/")] },
    interests: ["Graphic Design"] },
  { id: "logo-designer", title: "Logo and brand designer", bn: "লোগো ও ব্র্যান্ড ডিজাইনার", roadmap: "graphic-design", alsoLearn: ["motion-graphics"], category: "Design", kind: "freelance",
    why: "New businesses need a logo, colours and a simple brand kit before anything else.",
    pay: { hourlyUSD: [25, 50], hourlyLabel: "entry level", projectUSD: [50, 300], projectNote: "a logo from a beginner freelancer", sources: [TWINE("logo-designer-hourly-rate/"), TWINE("how-much-does-logo-design-cost/")] },
    interests: ["Graphic Design"] },
  { id: "social-designer", title: "Social media post designer", bn: "সোশ্যাল মিডিয়া পোস্ট ডিজাইনার", roadmap: "graphic-design", alsoLearn: ["social-media-management"], category: "Design", kind: "freelance",
    why: "Pages post every day and need designs that match their brand. A good first freelance job.",
    pay: { sources: [] },
    interests: ["Graphic Design", "Social Media Management"] },
  { id: "uiux-designer", title: "Freelance UI/UX designer", bn: "ফ্রিল্যান্স ইউআই/ইউএক্স ডিজাইনার", roadmap: "ui-ux", alsoLearn: ["graphic-design"], category: "Design", kind: "freelance",
    why: "Startups and agencies hire per screen or per flow, at home and abroad.",
    pay: { hourlyUSD: [25, 50], hourlyLabel: "junior, simple projects", sources: [TWINE("ux-designer-hourly-rate/")] },
    interests: ["UI/UX Design", "Graphic Design", "Research"] },
  { id: "product-designer", title: "Product designer", bn: "প্রোডাক্ট ডিজাইনার", roadmap: "ui-ux", category: "Design", kind: "job",
    why: "Fintech, e-commerce and logistics companies hire designers for their apps.",
    pay: { bdMedianMonthlyBDT: 149298, bdNote: "median total pay, all levels, from 9 salaries", sources: [LEVELS_PD] },
    interests: ["UI/UX Design", "Research", "Business and Entrepreneurship"] },

  // Writing and language
  { id: "content-writer", title: "Content writer", bn: "কন্টেন্ট রাইটার", roadmap: "content-writing", alsoLearn: ["seo", "english-for-work"], category: "Writing and language", kind: "freelance",
    why: "Blogs, websites and newsletters need clear writing in English and Bangla.",
    pay: { hourlyUSD: [15, 40], hourlyLabel: "general content writer", sources: [TWINE("content-creator-hourly-rates/")] },
    interests: ["Content Writing", "English Communication"] },
  { id: "copywriter", title: "Copywriter", bn: "কপিরাইটার", roadmap: "content-writing", alsoLearn: ["digital-marketing"], category: "Writing and language", kind: "freelance",
    why: "Ads, product pages and emails that make people act. Pays more than general writing once you have results.",
    pay: { hourlyUSD: [65, 75], hourlyLabel: "business and marketing writing, US survey", sources: [EFA] },
    interests: ["Content Writing", "Digital Marketing"] },
  { id: "translator", title: "Translator and subtitler", bn: "অনুবাদক ও সাবটাইটেলার", roadmap: "translation-subtitling", alsoLearn: ["english-for-work"], category: "Writing and language", kind: "freelance",
    why: "Bangla and English translation, transcripts and subtitles for videos, NGOs and businesses.",
    pay: { hourlyUSD: [60, 75], hourlyLabel: "translation from English, US survey, not Bangla-specific", sources: [EFA] },
    interests: ["Translation and Subtitles", "English Communication"] },

  // Marketing and sales
  { id: "digital-marketer", title: "Digital marketer", bn: "ডিজিটাল মার্কেটার", roadmap: "digital-marketing", alsoLearn: ["seo", "social-media-management"], category: "Marketing and sales", kind: "freelance",
    why: "Small businesses need someone to bring customers online through pages, search and ads.",
    pay: { hourlyUSD: [25, 50], hourlyLabel: "entry level", sources: [TWINE("digital-marketer-hourly-rates/")] },
    interests: ["Digital Marketing"] },
  { id: "social-media-manager", title: "Social media manager", bn: "সোশ্যাল মিডিয়া ম্যানেজার", roadmap: "social-media-management", alsoLearn: ["graphic-design", "video-editing"], category: "Marketing and sales", kind: "freelance",
    why: "Running Facebook, Instagram and TikTok pages for businesses on a monthly retainer.",
    pay: { hourlyUSD: [25, 40], hourlyLabel: "0 to 2 years of experience", sources: [TWINE("social-media-manager-hourly-rates/")] },
    interests: ["Social Media Management", "Digital Marketing"] },
  { id: "seo-specialist", title: "SEO specialist", bn: "এসইও স্পেশালিস্ট", roadmap: "seo", alsoLearn: ["content-writing", "wordpress"], category: "Marketing and sales", kind: "freelance",
    why: "Businesses pay to be found on Google, and the results are easy to show a client.",
    pay: { hourlyUSD: [50, 75], hourlyLabel: "entry level", sources: [TWINE("seo-expert-hourly-rates/")] },
    interests: ["SEO", "Digital Marketing"] },
  { id: "ads-specialist", title: "Facebook and Google ads specialist", bn: "ফেসবুক ও গুগল অ্যাড স্পেশালিস্ট", roadmap: "digital-marketing", alsoLearn: ["spreadsheets"], category: "Marketing and sales", kind: "freelance",
    why: "Running paid ads that bring sales, and reporting clearly what each taka spent brought back.",
    pay: { hourlyUSD: [25, 50], hourlyLabel: "entry level, pay-per-click work in general", sources: [TWINE("freelance-ppc-expert-hourly-rates/")] },
    interests: ["Digital Marketing"] },
  { id: "ecommerce-manager", title: "Online store manager", bn: "অনলাইন স্টোর ম্যানেজার", roadmap: "ecommerce", alsoLearn: ["mobile-photography", "social-media-management"], category: "Marketing and sales", kind: "freelance",
    why: "Run your own F-commerce page or manage listings, orders and delivery for an online shop.",
    pay: { sources: [] },
    interests: ["E-commerce", "Business and Entrepreneurship"] },

  // Office and admin
  { id: "virtual-assistant", title: "Virtual assistant", bn: "ভার্চুয়াল অ্যাসিস্ট্যান্ট", roadmap: "virtual-assistant", alsoLearn: ["english-for-work", "spreadsheets"], category: "Office and admin", kind: "freelance",
    why: "Busy owners hire help with email, scheduling, research and admin. Reliability matters more than a degree.",
    pay: { sources: [] },
    interests: ["Virtual Assistant and Data Entry", "Office and Spreadsheets", "English Communication"] },
  { id: "data-entry", title: "Data entry specialist", bn: "ডেটা এন্ট্রি স্পেশালিস্ট", roadmap: "virtual-assistant", alsoLearn: ["spreadsheets"], category: "Office and admin", kind: "freelance",
    why: "Fast, accurate entry and clean-up of records for shops, offices and researchers.",
    pay: { sources: [] },
    interests: ["Virtual Assistant and Data Entry", "Office and Spreadsheets"] },
  { id: "excel-specialist", title: "Excel and spreadsheet specialist", bn: "এক্সেল স্পেশালিস্ট", roadmap: "spreadsheets", alsoLearn: ["data-ai"], category: "Office and admin", kind: "freelance",
    why: "Offices and shops need sales sheets, stock trackers and reports built and kept tidy.",
    pay: { sources: [] },
    interests: ["Office and Spreadsheets", "Data Analytics", "Finance"] },

  // Web and software
  { id: "web-developer", title: "Freelance web developer", bn: "ফ্রিল্যান্স ওয়েব ডেভেলপার", roadmap: "frontend", alsoLearn: ["git-github"], category: "Web and software", kind: "freelance",
    why: "Small businesses and online shops need sites, landing pages and dashboards built.",
    pay: { hourlyUSD: [61, 80], hourlyLabel: "front-end developers, all levels", sources: [ARC("front-end")] },
    interests: ["Programming", "UI/UX Design"] },
  { id: "react-developer", title: "Junior React developer", bn: "জুনিয়র রিঅ্যাক্ট ডেভেলপার", roadmap: "frontend", alsoLearn: ["git-github"], category: "Web and software", kind: "job",
    why: "The most common entry-level web role at software companies in Bangladesh.",
    pay: { bdMedianMonthlyBDT: 97180, bdNote: "median total pay for software engineers, all levels, from 59 salaries", sources: [LEVELS_SWE] },
    interests: ["Programming", "Engineering and Technical Skills"] },
  { id: "wordpress-developer", title: "WordPress developer", bn: "ওয়ার্ডপ্রেস ডেভেলপার", roadmap: "wordpress", alsoLearn: ["web-basics", "seo"], category: "Web and software", kind: "freelance",
    why: "A large share of business websites run on WordPress, and owners need them built, fixed and kept safe.",
    pay: { hourlyUSD: [61, 80], hourlyLabel: "WordPress developers, all levels", sources: [ARC("wordpress")] },
    interests: ["WordPress", "Programming"] },
  { id: "backend-developer", title: "Backend developer", bn: "ব্যাকএন্ড ডেভেলপার", roadmap: "backend", alsoLearn: ["git-github"], category: "Web and software", kind: "job",
    why: "Booking, payment and inventory systems behind apps. Software exporters in Bangladesh hire for it.",
    pay: { hourlyUSD: [61, 80], hourlyLabel: "freelance, all levels", bdMedianMonthlyBDT: 97180, bdNote: "median total pay for software engineers, all levels, from 59 salaries", sources: [ARC("back-end"), LEVELS_SWE] },
    interests: ["Programming", "Engineering and Technical Skills"] },

  // Data and AI
  { id: "data-analyst", title: "Data analyst", bn: "ডেটা অ্যানালিস্ট", roadmap: "data-ai", alsoLearn: ["spreadsheets"], category: "Data and AI", kind: "freelance",
    why: "Shops, NGOs and companies need reports and dashboards from messy data.",
    pay: { hourlyUSD: [25, 50], hourlyLabel: "entry level", sources: [TWINE("freelance-data-analyst-rates-a-hiring-guide/")] },
    interests: ["Data Analytics", "Finance", "Research"] },
  { id: "ai-engineer", title: "Junior data or AI engineer", bn: "জুনিয়র ডেটা/এআই ইঞ্জিনিয়ার", roadmap: "data-ai", alsoLearn: ["python-basics"], category: "Data and AI", kind: "job",
    why: "Telecom, fintech and health companies are building data and AI teams.",
    pay: { hourlyUSD: [20, 60], hourlyLabel: "freelance AI developers in Asia", bdMedianMonthlyBDT: 82436, bdNote: "median total pay for data scientists, from 12 salaries", sources: [TWINE("freelance-ai-developer-hourly-rates"), LEVELS_DS] },
    interests: ["Data Analytics", "Programming", "AI Tools"] },

  // Engineering drawing
  { id: "autocad-drafter", title: "AutoCAD drafter", bn: "অটোক্যাড ড্রাফটার", roadmap: "autocad-drafting", category: "Engineering drawing", kind: "job",
    why: "Architecture, construction and engineering firms need people who can draw and update plans accurately.",
    pay: { sources: [] },
    interests: ["Engineering Drawing (CAD)", "Engineering and Technical Skills"] },
  // Careers without a reliable public pay figure yet: the page says so instead of guessing.
  { id: "presentation-designer", title: "Presentation designer", bn: "প্রেজেন্টেশন ডিজাইনার", roadmap: "presentation-design", alsoLearn: ["graphic-design"], category: "Design", kind: "freelance",
    why: "Companies, founders and trainers pay to turn crowded documents into slides people follow.",
    pay: { sources: [] },
    interests: ["Graphic Design"] },
  { id: "lead-specialist", title: "Sales and lead generation specialist", bn: "সেলস ও লিড জেনারেশন স্পেশালিস্ট", roadmap: "sales-outreach", alsoLearn: ["english-for-work", "spreadsheets"], category: "Marketing and sales", kind: "freelance",
    why: "Companies need people who find the right customers and start honest conversations.",
    pay: { sources: [] },
    interests: ["Digital Marketing", "Business and Entrepreneurship"] },
  { id: "project-coordinator", title: "Digital project coordinator", bn: "ডিজিটাল প্রজেক্ট কোঅর্ডিনেটর", roadmap: "project-management", alsoLearn: ["virtual-assistant", "spreadsheets"], category: "Office and admin", kind: "job",
    why: "Websites, campaigns and content teams need someone who keeps work, people and clients on track.",
    pay: { sources: [] },
    interests: ["Business and Entrepreneurship"] },
  { id: "qa-tester", title: "Software tester (QA)", bn: "সফটওয়্যার টেস্টার", roadmap: "software-testing", alsoLearn: ["web-basics", "git-github"], category: "Web and software", kind: "job",
    why: "A way into software teams for careful people: find problems by hand first, then automate the checks.",
    pay: { sources: [] },
    interests: ["Programming", "Engineering and Technical Skills"] },
  { id: "automation-specialist", title: "AI automation specialist", bn: "এআই অটোমেশন স্পেশালিস্ট", roadmap: "ai-automation", alsoLearn: ["spreadsheets", "ai-at-work"], category: "Data and AI", kind: "freelance",
    why: "Small businesses copy orders, messages and reports by hand. You connect their apps and add AI where it is safe.",
    pay: { sources: [] },
    interests: ["AI Tools", "Programming"] },
  { id: "colourist", title: "Video colourist", bn: "ভিডিও কালারিস্ট", roadmap: "davinci-resolve", alsoLearn: ["video-editing"], category: "Video and animation", kind: "freelance",
    why: "Music videos, adverts and films need shots that match and a look that fits the story. The main software has a free version.",
    pay: { sources: [] },
    interests: ["Video Editing"] },
  { id: "ugc-creator", title: "UGC and AI ad creator", bn: "ইউজিসি ও এআই অ্যাড ক্রিয়েটর", roadmap: "ugc-ads", alsoLearn: ["capcut", "scripting-filming", "ai-video"], category: "Marketing and sales", kind: "freelance",
    why: "Brands test many short, natural-looking ads. You can film them on a phone or make scenes with AI, and say so honestly.",
    pay: { sources: [] },
    interests: ["Digital Marketing", "AI Video and Images", "Video Editing"] },
  { id: "ai-app-builder", title: "AI app builder (vibe coder)", bn: "এআই অ্যাপ বিল্ডার", roadmap: "vibe-coding", alsoLearn: ["web-basics", "git-github"], category: "Web and software", kind: "freelance",
    why: "Small businesses need simple sites and tools. You build them with AI, then test and secure them properly.",
    pay: { sources: [] },
    interests: ["AI Tools", "Programming"] },
];

export function getCareer(id: string | undefined): Career | undefined {
  return CAREERS.find((c) => c.id === id);
}

/** The career the learner chose, stored in goals as "Career: <id>". */
export function chosenCareerId(profile: LearnerProfile | null): string | undefined {
  return profile?.goals.find((g) => g.startsWith("Career: "))?.slice(8);
}

/** Date the learner started their current career timeline, stored in goals as "Started: yyyy-mm-dd". */
export function startedOn(profile: LearnerProfile | null): Date | null {
  const raw = profile?.goals.find((g) => g.startsWith("Started: "))?.slice(9);
  const d = raw ? new Date(`${raw}T00:00:00`) : null;
  return d && !isNaN(d.getTime()) ? d : null;
}

/** Profile that follows a roadmap without a listed career: one skill, or a roadmap made for them. */
export function withRoadmap(profile: LearnerProfile, slug: string, title: string, today = new Date()): LearnerProfile {
  const same = Boolean(!chosenCareerId(profile) && profile.goals.includes(`Field: ${slug}`) && startedOn(profile));
  const ymd = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const goals = profile.goals.filter((g) => !g.startsWith("Career: ") && !g.startsWith("Field: ") && (same || !g.startsWith("Started: ")));
  return { ...profile, targetDomain: title, goals: [`Field: ${slug}`, ...(same ? [] : [`Started: ${ymd}`]), ...goals] };
}

/** Profile with the career chosen: sets the track, records the choice and (for a new choice) the start date. */
export function withCareer(profile: LearnerProfile, career: Career, today = new Date()): LearnerProfile {
  const same = chosenCareerId(profile) === career.id;
  const ymd = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const started = same && startedOn(profile) ? null : `Started: ${ymd}`;
  const goals = profile.goals.filter((g) => !g.startsWith("Career: ") && (started ? !g.startsWith("Started: ") : true));
  return {
    ...profile,
    targetDomain: getPublicRoadmap(career.roadmap)?.title ?? profile.targetDomain,
    goals: [`Career: ${career.id}`, `Field: ${career.roadmap}`, ...(started ? [started] : []), ...goals.filter((g) => !g.startsWith("Field: "))],
  };
}

export type CareerMatch = {
  career: Career;
  score: number;
  reasons: string[];
  weeks: number;
  hours: number;
};

function tagged(goals: string[], prefix: string) {
  return goals.find((g) => g.startsWith(`${prefix}: `))?.slice(prefix.length + 2);
}

/**
 * Rank careers for a learner. Simple, explainable rules so every score comes with its reasons:
 * the field they picked, their interests, job vs freelancing, and how long it takes at their pace.
 */
export function matchCareers(profile: LearnerProfile, fieldSlug: string): CareerMatch[] {
  const scope = tagged(profile.goals, "Scope");
  const perWeek = Math.max(1, profile.hoursPerWeek);
  const fieldGroup = getPublicRoadmap(fieldSlug)?.group;

  return CAREERS.map((career) => {
    let score = 35;
    const reasons: string[] = [];

    if (career.roadmap === fieldSlug) {
      score += 30;
      reasons.push("The field you said you want to learn");
    } else if (career.alsoLearn?.includes(fieldSlug) || career.category === fieldGroup) {
      score += 12;
      reasons.push("Close to the field you picked");
    }
    const shared = career.interests.filter((i) => profile.interests.includes(i));
    if (shared.length) {
      score += Math.min(20, shared.length * 8);
      reasons.push(`Fits your interest in ${shared.slice(0, 2).join(" and ")}`);
    }
    if ((scope === "freelance" && career.kind === "freelance") || (scope === "job" && career.kind === "job")) {
      score += 10;
      reasons.push(career.kind === "freelance" ? "Matches your goal to freelance" : "Matches your goal to get a job");
    } else if (scope === "business" && career.kind === "freelance") {
      score += 6;
      reasons.push("Freelancing is a good first step to your own business");
    }

    const roadmap = getPublicRoadmap(career.roadmap);
    const hours = roadmap ? studyHours(roadmap.sections) : 0;
    // Same week count the timeline shows: study topics plus stage projects at this pace.
    const weeks = roadmap ? buildTimeline(roadmap.sections, perWeek).totalWeeks : 0;
    if (weeks > 0 && weeks <= 26) {
      score += 5;
      reasons.push(`Its main skill takes about ${Math.max(1, Math.round(weeks / 4.3))} month${Math.round(weeks / 4.3) > 1 ? "s" : ""} at your pace`);
    }

    return { career, score: Math.min(98, score), reasons, weeks, hours };
  })
    .filter((m) => getPublicRoadmap(m.career.roadmap))
    .sort((a, b) => b.score - a.score || a.weeks - b.weeks);
}

/** One line describing a career's pay, or null when no source gives a figure. */
export function payLine(pay: CareerPay): string | null {
  const usd = ([a, b]: [number, number]) => (a === b ? `$${a}` : `$${a} to $${b}`);
  if (pay.hourlyUSD) return `${usd(pay.hourlyUSD)} an hour${pay.hourlyLabel ? ` (${pay.hourlyLabel})` : ""}`;
  if (pay.projectUSD) return `${usd(pay.projectUSD)} for ${pay.projectNote ?? "a project"}`;
  if (pay.bdMedianMonthlyBDT) return `৳${pay.bdMedianMonthlyBDT.toLocaleString("en-IN")} a month in Bangladesh (${pay.bdNote})`;
  return null;
}

// ---------------------------------------------------------------------------
// Timeline: the roadmap laid out week by week at the learner's pace
// ---------------------------------------------------------------------------

export type TimelineStage = {
  id: string;
  title: string;
  summary: string;
  startWeek: number;
  endWeek: number;
  topics: { id: string; title: string; hours: number; week: number }[];
  project?: { title: string; weeks: number; startWeek: number };
};

export function buildTimeline(sections: RoadmapSection[], hoursPerWeek: number): { stages: TimelineStage[]; totalWeeks: number } {
  const perWeek = Math.max(1, hoursPerWeek);
  let used = 0; // hours used so far
  const weekOf = (h: number) => Math.floor(h / perWeek) + 1;

  const stages = sections.map((s) => {
    const startWeek = weekOf(used);
    const topics = s.topics.map((t) => {
      const m = t.duration?.match(/^(\d+(?:\.\d+)?) hours?$/);
      const hours = m ? parseFloat(m[1]) : 4;
      const week = weekOf(used);
      used += hours;
      return { id: t.id, title: t.title, hours, week };
    });
    let project: TimelineStage["project"];
    if (s.project) {
      const pw = parseInt(s.project.duration, 10) || 1;
      // A project starts on a fresh week and takes its stated weeks.
      used = Math.ceil(used / perWeek) * perWeek;
      project = { title: s.project.title, weeks: pw, startWeek: weekOf(used) };
      used += pw * perWeek;
    }
    const endWeek = Math.max(startWeek, weekOf(Math.max(0, used - 0.01)));
    return { id: s.id, title: s.title, summary: s.summary, startWeek, endWeek, topics, project };
  });

  return { stages, totalWeeks: stages.length ? stages[stages.length - 1].endWeek : 0 };
}
