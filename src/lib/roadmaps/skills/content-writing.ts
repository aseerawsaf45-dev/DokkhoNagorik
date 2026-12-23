import type { PublicRoadmap } from "../types";

export const contentWritingRoadmap: PublicRoadmap = {
  slug: "content-writing",
  kind: "skill",
  group: "Writing and language",
  interests: ["Content Writing", "Digital Marketing"],
  title: "Content writing",
  bangla: "কনটেন্ট রাইটিং",
  audience:
    "For people who want to write web pages, blog posts, product descriptions and social captions that businesses pay for.",
  summary:
    "Clear sentences and correct grammar first, then writing for the web, search and sales, then editing and client work, ending with a content pack for a local business website.",
  prerequisites:
    "Able to read and write everyday English; good Bangla writing is a plus for bilingual work.",
  outcomes: [
    "Write short, clear sentences in plain English that a busy reader understands the first time",
    "Write web pages and blog posts that are easy to scan and useful to searchers",
    "Write product descriptions and captions with one clear action",
    "Research facts, credit sources and avoid plagiarism",
    "Edit your own work and handle client revisions",
  ],
  tools: ["Google Docs", "A grammar checker", "Google Search", "A simple style guide document"],
  software: [
    { name: "Google Docs", stage: "start", free: true, phone: true, use: "Writing, comments and sharing drafts" },
    { name: "Grammarly", stage: "start", free: true, phone: true, use: "Catching grammar and spelling mistakes" },
    { name: "Hemingway Editor", stage: "start", free: true, use: "Making sentences shorter and clearer" },
    { name: "ChatGPT or Gemini", stage: "grow", free: true, phone: true, use: "Outlines and research help, never the final draft" },
    { name: "WordPress", stage: "grow", free: true, use: "Publishing posts on a client's site" },
    { name: "Google Search Console", stage: "pro", free: true, use: "Seeing which searches bring readers" },
  ],
  sections: [
    {
      id: "cw-start",
      title: "Writing clearly",
      summary: "The base skill: clear, correct sentences written for a specific reader.",
      topics: [
        {
          id: "cw-clear",
          title: "Clear, short sentences",
          summary:
            "One idea per sentence, active voice and common words. Clients pay for writing their customers understand, not for long words.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "One idea per sentence",
            "Active versus passive voice",
            "Cutting extra words",
            "Plain language",
          ],
          checks: [
            "Cut a 300-word paragraph to 150 words without losing meaning",
            "Rewrite passive sentences in active voice",
            "Replace vague words with specific ones",
          ],
          resources: [
            { title: "Google Technical Writing One: Short sentences", url: "https://developers.google.com/tech-writing/one/short-sentences", kind: "Course" },
            { title: "Google Technical Writing One: Active voice", url: "https://developers.google.com/tech-writing/one/active-voice", kind: "Course" },
            { title: "Purdue OWL: Concision", url: "https://owl.purdue.edu/owl/general_writing/academic_writing/conciseness/index.html", kind: "Article" },
          ],
        },
        {
          id: "cw-grammar",
          title: "Grammar and punctuation",
          summary:
            "Tenses, articles, subject-verb agreement and commas, the errors clients notice first. Clean grammar makes your work look trustworthy.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "Subject-verb agreement",
            "Articles: a, an, the",
            "Tense consistency",
            "Commas and apostrophes",
          ],
          checks: [
            "Proofread a page and fix every article and tense error",
            "Use commas and apostrophes correctly in a product description",
            "Explain one grammar fix you made and why",
          ],
          resources: [
            { title: "Purdue OWL: Grammar", url: "https://owl.purdue.edu/owl/general_writing/grammar/index.html", kind: "Docs" },
            { title: "Purdue OWL: Punctuation", url: "https://owl.purdue.edu/owl/general_writing/punctuation/index.html", kind: "Docs" },
            { title: "GCFGlobal LearnFree: Grammar", url: "https://www.learnfree.org/series/grammar", kind: "Course" },
          ],
        },
        {
          id: "cw-audience",
          title: "Audience and purpose",
          summary:
            "Deciding who will read a piece and what they should do after. The same product needs different words for a student and for an office buyer.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Reader's goal and knowledge",
            "Purpose of a piece",
            "Tone and formality",
            "Outlines before drafts",
          ],
          checks: [
            "Write a one-line audience and purpose statement before every piece",
            "Rewrite one paragraph for two different readers",
            "Make an outline a client can approve before you draft",
          ],
          resources: [
            { title: "Google Technical Writing One: Audience", url: "https://developers.google.com/tech-writing/one/audience", kind: "Course" },
            { title: "Purdue OWL: The writing process", url: "https://owl.purdue.edu/owl/general_writing/the_writing_process/index.html", kind: "Article" },
          ],
        },
      ],
      project: {
        title: "Make a hard notice easy",
        brief: "Rewrite a long official notice so a 14-year-old can follow it, without changing its meaning.",
        deliverables: ["Original and rewritten text", "List of sentences you split or removed", "Feedback from one reader"],
        duration: "1 week",
      },
    },
    {
      id: "cw-web-section",
      title: "Writing for the web and for sales",
      summary: "The formats businesses ask for most: web pages, blog posts, product copy and captions.",
      topics: [
        {
          id: "cw-web",
          title: "Writing web pages people can scan",
          summary:
            "Headings, short paragraphs, lists and the most important point first. People skim on phones, so structure matters as much as wording.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Inverted pyramid",
            "Descriptive headings",
            "Lists and short paragraphs",
            "Link text that says where it goes",
          ],
          checks: [
            "Turn a block of text into a scannable page with headings and lists",
            "Write an About page that answers who, what, where and how to contact",
            "Write link text that makes sense out of context",
          ],
          resources: [
            { title: "Digital.gov: Plain language guide series", url: "https://digital.gov/guides/plain-language", kind: "Docs" },
            { title: "GCFGlobal LearnFree: Writing skills", url: "https://www.learnfree.org/series/writing-skills", kind: "Course" },
          ],
        },
        {
          id: "cw-seo",
          title: "Writing for search",
          summary:
            "Matching what people search for, writing titles and descriptions, and making content genuinely useful. Search traffic is free and keeps coming, if the page deserves it.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Search intent",
            "Keywords used naturally",
            "Title and meta description",
            "Helpful, people-first content",
          ],
          checks: [
            "Find the main question behind a search phrase and answer it in the first paragraph",
            "Write a page title and description that match the page's content",
            "Explain why keyword stuffing hurts rather than helps",
          ],
          resources: [
            {
              title: "Google Search Central: Creating helpful, reliable, people-first content",
              url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
              kind: "Docs",
            },
            { title: "Google Search Central: Influencing title links", url: "https://developers.google.com/search/docs/appearance/title-link", kind: "Docs" },
            {
              title: "Google Search Central: SEO starter guide",
              url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
              kind: "Docs",
            },
          ],
        },
        {
          id: "cw-copy",
          title: "Product descriptions, captions and calls to action",
          summary:
            "Short sales writing: benefits before features, specific details and one clear next step. Online shops and Facebook sellers need this every week.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Features versus benefits",
            "Specific details: size, material, delivery",
            "One call to action",
            "Caption length and hooks",
          ],
          checks: [
            "Write descriptions for five products that answer the questions buyers usually ask",
            "Write three caption options for one post, each with a different hook",
            "End every piece with one clear action",
          ],
          resources: [
            { title: "HubSpot Academy (free marketing and writing courses)", url: "https://academy.hubspot.com/", kind: "Course" },
          ],
        },
        {
          id: "cw-research",
          title: "Research, sources and plagiarism",
          summary:
            "Finding reliable facts, noting sources and writing in your own words. Copied or wrong content can cost a client their reputation and you the job.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Reliable versus weak sources",
            "Paraphrasing and quoting",
            "Citing sources",
            "Checking AI-written text for errors",
          ],
          checks: [
            "Find two reliable sources for a claim and link them",
            "Paraphrase a paragraph without copying its structure",
            "Spot and remove a claim you cannot back up",
          ],
          resources: [
            {
              title: "GCFGlobal LearnFree: Use information correctly",
              url: "https://www.learnfree.org/series/use-information-correctly",
              kind: "Course",
            },
          ],
        },
      ],
      project: {
        title: "Web page for a home tutor",
        brief: "Write a one-page website text for a practice home tutor: headline, services, questions and a clear next step.",
        deliverables: ["Page text with headings", "Page title and search description", "Three product or service captions"],
        duration: "1 week",
      },
    },
    {
      id: "cw-client",
      title: "Working as a writer",
      summary: "Edit well, work in two languages and run client projects smoothly.",
      topics: [
        {
          id: "cw-editing",
          title: "Self-editing and style guides",
          summary:
            "Editing in passes, reading aloud and following a client's style guide. Clean first drafts mean fewer revision rounds and better reviews.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Editing in separate passes",
            "Reading aloud",
            "Style guides and word lists",
            "Consistency in spelling and capitals",
          ],
          checks: [
            "Edit your own draft in three passes: structure, sentences, typos",
            "Write a one-page style guide for a client",
            "Keep spelling and capitalisation consistent across a long document",
          ],
          resources: [
            { title: "Google Technical Writing One: Clear sentences", url: "https://developers.google.com/tech-writing/one/clear-sentences", kind: "Course" },
            { title: "Purdue OWL: General writing", url: "https://owl.purdue.edu/owl/general_writing/index.html", kind: "Docs" },
          ],
        },
        {
          id: "cw-bilingual",
          title: "Writing in Bangla and English",
          summary:
            "When to translate, when to rewrite for the reader, and keeping names and terms consistent in both languages. Many local businesses need both.",
          duration: "3 hours",
          level: "recommended",
          concepts: [
            "Translation versus rewriting",
            "Consistent terms in both languages",
            "Banglish and when to avoid it",
            "Checking machine translation",
          ],
          checks: [
            "Rewrite an English caption in natural Bangla rather than word for word",
            "Keep a two-column term list for a client",
            "Find and fix errors in a machine-translated paragraph",
          ],
          resources: [
            { title: "10 Minute School: Skills courses", url: "https://10minuteschool.com/skills/", kind: "Course", bangla: true },
          ],
        },
        {
          id: "cw-portfolio",
          title: "Briefs, samples and revisions",
          summary:
            "Getting a clear brief, building writing samples and handling feedback. Samples matter more than certificates when clients choose a writer.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Content brief questions",
            "Portfolio samples by type",
            "Revision rounds",
            "Word count and deadlines",
          ],
          checks: [
            "Write a brief template that asks for audience, goal, length and deadline",
            "Prepare three samples of different types",
            "Agree the number of revisions before starting a paid piece",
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
        title: "Website content pack for a tailoring shop",
        brief:
          "A tailoring shop that makes made-to-measure clothes wants a simple website and has no text for it. Write the content in English, with a Bangla version of the home page. Use a made-up shop name and do not invent reviews or customer numbers.",
        deliverables: [
          "Home, About, Services and Contact page text with headings",
          "A Bangla version of the home page rewritten for Bangla readers",
          "One 800-word blog post answering a question customers often ask, with sources",
          "Five product or service descriptions and five social captions",
          "Page titles and descriptions for every page, and a one-page style guide",
        ],
        duration: "1 week",
      },
    },
  ],
};
