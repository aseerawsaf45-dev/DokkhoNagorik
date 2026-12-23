import type { PublicRoadmap } from "../types";

export const socialMediaManagementRoadmap: PublicRoadmap = {
  slug: "social-media-management",
  kind: "skill",
  group: "Marketing and sales",
  interests: ["Social Media Management"],
  title: "Social media management",
  bangla: "সোশ্যাল মিডিয়া ম্যানেজমেন্ট",
  audience:
    "For people who want to run Facebook, Instagram, TikTok and YouTube pages for small businesses, or for their own brand.",
  summary:
    "Planning a month of content, writing posts, making simple designs and reels, replying to the community, scheduling, reading insights and sending a clear monthly report, ending with a full month of page management for a local business.",
  prerequisites:
    "A smartphone, everyday use of Facebook or Instagram, and comfort writing short messages in Bangla and simple English.",
  outcomes: [
    "Plan a monthly content calendar built on a business's goals and customers",
    "Write posts and make simple designs and reels that look consistent and are easy to read on a phone",
    "Schedule posts and handle comments and messages politely and quickly",
    "Read page insights and turn them into a one-page monthly report with next steps",
    "Work with client accounts safely, and use only music, photos and faces you have permission to use",
  ],
  tools: ["Meta Business Suite", "Canva (free plan)", "CapCut", "YouTube Studio", "Google Sheets"],
  software: [
    { name: "Meta Business Suite", stage: "start", free: true, phone: true, use: "Post, schedule, reply and read insights for Facebook and Instagram." },
    { name: "Canva", stage: "start", free: true, phone: true, use: "Make post designs, story graphics and simple templates." },
    { name: "CapCut", stage: "start", free: true, phone: true, use: "Edit reels and short videos with captions." },
    { name: "YouTube Studio", stage: "start", free: true, phone: true, use: "Upload, manage comments and read analytics on YouTube." },
    { name: "Google Sheets", stage: "start", free: true, phone: true, use: "Keep the content calendar and monthly numbers." },
    { name: "Buffer", stage: "grow", free: true, phone: true, use: "Schedule posts across several platforms from one place." },
    { name: "Hootsuite", stage: "pro", phone: true, use: "Manage many client accounts, team approvals and reports." },
    { name: "Adobe Premiere Pro", stage: "pro", use: "Edit longer or more polished videos for bigger clients." },
  ],
  sections: [
    {
      id: "smm-create",
      title: "Plan and create",
      summary: "Understand each platform, plan a month ahead and make posts people stop for.",
      topics: [
        {
          id: "smm-platforms",
          title: "How each platform works",
          summary:
            "Facebook, Instagram, TikTok and YouTube reward different formats and reach different people. Knowing the difference lets you pick the right platforms for a client instead of posting the same thing everywhere.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Feed posts, stories, reels and shorts",
            "Pages, profiles and channels",
            "Followers versus reach",
            "Which platform suits which business",
          ],
          checks: [
            "Explain in plain words how the four platforms differ for a small shop",
            "Recommend two platforms for a given business and say why",
            "Name the post formats each platform supports",
          ],
          resources: [
            { title: "Meta Blueprint (free courses)", url: "https://www.facebookblueprint.com/", kind: "Course" },
            { title: "TikTok for Business: Resource Center", url: "https://ads.tiktok.com/resources/", kind: "Article" },
            { title: "YouTube for Creators", url: "https://www.youtube.com/creators/", kind: "Article" },
          ],
        },
        {
          id: "smm-strategy",
          title: "Brand voice, content pillars and the calendar",
          summary:
            "Deciding how a business sounds, the few themes it posts about and when each post goes out. A written plan keeps a page consistent and makes client approval quick.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Brand voice and tone",
            "Three to five content pillars",
            "Posting frequency you can keep up",
            "Festivals, seasons and offers",
            "Calendar in a spreadsheet",
          ],
          checks: [
            "Write a short voice guide for a business with words to use and avoid",
            "Choose content pillars and give two post ideas for each",
            "Build a four-week calendar with date, platform, format, caption idea and status",
          ],
          resources: [
            { title: "HubSpot Academy: Social media courses", url: "https://academy.hubspot.com/courses/social-media", kind: "Course" },
            { title: "Buffer resources: social media guides", url: "https://buffer.com/resources/", kind: "Article" },
            { title: "GCFGlobal LearnFree: Google Sheets", url: "https://www.learnfree.org/series/google-sheets", kind: "Course" },
          ],
        },
        {
          id: "smm-writing",
          title: "Writing posts and captions",
          summary:
            "Short captions with a strong first line, one clear message and one action. Good writing is what turns a nice photo into a message or an order.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Hooks in the first line",
            "One message per post",
            "Calls to action",
            "Bangla, English and mixed captions",
            "Hashtags used sparingly",
          ],
          checks: [
            "Write three versions of a caption for the same product and explain which is strongest",
            "Cut a long caption to half its length without losing the point",
            "End every post with one clear thing for the reader to do",
          ],
          resources: [
            { title: "HubSpot Academy: Social media courses", url: "https://academy.hubspot.com/courses/social-media", kind: "Course" },
            { title: "Meta Blueprint (free courses)", url: "https://www.facebookblueprint.com/", kind: "Course" },
          ],
        },
        {
          id: "smm-design",
          title: "Simple post designs in Canva",
          summary:
            "Layout, readable text, brand colours and reusable templates for posts and stories. Clean, consistent designs make a small business look trustworthy.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Visual hierarchy",
            "Text size and contrast on a phone",
            "Brand colours and fonts",
            "Templates for repeat posts",
            "Square, portrait and story sizes",
          ],
          checks: [
            "Design a set of three posts that clearly belong to the same brand",
            "Make a template the client can reuse for weekly offers",
            "Check that every design is readable on a small phone screen",
          ],
          resources: [
            { title: "Canva Learn", url: "https://www.canva.com/learn/", kind: "Article" },
            { title: "Canva Help Center", url: "https://www.canva.com/help/", kind: "Docs" },
          ],
        },
        {
          id: "smm-reels",
          title: "Reels and short videos",
          summary:
            "Planning, filming on a phone and editing short vertical videos with captions. Short video is often how pages reach new people, and clients ask for it every month.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Hook in the first seconds",
            "Steady phone filming and natural light",
            "Cutting to the point",
            "Burned-in captions",
            "Safe areas for text",
          ],
          checks: [
            "Plan, film and edit a 20 to 30 second product reel in CapCut",
            "Add captions that stay clear of the app buttons",
            "Turn one filming session into three different short videos",
          ],
          resources: [
            { title: "CapCut resources and tutorials", url: "https://www.capcut.com/resource", kind: "Article" },
            { title: "YouTube for Creators", url: "https://www.youtube.com/creators/", kind: "Article" },
          ],
        },
      ],
      project: {
        title: "Two-week content pack",
        brief: "Create two weeks of content for a practice bookshop page.",
        deliverables: ["Calendar with ten post ideas", "Four finished posts with captions", "One short vertical video or storyboard"],
        duration: "1 week",
      },
    },
    {
      id: "smm-run",
      title: "Run the pages",
      summary: "Set up access safely, publish on time and look after the community.",
      topics: [
        {
          id: "smm-access",
          title: "Page setup, roles and safe access",
          summary:
            "Complete page details, giving and removing access through official roles and protecting accounts. Never asking for a client's password keeps both of you safe.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Complete page and profile details",
            "Page roles and business access",
            "Two-factor authentication",
            "Handing access back when work ends",
          ],
          checks: [
            "Fill in a page's description, hours, contact details and links correctly",
            "Explain how a client can give you access without sharing a password",
            "Turn on two-factor authentication on your own accounts",
          ],
          resources: [
            { title: "Meta Blueprint (free courses)", url: "https://www.facebookblueprint.com/", kind: "Course" },
          ],
        },
        {
          id: "smm-schedule",
          title: "Scheduling and publishing",
          summary:
            "Loading a week or month of posts into a scheduler and checking them before they go out. Scheduling frees time for replies and new ideas.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Meta Business Suite planner",
            "Multi-platform schedulers",
            "Best times from your own insights",
            "Client approval before posting",
            "Final checks for spelling, links and prices",
          ],
          checks: [
            "Schedule a week of Facebook and Instagram posts in Meta Business Suite",
            "Run a simple approval step where the client signs off before posts are scheduled",
            "Find and fix a wrong price or link before a post goes live",
          ],
          resources: [
            { title: "Meta Blueprint (free courses)", url: "https://www.facebookblueprint.com/", kind: "Course" },
            { title: "Buffer resources: social media guides", url: "https://buffer.com/resources/", kind: "Article" },
            { title: "Hootsuite Academy", url: "https://education.hootsuite.com/", kind: "Course" },
          ],
        },
        {
          id: "smm-community",
          title: "Comments, messages and difficult replies",
          summary:
            "Answering questions quickly, handling complaints calmly and knowing what to pass to the owner. How a page replies is often what decides whether someone buys.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Saved replies for common questions",
            "Response time",
            "Handling complaints in public and in private",
            "Spam, abuse and when to hide or report",
            "When to pass a message to the owner",
          ],
          checks: [
            "Write saved replies for price, delivery and stock questions",
            "Reply to an angry comment in a calm way and move the details to private messages",
            "Agree with a client which questions you answer and which go to them",
          ],
          resources: [
            { title: "Meta Blueprint (free courses)", url: "https://www.facebookblueprint.com/", kind: "Course" },
            { title: "HubSpot Academy: Social media courses", url: "https://academy.hubspot.com/courses/social-media", kind: "Course" },
          ],
        },
        {
          id: "smm-rules",
          title: "Copyright, consent and platform rules",
          summary:
            "Using only music, photos and clips you have rights to, asking before showing people, labelling paid promotions and following community rules. Breaking these can get posts removed or a page restricted.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Music and image licences",
            "Consent from people shown, especially children",
            "Labelling sponsored posts",
            "Disclosing AI-made images",
            "Community guidelines",
          ],
          checks: [
            "Find music that is cleared for business use on a platform",
            "Get and keep written consent before posting a customer's photo",
            "Explain to a client why a paid partnership must be labelled",
          ],
          resources: [
            { title: "YouTube সহায়তা: YouTube-এ কপিরাইট", url: "https://support.google.com/youtube/answer/2797466?hl=bn", kind: "Docs", bangla: true },
            {
              title: "YouTube সহায়তা: পেড প্রোডাক্ট প্লেসমেন্ট, স্পনসরশিপ ও এন্ডোর্সমেন্ট",
              url: "https://support.google.com/youtube/answer/154235?hl=bn",
              kind: "Docs",
              bangla: true,
            },
            { title: "TikTok Community Guidelines", url: "https://www.tiktok.com/community-guidelines/en", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Two weeks of posts for a clothing boutique",
        brief:
          "A small women's clothing boutique sells through a Facebook page and an Instagram account but posts only when new stock arrives. Plan and prepare two weeks of content in its voice. Use a made-up shop name and your own or properly licensed photos, and label any mock prices.",
        deliverables: [
          "A one-page voice guide and three content pillars",
          "A two-week calendar in a spreadsheet",
          "Eight finished post designs and two reels with captions",
          "A list of saved replies for common customer questions",
          "Screenshots of the posts scheduled in Meta Business Suite",
        ],
        duration: "1 week",
      },
    },
    {
      id: "smm-measure",
      title: "Measure, report and work with clients",
      summary: "Show what worked, plan the next month and run the work like a professional.",
      topics: [
        {
          id: "smm-insights",
          title: "Reading insights",
          summary:
            "Reach, engagement, video retention, follows and messages, and which of them matter for a client's goal. Insights tell you what to post more of and what to stop.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Reach and impressions",
            "Engagement and saves",
            "Video retention",
            "Messages and link clicks as results",
            "Comparing post types fairly",
          ],
          checks: [
            "Find the three best and three weakest posts of a month and explain why",
            "Read a video's retention chart and say where viewers left",
            "Pick the one number that matters most for a given business goal",
          ],
          resources: [
            { title: "Meta Blueprint (free courses)", url: "https://www.facebookblueprint.com/", kind: "Course" },
            {
              title: "YouTube Help: Measure key moments for audience retention",
              url: "https://support.google.com/youtube/answer/9314415",
              kind: "Docs",
            },
          ],
        },
        {
          id: "smm-report",
          title: "The monthly client report",
          summary:
            "A short report with the key numbers, what they mean and the plan for next month. Clear reports are what keep clients paying month after month.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Three to five key numbers",
            "Comparing with last month",
            "Simple charts",
            "Plain-language findings",
            "Next month's plan",
          ],
          checks: [
            "Build a one-page report from page insights in a spreadsheet",
            "Write three findings a shop owner can understand without help",
            "Turn findings into two concrete changes for next month",
          ],
          resources: [
            { title: "Google Sheets Help: Add and edit a chart", url: "https://support.google.com/docs/answer/63824", kind: "Docs" },
            { title: "HubSpot Academy: Social media courses", url: "https://academy.hubspot.com/courses/social-media", kind: "Course" },
          ],
        },
        {
          id: "smm-boost",
          title: "Boosting posts on a small budget",
          summary:
            "When a boost is worth it, choosing a goal and audience, and setting a firm spending limit. Many small clients ask for this, and wasted money is quickly blamed on the page manager.",
          duration: "3 hours",
          level: "optional",
          concepts: [
            "Boost versus a full ad campaign",
            "Choosing the goal",
            "Local audiences",
            "Daily and total budget limits",
          ],
          checks: [
            "Decide which of a month's posts is worth boosting and say why",
            "Set up a draft boost with a goal, audience and budget limit",
            "Explain what a small test budget can and cannot show",
          ],
          resources: [
            { title: "Meta Blueprint (free courses)", url: "https://www.facebookblueprint.com/", kind: "Course" },
          ],
        },
        {
          id: "smm-clients",
          title: "Working with clients",
          summary:
            "Agreeing on scope, approvals, response times and what is included each month. Clear agreements prevent unpaid extra work and arguments.",
          duration: "3 hours",
          level: "recommended",
          concepts: [
            "Scope of monthly work",
            "Approval steps and deadlines",
            "Tracking your hours",
            "Keeping client data private",
            "Ending a contract cleanly",
          ],
          checks: [
            "Write a one-page service agreement listing what is and is not included",
            "Track the hours one client takes in a month",
            "Hand back all access and files at the end of a job",
          ],
          resources: [
            { title: "HubSpot Academy (free courses)", url: "https://academy.hubspot.com/", kind: "Course" },
          ],
        },
      ],
      project: {
        title: "One month of page management for a home bakery",
        brief:
          "A home bakery takes cake orders through Facebook messages and wants an Instagram account and a TikTok presence too. Run (or fully simulate) one month of page management: plan, create, schedule, reply and report. Use a made-up business name and label any mock numbers as mock.",
        deliverables: [
          "A one-page service agreement and approval process",
          "A four-week calendar across three platforms",
          "Twelve posts and four reels, ready or scheduled",
          "A saved-replies sheet for order questions",
          "A one-page monthly report with numbers, findings and next month's plan",
        ],
        duration: "4 weeks",
      },
    },
  ],
};
