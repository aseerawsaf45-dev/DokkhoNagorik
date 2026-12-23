import type { PublicRoadmap } from "../types";

export const seoRoadmap: PublicRoadmap = {
  slug: "seo",
  kind: "skill",
  group: "Marketing and sales",
  interests: ["SEO"],
  title: "Search engine optimisation (SEO)",
  bangla: "সার্চ ইঞ্জিন অপটিমাইজেশন (এসইও)",
  audience:
    "For people who want to help small businesses and websites get found on Google search and Maps, as a freelancer or in an agency.",
  summary:
    "How search works, keyword research, writing and improving pages, technical basics, local SEO with Google Business Profile, links, and measuring with Search Console and Analytics, ending with a full SEO audit and report for a local business.",
  prerequisites:
    "Comfort using a computer and a browser, and reading simple English; knowing how to edit a page in WordPress or a similar site builder helps but is not required.",
  outcomes: [
    "Find the words customers really search for and match each to the right page",
    "Improve a page's title, description, headings, content and internal links",
    "Check a site for common crawling, indexing, mobile and speed problems",
    "Set up and improve a Google Business Profile for local search",
    "Track search results in Search Console and Analytics and write an honest SEO report",
  ],
  tools: ["Google Search Console", "Google Analytics", "Google Business Profile", "Google Keyword Planner", "Google Sheets"],
  software: [
    { name: "Google Search Console", stage: "start", free: true, use: "See how a site appears in Google, which searches bring clicks, and indexing problems." },
    { name: "Google Analytics", stage: "start", free: true, phone: true, use: "Measure what visitors from search do on the site." },
    { name: "Google Business Profile", stage: "start", free: true, use: "Manage a business's listing on Google search and Maps." },
    { name: "Google Keyword Planner", stage: "start", free: true, use: "Find keyword ideas and rough search volumes." },
    { name: "Google Trends", stage: "start", free: true, use: "Compare interest in search terms over time and by place." },
    { name: "PageSpeed Insights", stage: "grow", free: true, use: "Test page speed and Core Web Vitals on mobile and desktop." },
    { name: "Screaming Frog SEO Spider", stage: "grow", free: true, use: "Crawl a site to find broken links, missing titles and other issues." },
    { name: "Ahrefs", stage: "pro", use: "Research keywords, competitors and backlinks in depth." },
    { name: "Semrush", stage: "pro", use: "Track rankings, audit sites and research competitors for clients." },
  ],
  sections: [
    {
      id: "seo-basics",
      title: "How search works",
      summary: "Understand how Google finds pages and what searchers want before changing anything.",
      topics: [
        {
          id: "seo-search",
          title: "Crawling, indexing and ranking",
          summary:
            "How Google discovers pages, stores them and chooses what to show for a search. Knowing this helps you explain to a client why a page is missing and what can fix it.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Crawling and indexing",
            "Ranking and search results",
            "Organic versus paid results",
            "What SEO can and cannot promise",
          ],
          checks: [
            "Explain in plain words the steps from publishing a page to it appearing in Google",
            "Check whether a given page is in Google's index",
            "Tell a client honestly why no one can guarantee the top spot",
          ],
          resources: [
            {
              title: "Google Search Central: In-depth guide to how Google Search works",
              url: "https://developers.google.com/search/docs/fundamentals/how-search-works",
              kind: "Docs",
            },
            {
              title: "Google Search Central: SEO starter guide",
              url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
              kind: "Docs",
            },
            { title: "GCFGlobal LearnFree: SEO basics for beginners", url: "https://www.learnfree.org/series/seo-basics-for-beginners", kind: "Course" },
          ],
        },
        {
          id: "seo-keywords",
          title: "Keyword research and search intent",
          summary:
            "Finding the phrases real customers type, in Bangla, English and transliterated Bangla, and working out what they want. Good keyword choices decide which pages are worth writing at all.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Search intent: know, go, do, buy",
            "Head terms and long-tail phrases",
            "Local and language variations",
            "Search volume and competition",
            "Keyword-to-page mapping",
          ],
          checks: [
            "Build a keyword list of 30 phrases for a local business in a spreadsheet",
            "Label each phrase by intent and match it to one page",
            "Use Keyword Planner and Google Trends to compare two phrases",
          ],
          resources: [
            { title: "Google Ads Help: Use Keyword Planner", url: "https://support.google.com/google-ads/answer/7337243", kind: "Docs" },
            { title: "Google Trends", url: "https://trends.google.com/", kind: "Practice" },
            { title: "Moz: Beginner's guide to SEO", url: "https://moz.com/beginners-guide-to-seo", kind: "Article" },
          ],
        },
        {
          id: "seo-content",
          title: "Writing helpful content",
          summary:
            "Pages that answer the searcher's question clearly, show real experience and are easy to read. Google aims to reward content made for people, so this is the heart of lasting SEO.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "People-first content",
            "Experience and trust signals",
            "Clear structure and headings",
            "Updating old pages",
            "AI-assisted writing, checked by a person",
          ],
          checks: [
            "Rewrite a thin service page so it answers the top questions customers ask",
            "Spot keyword stuffing and fix it",
            "Explain when AI help in writing is fine and what must still be checked by hand",
          ],
          resources: [
            {
              title: "Google Search Central: Creating helpful, reliable, people-first content",
              url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
              kind: "Docs",
            },
            {
              title: "Google Search Central: Spam policies",
              url: "https://developers.google.com/search/docs/essentials/spam-policies",
              kind: "Docs",
            },
          ],
        },
      ],
      project: {
        title: "What do people search for?",
        brief: "Choose a local service, such as laptop repair in your town, and find out what people type and what they want.",
        deliverables: ["List of 20 searches grouped by purpose", "Notes on the first page of results for three of them", "One helpful page, outlined"],
        duration: "1 week",
      },
    },
    {
      id: "seo-site",
      title: "On-page and technical SEO",
      summary: "Make each page clear to search engines and fix problems that stop pages being found.",
      topics: [
        {
          id: "seo-onpage",
          title: "Titles, descriptions, headings and internal links",
          summary:
            "The parts of a page that tell searchers and Google what it is about. Small fixes here are often the quickest wins you can show a client.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Title links",
            "Meta descriptions and snippets",
            "Heading structure",
            "Internal links and anchor text",
            "Image alt text and file names",
          ],
          checks: [
            "Write a title and description for five pages that match their keywords",
            "Fix a page with several H1s or skipped heading levels",
            "Add useful internal links between related pages",
          ],
          resources: [
            {
              title: "Google Search Central: Influencing title links",
              url: "https://developers.google.com/search/docs/appearance/title-link",
              kind: "Docs",
            },
            {
              title: "Google Search Central: Control your snippets",
              url: "https://developers.google.com/search/docs/appearance/snippet",
              kind: "Docs",
            },
            {
              title: "Google Search Central: Image SEO best practices",
              url: "https://developers.google.com/search/docs/appearance/google-images",
              kind: "Docs",
            },
          ],
        },
        {
          id: "seo-technical",
          title: "Technical basics: sitemaps, robots.txt and indexing",
          summary:
            "Making sure Google can reach and index the pages that matter and skip the ones that do not. A single wrong setting can hide a whole site from search.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "XML sitemaps",
            "robots.txt",
            "noindex and canonical tags",
            "Crawlable links",
            "Redirects and broken pages",
          ],
          checks: [
            "Submit a sitemap in Search Console and read its status",
            "Read a robots.txt file and say what it blocks",
            "Use URL Inspection to find why a page is not indexed",
            "Crawl a small site and list its broken links",
          ],
          resources: [
            {
              title: "Google Search Central: Sitemaps overview",
              url: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview",
              kind: "Docs",
            },
            {
              title: "Google Search Central: Introduction to robots.txt",
              url: "https://developers.google.com/search/docs/crawling-indexing/robots/intro",
              kind: "Docs",
            },
            { title: "Search Console Help: URL Inspection tool", url: "https://support.google.com/webmasters/answer/9012289", kind: "Docs" },
          ],
        },
        {
          id: "seo-speed",
          title: "Mobile and page speed",
          summary:
            "How a site works on a phone and how fast it loads. Most local customers search on phones, often on mobile data, so slow or awkward pages lose them.",
          duration: "3 hours",
          level: "recommended",
          concepts: [
            "Mobile-first indexing",
            "Core Web Vitals",
            "Large images and slow scripts",
            "Page experience",
          ],
          checks: [
            "Test a page in PageSpeed Insights and explain the main problems",
            "Compress images on a page and measure the change",
            "Check that text, buttons and menus work well on a small screen",
          ],
          resources: [
            { title: "PageSpeed Insights", url: "https://pagespeed.web.dev/", kind: "Practice" },
            { title: "web.dev: Web Vitals", url: "https://web.dev/articles/vitals", kind: "Article" },
            {
              title: "Google Search Central: Mobile-first indexing best practices",
              url: "https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing",
              kind: "Docs",
            },
          ],
        },
        {
          id: "seo-structured",
          title: "Structured data",
          summary:
            "Code that describes a page's business, products or reviews in a way search engines read directly. It can make results richer, and shops and local businesses use it often.",
          duration: "2 hours",
          level: "optional",
          concepts: [
            "What structured data is",
            "LocalBusiness and Product types",
            "Testing markup",
            "Only marking up what is visible and true",
          ],
          checks: [
            "Add basic local business markup to a page and test it",
            "Explain why fake review markup breaks Google's rules",
          ],
          resources: [
            {
              title: "Google Search Central: Introduction to structured data",
              url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data",
              kind: "Docs",
            },
          ],
        },
      ],
      project: {
        title: "On-page and technical audit for a coaching centre website",
        brief:
          "A coaching centre for secondary students has a five-page website that hardly appears on Google, even for its own area name. Audit the site (a real site with the owner's permission, or a practice site you build) and fix what you can. Use a made-up name if the site is not real.",
        deliverables: [
          "A keyword map in a spreadsheet linking phrases to pages",
          "New titles, descriptions and heading outlines for every page",
          "A technical checklist covering sitemap, robots.txt, indexing, mobile and speed",
          "A prioritised list of fixes, marked quick win or larger job",
        ],
        duration: "2 weeks",
      },
    },
    {
      id: "seo-grow",
      title: "Local SEO, links and reporting",
      summary: "Win local searches, earn trust from other sites and prove results honestly.",
      topics: [
        {
          id: "seo-local",
          title: "Local SEO with Google Business Profile",
          summary:
            "Setting up, verifying and improving a business's profile, and handling reviews. For shops, clinics and restaurants, Maps results often bring more customers than the website.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Relevance, distance and prominence",
            "Categories, hours and photos",
            "Verification",
            "Getting and replying to reviews",
            "Google's rules for business names and addresses",
          ],
          checks: [
            "Set up or improve a profile with correct category, hours, photos and description",
            "Reply to a positive and a negative review in a professional way",
            "Explain why adding keywords to a business name breaks the guidelines",
          ],
          resources: [
            { title: "Google Business Profile Help: Tips to improve your local ranking", url: "https://support.google.com/business/answer/7091", kind: "Docs" },
            {
              title: "Google Business Profile Help: Guidelines for representing your business",
              url: "https://support.google.com/business/answer/3038177",
              kind: "Docs",
            },
            { title: "Google Business Profile Help: Manage customer reviews", url: "https://support.google.com/business/answer/3474050", kind: "Docs" },
          ],
        },
        {
          id: "seo-links",
          title: "Links and reputation",
          summary:
            "Why links from other trusted sites matter and how to earn them honestly through partners, local media and useful content. Bought or spammy links can get a site penalised.",
          duration: "3 hours",
          level: "recommended",
          concepts: [
            "Backlinks and trust",
            "Local directories and partners",
            "Earning links with useful content",
            "Paid and sponsored link labels",
            "Link schemes to avoid",
          ],
          checks: [
            "List ten honest link opportunities for a local business",
            "Mark a paid or sponsored link correctly",
            "Explain to a client why buying a link package is risky",
          ],
          resources: [
            {
              title: "Google Search Central: Qualify outbound links",
              url: "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links",
              kind: "Docs",
            },
            {
              title: "Google Search Central: Spam policies",
              url: "https://developers.google.com/search/docs/essentials/spam-policies",
              kind: "Docs",
            },
          ],
        },
        {
          id: "seo-measure",
          title: "Measuring with Search Console and Analytics",
          summary:
            "Reading clicks, impressions, average position and queries in Search Console, and what search visitors do in Analytics. Clients judge SEO by results you can show, not by effort.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Search Console setup and verification",
            "Performance report: clicks, impressions, CTR, position",
            "Filtering by page and query",
            "Organic traffic and key events in Analytics",
            "Comparing date ranges fairly",
          ],
          checks: [
            "Add a site to Search Console and verify it",
            "Find the queries where a page has many impressions but few clicks",
            "Show how many visits from organic search led to a contact or order",
          ],
          resources: [
            { title: "Search Console Help: Get started with Search Console", url: "https://support.google.com/webmasters/answer/9128669", kind: "Docs" },
            {
              title: "Search Console Help: Performance report",
              url: "https://support.google.com/webmasters/answer/7576553",
              kind: "Docs",
            },
            { title: "Analytics Help: How Google Analytics works", url: "https://support.google.com/analytics/answer/12159447", kind: "Docs" },
          ],
        },
        {
          id: "seo-report",
          title: "SEO reports and honest promises",
          summary:
            "A monthly report showing what changed, what was done and what comes next, with realistic timelines. SEO takes time, so clear reports keep clients patient and trusting.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Choosing a few key numbers",
            "Linking work done to results",
            "Realistic timelines",
            "No ranking guarantees",
            "Charts in a spreadsheet or Looker Studio",
          ],
          checks: [
            "Build a one-page monthly SEO report from Search Console data",
            "Write findings and next steps a business owner can follow",
            "Explain what a good SEO provider should and should not promise",
          ],
          resources: [
            {
              title: "Google Search Central: Do you need an SEO?",
              url: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo",
              kind: "Docs",
            },
            { title: "Looker Studio Help", url: "https://support.google.com/looker-studio/", kind: "Docs" },
          ],
        },
        {
          id: "seo-pro-tools",
          title: "Professional SEO suites",
          summary:
            "What paid tools such as Ahrefs and Semrush add: competitor research, backlink data and rank tracking. Agencies expect you to know them, but the free Google tools come first.",
          duration: "3 hours",
          level: "optional",
          concepts: [
            "Competitor keyword gaps",
            "Backlink analysis",
            "Rank tracking",
            "Site audit crawls",
            "Estimates versus Google's own data",
          ],
          checks: [
            "Compare two competitor sites using a free tool or trial and list three findings",
            "Explain why a suite's traffic numbers are estimates, not facts",
          ],
          resources: [
            { title: "Ahrefs Academy (free courses)", url: "https://ahrefs.com/academy", kind: "Course" },
            { title: "Semrush Academy (free courses)", url: "https://www.semrush.com/academy/", kind: "Course" },
          ],
        },
      ],
      project: {
        title: "Local SEO plan and first report for a dental clinic",
        brief:
          "A small dental clinic in a district town has a basic website and an unclaimed Maps listing. Prepare a three-month local SEO plan and a first monthly report. Use a made-up clinic name, and label any numbers you do not have real access to as mock.",
        deliverables: [
          "A completed Google Business Profile draft with category, hours, description and photo list",
          "A review request message and two sample review replies",
          "A list of ten honest local link and listing opportunities",
          "A three-month plan with tasks by week",
          "A one-page first report built from Search Console data or clearly labelled mock data",
        ],
        duration: "2 weeks",
      },
    },
  ],
};
