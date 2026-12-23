import type { PublicRoadmap } from "../types";

export const freelancingRoadmap: PublicRoadmap = {
  slug: "freelancing",
  kind: "skill",
  group: "Career skills",
  interests: ["Business and Entrepreneurship"],
  title: "Freelancing as a business",
  bangla: "ব্যবসা হিসেবে ফ্রিল্যান্সিং",
  audience:
    "For people who already have, or are learning, a skill such as design, writing, coding or editing and want to sell it to clients.",
  summary:
    "Packaging a skill into a service, finding clients, pricing, agreeing scope and getting paid, then running it like a small business, ending with a ready-to-use freelance service kit.",
  prerequisites:
    "At least one skill you can already deliver at a basic level, and comfort writing short messages in English.",
  outcomes: [
    "Describe your service as a clear package with a scope, a timeline and a price",
    "Write short proposals that answer what the client actually asked for",
    "Agree scope, milestones and payment terms in writing before work starts",
    "Keep simple records of income, invoices and expenses",
    "Earn repeat work and referrals through reliable communication",
  ],
  tools: ["Google Docs", "Google Sheets", "A portfolio page or PDF", "Email", "A calendar"],
  software: [
    { name: "Upwork", stage: "start", free: true, phone: true, use: "Finding clients and sending proposals" },
    { name: "Fiverr", stage: "start", free: true, phone: true, use: "Selling fixed-price services as gigs" },
    { name: "LinkedIn", stage: "start", free: true, phone: true, use: "Profile, network and client messages" },
    { name: "Google Docs and Sheets", stage: "start", free: true, phone: true, use: "Proposals, quotes and tracking work" },
    { name: "Payoneer", stage: "grow", free: true, use: "Receiving payments from abroad" },
    { name: "Trello or Notion", stage: "grow", free: true, phone: true, use: "Planning client projects" },
    { name: "Zoom or Google Meet", stage: "grow", free: true, phone: true, use: "Client calls" },
  ],
  sections: [
    {
      id: "fl-start",
      title: "Getting ready",
      summary: "Decide what you sell, show proof and choose where to find clients.",
      topics: [
        {
          id: "fl-service",
          title: "Turning a skill into a service",
          summary:
            "Choosing a specific service, a type of client and what is included. Clients buy solutions to a problem, not a list of skills.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Niche: one service for one type of client",
            "Packages: basic, standard, full",
            "What is included and what is not",
            "Turnaround time",
          ],
          checks: [
            "Describe your service in one sentence that names the client and the result",
            "Write three packages with clear limits",
            "List the questions you must ask before starting any job",
          ],
          resources: [
            { title: "GCFGlobal LearnFree: Freelancing 101", url: "https://www.learnfree.org/series/freelancing-101", kind: "Course" },
          ],
        },
        {
          id: "fl-portfolio",
          title: "Portfolio and profile",
          summary:
            "A small set of strong samples and a profile that explains what you do. Most new clients decide from samples, so three good pieces beat twenty weak ones.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Choosing three to five samples",
            "Short case notes: problem, work, result",
            "Practice projects, labelled honestly",
            "Profile headline and photo",
          ],
          checks: [
            "Publish a portfolio with at least three samples and a short note on each",
            "Label practice or mock work clearly as practice",
            "Write a profile headline that names your service and client type",
          ],
          resources: [
            { title: "GCFGlobal LearnFree: LinkedIn basics", url: "https://www.learnfree.org/series/linkedin-basics", kind: "Course" },
            { title: "GCFGlobal LearnFree: Freelancing 101", url: "https://www.learnfree.org/series/freelancing-101", kind: "Course" },
          ],
        },
        {
          id: "fl-platforms",
          title: "Marketplaces and direct clients",
          summary:
            "The difference between working through a marketplace and finding clients yourself, and the rules each one sets. Breaking a platform's rules can close your account.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Marketplace fees and rules",
            "Account verification",
            "Finding local and direct clients",
            "Avoiding scams and fake jobs",
          ],
          checks: [
            "Read a marketplace's terms and list the rules on payments and off-platform contact",
            "Spot three warning signs of a fake job or scam",
            "Make a list of ten local businesses that could use your service",
          ],
          resources: [
            { title: "Fiverr Help Center", url: "https://help.fiverr.com/hc/en-us", kind: "Docs" },
            { title: "Muktopaath (government e-learning, Bangla)", url: "https://muktopaath.gov.bd/", kind: "Course", bangla: true },
          ],
        },
      ],
      project: {
        title: "Your first service page",
        brief: "Turn one skill you have into a clear service, and prepare the profile a client would read.",
        deliverables: ["Service with what's included and what isn't", "Profile text, honest about your experience", "Three practice samples, labelled as practice"],
        duration: "1 week",
      },
    },
    {
      id: "fl-work",
      title: "Winning and doing the work",
      summary: "Write proposals, set prices and agree scope so projects end well.",
      topics: [
        {
          id: "fl-proposals",
          title: "Proposals and first messages",
          summary:
            "Short replies that show you read the brief, suggest an approach and ask one good question. Generic copy-paste proposals are easy to ignore.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Reading the brief closely",
            "Opening with the client's problem",
            "Relevant sample",
            "One clarifying question",
          ],
          checks: [
            "Write a proposal under 150 words for a real job post",
            "Link one sample that matches the job, not your whole portfolio",
            "Ask a question that shows you understood the job",
          ],
          resources: [
            {
              title: "GCFGlobal LearnFree: Business communication",
              url: "https://www.learnfree.org/series/business-communication",
              kind: "Course",
            },
            {
              title: "Purdue OWL: Professional and technical writing",
              url: "https://owl.purdue.edu/owl/subject_specific_writing/professional_technical_writing/index.html",
              kind: "Docs",
            },
          ],
        },
        {
          id: "fl-pricing",
          title: "Pricing and estimates",
          summary:
            "Estimating hours, choosing fixed or hourly pricing and leaving room for revisions. Underpricing leads to burnout; clear estimates build trust.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Tracking how long tasks take",
            "Fixed price versus hourly",
            "Including revisions and buffers",
            "Raising prices over time",
          ],
          checks: [
            "Track your time on three practice jobs and use it to estimate a new one",
            "Write a quote that lists what is included and what costs extra",
            "Explain your price to a client without apologising for it",
          ],
          resources: [
            { title: "GCFGlobal LearnFree: Freelancing 101", url: "https://www.learnfree.org/series/freelancing-101", kind: "Course" },
            { title: "GCFGlobal LearnFree: Google Sheets", url: "https://www.learnfree.org/series/google-sheets", kind: "Course" },
          ],
        },
        {
          id: "fl-scope",
          title: "Scope, contracts and milestones",
          summary:
            "Writing down what will be delivered, by when, for how much and how changes are handled. A written agreement prevents most disputes.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Scope of work",
            "Milestones and deposits",
            "Change requests",
            "Who owns the final files",
          ],
          checks: [
            "Write a one-page agreement with scope, timeline, price and payment terms",
            "Split a project into milestones with a payment at each",
            "Respond to an out-of-scope request with a polite new quote",
          ],
          resources: [
            {
              title: "Purdue OWL: The basic business letter",
              url: "https://owl.purdue.edu/owl/subject_specific_writing/professional_technical_writing/basic_business_letters/index.html",
              kind: "Article",
            },
          ],
        },
        {
          id: "fl-comms",
          title: "Client communication",
          summary:
            "Regular updates, clear questions and calm replies to problems. Reliable communication is often why clients come back.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Status updates",
            "Response time",
            "Handling unhappy clients",
            "Time zones and availability",
          ],
          checks: [
            "Send a short progress update with what is done, what is next and any blockers",
            "Reply to a complaint by restating the problem and offering a fix",
            "State your working hours and reply time to a client in another time zone",
          ],
          resources: [
            {
              title: "GCFGlobal LearnFree: Communication skills",
              url: "https://www.learnfree.org/series/communication-skills",
              kind: "Course",
            },
          ],
        },
      ],
      project: {
        title: "Answer a practice job post",
        brief: "Find a public job post that fits you and prepare a full reply without sending it.",
        deliverables: ["Proposal under 200 words", "Price with your hours and costs", "One-page scope with milestones"],
        duration: "1 week",
      },
    },
    {
      id: "fl-business",
      title: "Running it as a business",
      summary: "Get paid properly, keep records and build steady work.",
      topics: [
        {
          id: "fl-money",
          title: "Invoices, payments and records",
          summary:
            "Sending invoices, receiving payments through legal channels and keeping records of income and costs. Good records make tax and bank questions easy to answer.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Invoice basics",
            "Receiving foreign payments through banks or approved services",
            "Income and expense log",
            "Checking tax rules with official sources",
          ],
          checks: [
            "Make an invoice template with your details, the work, amount and due date",
            "Keep a monthly income and expense sheet",
            "Find the current rules on income tax and foreign earnings on the official websites, or ask a tax adviser",
          ],
          resources: [
            { title: "GCFGlobal LearnFree: Money basics", url: "https://www.learnfree.org/series/money-basics", kind: "Course" },
            { title: "National Board of Revenue (NBR), Bangladesh", url: "https://nbr.gov.bd/", kind: "Docs" },
            { title: "Bangladesh Bank", url: "https://www.bb.org.bd/", kind: "Docs" },
          ],
        },
        {
          id: "fl-time",
          title: "Time and workload",
          summary:
            "Planning the week, tracking hours and not taking more than you can deliver. Missed deadlines cost more than one lost job.",
          duration: "2 hours",
          level: "recommended",
          concepts: [
            "Weekly planning",
            "Time tracking",
            "Saying no or later",
            "Rest and health",
          ],
          checks: [
            "Plan a week with client work, learning and rest blocks",
            "Turn down or reschedule a job politely when you are full",
            "Compare estimated and actual hours at the end of each project",
          ],
          resources: [
            { title: "GCFGlobal LearnFree: Freelancing 101", url: "https://www.learnfree.org/series/freelancing-101", kind: "Course" },
          ],
        },
        {
          id: "fl-repeat",
          title: "Reviews, repeat clients and referrals",
          summary:
            "Asking for feedback, following up after delivery and offering ongoing work. Repeat clients are the most reliable income for most freelancers.",
          duration: "2 hours",
          level: "recommended",
          concepts: [
            "Asking for honest reviews",
            "Follow-up after delivery",
            "Monthly or retainer offers",
            "Referrals",
          ],
          checks: [
            "Send a follow-up message one week after delivering a project",
            "Offer a past client a small monthly package",
            "Ask for a review without pressuring the client",
          ],
          resources: [
            {
              title: "GCFGlobal LearnFree: Business communication",
              url: "https://www.learnfree.org/series/business-communication",
              kind: "Course",
            },
          ],
        },
      ],
      project: {
        title: "Freelance service kit",
        brief:
          "Build everything you need to take on your first paying client for one service, such as social media posts for small shops in your area. Use your own skill and practice samples, labelled as practice.",
        deliverables: [
          "A service page or PDF with three packages, limits and turnaround times",
          "A portfolio with three samples and short case notes",
          "A proposal template and two filled-in example proposals",
          "A one-page agreement template with scope, milestones and payment terms",
          "An invoice template and an income and expense sheet",
        ],
        duration: "1 week",
      },
    },
  ],
};
