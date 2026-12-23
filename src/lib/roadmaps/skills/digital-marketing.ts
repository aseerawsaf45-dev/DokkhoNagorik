import type { PublicRoadmap } from "../types";

export const digitalMarketingRoadmap: PublicRoadmap = {
  slug: "digital-marketing",
  kind: "skill",
  group: "Marketing and sales",
  interests: ["Digital Marketing", "Business and Entrepreneurship"],
  title: "Digital marketing",
  bangla: "ডিজিটাল মার্কেটিং",
  audience:
    "For people who want to help small businesses find customers online, or market their own business.",
  summary:
    "Who the customer is, which channels reach them, how to run a page, search listing, ads and messages, and how to measure results, ending with a one-month plan for a local shop.",
  prerequisites:
    "Basic use of Facebook and Google search, and comfort reading simple English; no marketing background is needed.",
  outcomes: [
    "Describe a business's customers and offer in a way that guides every post and ad",
    "Run a business Facebook page and a Google Business Profile",
    "Set up a small paid ad with a clear goal and budget limit",
    "Track results with links and analytics and report them in plain words",
  ],
  tools: ["Meta Business Suite", "Google Business Profile", "Google Analytics", "Google Sheets", "Canva (free plan)"],
  software: [
    { name: "Meta Business Suite", stage: "start", free: true, phone: true, use: "Posting and insights for Facebook and Instagram" },
    { name: "Canva", stage: "start", free: true, phone: true, use: "Ad and post designs" },
    { name: "Google Business Profile", stage: "start", free: true, use: "Showing a shop on Google Maps and Search" },
    { name: "Google Analytics", stage: "grow", free: true, use: "Measuring website visits and sales" },
    { name: "Meta Ads Manager", stage: "grow", use: "Running and tracking paid ads" },
    { name: "Google Ads", stage: "grow", use: "Search and YouTube ads" },
    { name: "Semrush or Ahrefs", stage: "pro", use: "Keyword and competitor research" },
  ],
  sections: [
    {
      id: "dm-start",
      title: "Foundations",
      summary: "Know who you are selling to and plan before you post.",
      topics: [
        {
          id: "dm-customer",
          title: "Customers, offer and the buying journey",
          summary:
            "Who buys, why they buy and the steps from first seeing a business to paying. Every later choice about channels, posts and ads depends on this.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Target customer description",
            "Value proposition",
            "Awareness, consideration, purchase",
            "Repeat customers",
          ],
          checks: [
            "Write a one-paragraph description of a shop's main customer",
            "State a business's offer in one sentence a customer would understand",
            "Map the steps a customer takes from seeing a post to placing an order",
          ],
          resources: [
            { title: "HubSpot Academy (free marketing courses)", url: "https://academy.hubspot.com/", kind: "Course" },
            { title: "Google Skillshop", url: "https://skillshop.withgoogle.com/", kind: "Course" },
          ],
        },
        {
          id: "dm-channels",
          title: "Choosing channels",
          summary:
            "Social media, search, maps, messaging, email and marketplaces each do a different job. Small budgets work best on one or two channels done well.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Owned, earned and paid channels",
            "Social versus search intent",
            "Messaging apps as a sales channel",
            "Picking one or two channels to start",
          ],
          checks: [
            "Recommend two channels for a given business and explain why",
            "Say which channel suits people who are already looking to buy",
            "List what each channel costs in time and money to run each week",
          ],
          resources: [
            { title: "Meta Blueprint (free courses)", url: "https://www.facebookblueprint.com/", kind: "Course" },
            { title: "HubSpot Academy (free marketing courses)", url: "https://academy.hubspot.com/", kind: "Course" },
          ],
        },
        {
          id: "dm-content-plan",
          title: "Content calendar",
          summary:
            "Planning a month of posts around offers, questions customers ask and seasons. A plan keeps a page active without daily panic.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Content pillars",
            "Monthly calendar in a spreadsheet",
            "Festivals and seasonal moments",
            "Reusing content across channels",
          ],
          checks: [
            "Build a four-week calendar in a spreadsheet with dates, channel and post idea",
            "Balance selling posts with helpful or behind-the-scenes posts",
            "Plan posts around one upcoming festival or season",
          ],
          resources: [
            { title: "GCFGlobal LearnFree: Google Sheets", url: "https://www.learnfree.org/series/google-sheets", kind: "Course" },
            { title: "HubSpot Academy (free marketing courses)", url: "https://academy.hubspot.com/", kind: "Course" },
          ],
        },
      ],
      project: {
        title: "Marketing plan for a pickle seller",
        brief: "Plan one month of marketing for a practice home pickle business with almost no budget.",
        deliverables: ["One-paragraph customer description", "Two chosen channels, with reasons", "Four-week content calendar"],
        duration: "1 week",
      },
    },
    {
      id: "dm-channels-section",
      title: "Running the channels",
      summary: "Set up and run the channels most small businesses use.",
      topics: [
        {
          id: "dm-social",
          title: "Facebook and Instagram for business",
          summary:
            "Setting up a business page, posting, replying to messages and reading page insights. For many small shops this is the main storefront.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Business page setup",
            "Meta Business Suite",
            "Scheduling posts",
            "Replying to comments and messages",
            "Page insights",
          ],
          checks: [
            "Set up a complete business page with hours, contact details and a clear cover image",
            "Schedule a week of posts in Meta Business Suite",
            "Write polite, quick replies to common customer questions",
          ],
          resources: [
            { title: "Meta Blueprint (free courses)", url: "https://www.facebookblueprint.com/", kind: "Course" },
          ],
        },
        {
          id: "dm-seo",
          title: "Search and maps: SEO and Google Business Profile",
          summary:
            "How people find businesses on Google search and Maps, and how to help them. A complete business profile with reviews can bring walk-in and phone customers at no cost.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "How search works",
            "Keywords and search intent",
            "Titles and descriptions",
            "Google Business Profile",
            "Reviews and replies",
          ],
          checks: [
            "Create or improve a Google Business Profile with correct hours, photos and category",
            "List ten phrases customers might search for a given business",
            "Explain what makes a page helpful to searchers, not just stuffed with keywords",
          ],
          resources: [
            {
              title: "Google Search Central: SEO starter guide",
              url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
              kind: "Docs",
            },
            {
              title: "Google Business Profile Help: Sign up for Business Profile",
              url: "https://support.google.com/business/answer/10514137",
              kind: "Docs",
            },
            {
              title: "GCFGlobal LearnFree: SEO basics for beginners",
              url: "https://www.learnfree.org/series/seo-basics-for-beginners",
              kind: "Course",
            },
          ],
        },
        {
          id: "dm-ads",
          title: "Paid ads basics",
          summary:
            "Campaign goals, audiences, budgets and ad creative on Meta and Google. Small ad budgets disappear fast without a clear goal and a spending limit.",
          duration: "6 hours",
          level: "recommended",
          concepts: [
            "Campaign objectives",
            "Audience targeting",
            "Daily and lifetime budgets",
            "Ad creative and copy",
            "Testing one change at a time",
          ],
          checks: [
            "Set up a draft campaign with one objective, one audience and a fixed budget",
            "Write two versions of an ad to compare",
            "Explain to a client what result they can and cannot expect from a small test budget",
          ],
          resources: [
            { title: "Meta Blueprint (free courses)", url: "https://www.facebookblueprint.com/", kind: "Course" },
            { title: "Google Ads Help", url: "https://support.google.com/google-ads/", kind: "Docs" },
            { title: "Google Skillshop", url: "https://skillshop.withgoogle.com/", kind: "Course" },
          ],
        },
        {
          id: "dm-email",
          title: "Email and messaging lists",
          summary:
            "Building a list of past customers with their permission and sending useful updates. Repeat customers are cheaper to reach than new ones.",
          duration: "3 hours",
          level: "optional",
          concepts: [
            "Consent and opt-out",
            "Segmenting a customer list",
            "Writing short update messages",
            "Not spamming",
          ],
          checks: [
            "Collect customer contacts with clear permission",
            "Write a short offer message with one action and an easy way to stop messages",
            "Explain why buying contact lists is a bad idea",
          ],
          resources: [
            { title: "HubSpot Academy (free marketing courses)", url: "https://academy.hubspot.com/", kind: "Course" },
          ],
        },
      ],
      project: {
        title: "Set up a practice launch",
        brief: "Prepare everything a practice shop needs to go live. Build drafts only: publish nothing and spend no money.",
        deliverables: ["Page description and three posts", "Search and Google profile text", "Ad plan with audience, budget and stop rule"],
        duration: "1 week",
      },
    },
    {
      id: "dm-measure",
      title: "Measuring and reporting",
      summary: "Show what worked, cut what did not, and market honestly.",
      topics: [
        {
          id: "dm-analytics",
          title: "Analytics and tracked links",
          summary:
            "Google Analytics basics and tagging links so you know which post or ad brought a visit. Clients keep paying marketers who can show where results came from.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Google Analytics setup",
            "Sessions, users and conversions",
            "UTM parameters",
            "Platform insights versus site analytics",
          ],
          checks: [
            "Add Google Analytics to a simple website",
            "Create tagged links for a Facebook post and an ad and see them in reports",
            "Say which number matters most for a given campaign goal",
          ],
          resources: [
            {
              title: "Analytics Help: Set up Analytics for a website",
              url: "https://support.google.com/analytics/answer/9304153",
              kind: "Docs",
            },
            {
              title: "Analytics Help: Collect campaign data with custom URLs",
              url: "https://support.google.com/analytics/answer/10917952",
              kind: "Docs",
            },
            { title: "Google Analytics campaign URL builder", url: "https://ga-dev-tools.google/campaign-url-builder/", kind: "Practice" },
          ],
        },
        {
          id: "dm-report",
          title: "Simple monthly reports",
          summary:
            "Turning numbers into a one-page report with what happened, why and what to do next. Small business owners want decisions, not dashboards.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Choosing three to five key numbers",
            "Comparing with last month",
            "Charts in a spreadsheet",
            "Next steps",
          ],
          checks: [
            "Build a one-page report from page insights and a spreadsheet",
            "Write three plain-language findings and one recommendation",
            "Avoid reporting numbers that do not connect to the business goal",
          ],
          resources: [
            { title: "Google Sheets Help: Add and edit a chart", url: "https://support.google.com/docs/answer/63824", kind: "Docs" },
          ],
        },
        {
          id: "dm-ethics",
          title: "Honest marketing and platform rules",
          summary:
            "Truthful claims, customer privacy and following ad policies. Misleading ads can get an ad account blocked and damage a business's name.",
          duration: "2 hours",
          level: "core",
          concepts: [
            "No false or exaggerated claims",
            "Fake reviews and bought followers",
            "Customer data and privacy",
            "Ad policy rejections",
          ],
          checks: [
            "Rewrite an exaggerated ad claim into one the business can prove",
            "Explain to a client why buying followers or reviews hurts them",
            "Handle customer phone numbers and addresses carefully and only for the stated purpose",
          ],
          resources: [
            {
              title: "Google Search Central: Creating helpful, reliable, people-first content",
              url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
              kind: "Docs",
            },
            { title: "Meta Blueprint (free courses)", url: "https://www.facebookblueprint.com/", kind: "Course" },
          ],
        },
      ],
      project: {
        title: "One-month marketing plan for a local stationery shop",
        brief:
          "A stationery and photocopy shop near a school has a Facebook page it rarely updates and no Google listing. Write and partly carry out a one-month plan to bring in more students and parents. Use a made-up shop name and mock data where real numbers are not available, and label them as mock.",
        deliverables: [
          "A one-page customer and offer summary",
          "A four-week content calendar in a spreadsheet",
          "Eight ready-to-post captions and designs",
          "A draft Google Business Profile listing (text and photo list)",
          "A small test ad set-up with objective, audience and budget written out",
          "A one-page report template with the numbers you would track and why",
        ],
        duration: "2 weeks",
      },
    },
  ],
};
