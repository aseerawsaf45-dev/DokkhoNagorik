import type { PublicRoadmap } from "../types";

export const aiAtWorkRoadmap: PublicRoadmap = {
  slug: "ai-at-work",
  kind: "skill",
  group: "Data and AI",
  interests: ["Research", "Programming", "Content Writing", "Digital Marketing"],
  title: "Using AI tools at work",
  bangla: "কাজে এআই টুল",
  audience:
    "For anyone who wants to use AI chat assistants to work faster and better, without passing on their mistakes.",
  summary:
    "What AI assistants are and where they fail, how to give clear instructions and check the answers, and how to use them for writing, data and code responsibly, ending with a documented AI-assisted workflow for a real task.",
  prerequisites: "Comfort using a web browser and writing short English sentences; no technical background is needed.",
  outcomes: [
    "Explain in plain words what AI assistants can and cannot do reliably",
    "Write prompts with context, a clear task and an example of the output you want",
    "Check AI output for wrong facts, missing points and made-up sources",
    "Keep private and client data out of tools that should not see it",
    "Use AI for drafting, summarising and spreadsheet work while staying responsible for the result",
  ],
  tools: ["An AI chat assistant (for example ChatGPT, Gemini, Copilot or Claude)", "Google Docs or Word", "Google Sheets or Excel"],
  software: [
    { name: "ChatGPT", stage: "start", free: true, phone: true, use: "Drafting, summarising and brainstorming" },
    { name: "Google Gemini", stage: "start", free: true, phone: true, use: "Help inside Google Docs and Gmail" },
    { name: "Microsoft Copilot", stage: "start", free: true, phone: true, use: "Help inside Word, Excel and PowerPoint" },
    { name: "Canva Magic Studio", stage: "grow", free: true, phone: true, use: "AI images and quick designs" },
    { name: "NotebookLM", stage: "grow", free: true, use: "Asking questions about your own documents" },
    { name: "Claude", stage: "grow", free: true, phone: true, use: "Long documents and careful writing" },
  ],
  sections: [
    {
      id: "aw-start",
      title: "Understanding AI tools",
      summary: "Know what these tools are, where they go wrong and what not to share with them.",
      topics: [
        {
          id: "aw-what",
          title: "What AI assistants are and their limits",
          summary:
            "How large language models produce text by predicting likely words, and why that makes them fluent but sometimes wrong. Knowing the limits is what separates useful AI work from embarrassing mistakes.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Machine learning in plain words",
            "Large language models",
            "Made-up facts (hallucinations)",
            "Knowledge cut-off dates",
            "Bias in training data",
          ],
          checks: [
            "Explain to a friend why an AI assistant can sound confident and still be wrong",
            "Name three kinds of task AI does well and three where it needs close checking",
            "Spot a made-up fact or source in an AI answer",
          ],
          resources: [
            { title: "Elements of AI (free online course)", url: "https://www.elementsofai.com/", kind: "Course" },
            { title: "Google AI Essentials", url: "https://grow.google/ai-essentials/", kind: "Course" },
          ],
        },
        {
          id: "aw-tools",
          title: "Choosing and using an assistant",
          summary:
            "The main chat assistants, their free and paid limits, and features like file upload and chat history. Picking the right tool for a task saves time and avoids rules being broken.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Chat assistants and what they offer",
            "Uploading files and images",
            "Chat history and memory settings",
            "Tools your employer or client allows",
          ],
          checks: [
            "Use one assistant to summarise a document you upload",
            "Find and change the history or data settings in the tool you use",
            "Check whether your employer or client allows a given AI tool before using it for their work",
          ],
          resources: [
            {
              title: "GCFGlobal LearnFree: ChatGPT for beginners, part 1",
              url: "https://www.learnfree.org/series/chatgpt-for-beginners-part-1",
              kind: "Course",
            },
            { title: "Microsoft Support: Copilot help", url: "https://support.microsoft.com/en-us/microsoft-365-copilot/", kind: "Docs" },
            { title: "OpenAI Help Center", url: "https://help.openai.com/en/", kind: "Docs" },
          ],
        },
        {
          id: "aw-privacy",
          title: "Privacy and confidential data",
          summary:
            "What not to paste into an AI tool: personal details, client secrets, passwords and unreleased plans. Leaking client data can end a working relationship and may break the law.",
          duration: "2 hours",
          level: "core",
          concepts: [
            "Personal and sensitive data",
            "Client confidentiality",
            "Removing names and numbers before pasting",
            "Work accounts versus personal accounts",
          ],
          checks: [
            "Remove names, phone numbers and amounts from a document before asking AI to improve it",
            "List the kinds of data you will never paste into a public AI tool",
            "Explain your data rules to a client in two sentences",
          ],
          resources: [
            { title: "Elements of AI (free online course)", url: "https://www.elementsofai.com/", kind: "Course" },
            {
              title: "GCFGlobal LearnFree: AI skills and learning",
              url: "https://www.learnfree.org/explore/ai-skills-and-learning",
              kind: "Course",
            },
          ],
        },
      ],
      project: {
        title: "Catch the AI being wrong",
        brief: "Ask an AI assistant ten questions about a subject you know well and check each answer.",
        deliverables: ["Table of answers: right, partly right or wrong", "Source you used to check each one", "Your own five rules for using AI"],
        duration: "1 week",
      },
    },
    {
      id: "aw-prompting",
      title: "Asking well and checking the answer",
      summary: "Get useful output on the first or second try, and never pass on unchecked work.",
      topics: [
        {
          id: "aw-prompt",
          title: "Writing clear prompts",
          summary:
            "Giving context, a clear task, the format you want and an example. A good prompt is like a good brief to a colleague and saves many rounds of fixing.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Context, task, format",
            "Giving examples",
            "Asking for step-by-step work",
            "Iterating on a draft",
            "Reusable prompt templates",
          ],
          checks: [
            "Rewrite a vague prompt into one with context, task, format and an example",
            "Get a usable answer in two rounds or fewer for a routine task",
            "Save three prompt templates you reuse every week",
          ],
          resources: [
            {
              title: "Claude Docs: Prompt engineering overview",
              url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview",
              kind: "Docs",
            },
            { title: "Google AI Studio: Prompt design strategies", url: "https://aistudio.google.com/docs/prompting-strategies", kind: "Docs" },
            { title: "Google AI Essentials", url: "https://grow.google/ai-essentials/", kind: "Course" },
          ],
        },
        {
          id: "aw-check",
          title: "Checking and correcting output",
          summary:
            "Fact-checking claims, checking numbers and sources, and reading for tone and missing points. You are responsible for anything you send, whoever drafted it.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Verifying facts against reliable sources",
            "Checking calculations",
            "Confirming that cited sources exist and say what is claimed",
            "Editing for tone and accuracy",
          ],
          checks: [
            "Check every fact in an AI-written paragraph and correct the wrong ones",
            "Confirm that each source an AI gives actually exists and supports the claim",
            "Recalculate a number an AI produced and catch an error",
          ],
          resources: [
            {
              title: "GCFGlobal LearnFree: Use information correctly",
              url: "https://www.learnfree.org/series/use-information-correctly",
              kind: "Course",
            },
          ],
        },
        {
          id: "aw-bangla",
          title: "Using AI with Bangla",
          summary:
            "Using AI to draft, translate or check Bangla text, and why its quality needs extra care. Output in Bangla can contain spelling, grammar or meaning errors that a native reader notices at once.",
          duration: "2 hours",
          level: "recommended",
          concepts: [
            "Translation versus writing natively",
            "Checking spelling and conjuncts",
            "Keeping names and terms consistent",
            "Asking for both Bangla and English",
          ],
          checks: [
            "Ask for a Bangla draft, then correct it yourself and list the changes you made",
            "Compare an AI translation with your own and note where meaning shifted",
            "Decide when a piece needs a human Bangla writer instead",
          ],
          resources: [
            { title: "Muktopaath (government e-learning, Bangla)", url: "https://muktopaath.gov.bd/", kind: "Course", bangla: true },
            { title: "10 Minute School: Skills courses", url: "https://10minuteschool.com/skills/", kind: "Course", bangla: true },
          ],
        },
      ],
      project: {
        title: "Improve one prompt",
        brief: "Take a real task, such as writing a notice, and improve the prompt over four tries.",
        deliverables: ["All four prompts and answers", "What changed each time", "Final text, checked and corrected by you"],
        duration: "1 week",
      },
    },
    {
      id: "aw-workflow",
      title: "AI in your daily work",
      summary: "Use AI for real tasks while staying honest and in control.",
      topics: [
        {
          id: "aw-writing",
          title: "Drafting, summarising and replying",
          summary:
            "First drafts of emails and posts, summaries of long documents and meeting notes. These are the most common time savers, as long as you edit the result.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Drafts as a starting point",
            "Summaries with key points and actions",
            "Matching your own voice",
            "Shortening and simplifying",
          ],
          checks: [
            "Turn rough notes into a clear email, then edit it into your own voice",
            "Summarise a long document into five points and check each against the original",
            "Simplify a complex paragraph for a non-expert reader",
          ],
          resources: [
            {
              title: "GCFGlobal LearnFree: AI at work with Jared Spataro, part 1",
              url: "https://www.learnfree.org/series/ai-at-work-with-jared-spataro-part-1",
              kind: "Video",
            },
            {
              title: "GCFGlobal LearnFree: ChatGPT for beginners, part 1",
              url: "https://www.learnfree.org/series/chatgpt-for-beginners-part-1",
              kind: "Course",
            },
          ],
        },
        {
          id: "aw-data",
          title: "Spreadsheets and data with AI",
          summary:
            "Asking AI to write formulas, explain them and suggest summaries of a table. It speeds up spreadsheet work, but formulas still need testing on real rows.",
          duration: "3 hours",
          level: "recommended",
          concepts: [
            "Describing your columns clearly",
            "Getting and testing formulas",
            "Asking for explanations",
            "Built-in analysis features in Sheets and Excel",
          ],
          checks: [
            "Get a formula from AI, test it on five rows and fix any errors",
            "Ask AI to explain an unfamiliar formula step by step",
            "Use a built-in analysis feature to suggest a chart or summary",
          ],
          resources: [
            { title: "Google Sheets Help: Analyze data", url: "https://support.google.com/docs/answer/9330962", kind: "Docs" },
            { title: "Microsoft Support: Copilot help", url: "https://support.microsoft.com/en-us/microsoft-365-copilot/", kind: "Docs" },
          ],
        },
        {
          id: "aw-code",
          title: "Code help for non-programmers and beginners",
          summary:
            "Using AI to explain code, write small scripts and find bugs. Useful for automating small tasks, but you must understand and test anything you run.",
          duration: "3 hours",
          level: "optional",
          concepts: [
            "Asking for explanations line by line",
            "Small scripts and spreadsheet macros",
            "Testing before trusting",
            "Not pasting secrets or keys",
          ],
          checks: [
            "Ask AI to explain a short script and describe in your own words what it does",
            "Get a small script working and test it on a copy of your data",
            "Spot a key or password in code before pasting it anywhere",
          ],
          resources: [
            {
              title: "Claude Docs: Prompt engineering overview",
              url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview",
              kind: "Docs",
            },
          ],
        },
        {
          id: "aw-policy",
          title: "Honesty, disclosure and ownership",
          summary:
            "Following employer and client rules on AI, saying when AI was used where it matters, and respecting copyright. Trust is easy to lose if a client finds unchecked AI work.",
          duration: "2 hours",
          level: "core",
          concepts: [
            "Employer and client AI policies",
            "When to disclose AI use",
            "Copyright and originality",
            "Academic and exam rules",
          ],
          checks: [
            "Ask a client or manager what AI use is allowed before starting work",
            "Write a one-line disclosure for work where AI helped",
            "Explain why you should not submit AI work as your own where rules forbid it",
          ],
          resources: [
            {
              title: "GCFGlobal LearnFree: Use information correctly",
              url: "https://www.learnfree.org/series/use-information-correctly",
              kind: "Course",
            },
            { title: "Elements of AI (free online course)", url: "https://www.elementsofai.com/", kind: "Course" },
          ],
        },
      ],
      project: {
        title: "AI-assisted workflow for a weekly task",
        brief:
          "Pick a real weekly task, such as replying to customer questions for a small online shop or writing a weekly sales summary. Design a workflow where AI does the first draft and you check and finish it. Use made-up or anonymised data only.",
        deliverables: [
          "A one-page description of the task, the tool used and the data rules you followed",
          "Three reusable prompt templates",
          "Before-and-after examples showing the AI draft and your corrected final version",
          "A checklist you use to verify facts, numbers and tone",
          "A short note on time saved and the mistakes you caught",
        ],
        duration: "1 week",
      },
    },
  ],
};
