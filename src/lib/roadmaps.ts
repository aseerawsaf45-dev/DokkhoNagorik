// Public skill roadmaps. Each topic links to free, stable learning material.

export type TopicStatus = "todo" | "doing" | "done" | "skipped";

export type RoadmapResource = {
  title: string;
  url: string;
  kind: "Docs" | "Course" | "Article" | "Video" | "Practice" | "Book";
};

export type RoadmapTopic = {
  id: string;
  title: string;
  summary: string;
  duration?: string;
  optional?: boolean;
  resources?: RoadmapResource[];
  /** Learner roadmaps only: personal note saved with the topic. */
  notes?: string;
};

export type RoadmapSection = {
  id: string;
  title: string;
  summary: string;
  topics: RoadmapTopic[];
};

export type PublicRoadmap = {
  slug: string;
  title: string;
  bangla: string;
  audience: string;
  summary: string;
  sections: RoadmapSection[];
};

export const publicRoadmaps: PublicRoadmap[] = [
  {
    slug: "frontend",
    title: "Frontend engineer",
    bangla: "ফ্রন্টএন্ড",
    audience: "For people who want to build the screens businesses run on.",
    summary:
      "From semantic HTML to shipping a typed, tested Next.js app, ending with a reviewed practice brief you can show to clients.",
    sections: [
      {
        id: "fe-web",
        title: "How the web works",
        summary: "What happens between typing a URL and seeing a page.",
        topics: [
          {
            id: "fe-http",
            title: "HTTP, DNS and the browser",
            summary: "Requests, responses, status codes, caching headers, and how the browser turns bytes into pixels.",
            duration: "4 hours",
            resources: [
              { title: "MDN: An overview of HTTP", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview", kind: "Docs" },
              { title: "web.dev: How browsers work", url: "https://web.dev/articles/howbrowserswork", kind: "Article" },
            ],
          },
          {
            id: "fe-html",
            title: "Semantic HTML",
            summary: "Landmarks, headings, forms and buttons that work for screen readers and search engines before any CSS.",
            duration: "6 hours",
            resources: [{ title: "MDN: HTML basics", url: "https://developer.mozilla.org/en-US/docs/Learn/HTML", kind: "Course" }],
          },
          {
            id: "fe-css",
            title: "CSS layout",
            summary: "The box model, flexbox, grid and responsive units. Build three layouts without a framework.",
            duration: "10 hours",
            resources: [
              { title: "web.dev: Learn CSS", url: "https://web.dev/learn/css", kind: "Course" },
              { title: "Flexbox Froggy", url: "https://flexboxfroggy.com", kind: "Practice" },
            ],
          },
          {
            id: "fe-a11y",
            title: "Accessibility basics",
            summary: "Keyboard navigation, focus states, colour contrast and alt text. Most of our clients now ask for WCAG 2.1 AA.",
            duration: "5 hours",
            resources: [{ title: "web.dev: Learn accessibility", url: "https://web.dev/learn/accessibility", kind: "Course" }],
          },
        ],
      },
      {
        id: "fe-js",
        title: "JavaScript and TypeScript",
        summary: "The language itself, then the type system that keeps team code safe.",
        topics: [
          {
            id: "fe-js-core",
            title: "Core JavaScript",
            summary: "Values, functions, closures, arrays and objects, modules, and the event loop.",
            duration: "16 hours",
            resources: [{ title: "javascript.info", url: "https://javascript.info", kind: "Course" }],
          },
          {
            id: "fe-dom",
            title: "DOM and events",
            summary: "Query and change the page, handle events, and understand why frameworks exist.",
            duration: "6 hours",
            resources: [{ title: "MDN: Introduction to the DOM", url: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction", kind: "Docs" }],
          },
          {
            id: "fe-async",
            title: "Async and fetch",
            summary: "Promises, async/await, error handling, and loading data from a real API.",
            duration: "6 hours",
            resources: [{ title: "MDN: Using the Fetch API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch", kind: "Docs" }],
          },
          {
            id: "fe-ts",
            title: "TypeScript",
            summary: "Types, interfaces, unions and generics. Enough to read and write typed React components.",
            duration: "10 hours",
            resources: [{ title: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/handbook/intro.html", kind: "Docs" }],
          },
        ],
      },
      {
        id: "fe-react",
        title: "React and Next.js",
        summary: "Components, state and the framework most of our clients deploy.",
        topics: [
          {
            id: "fe-react-core",
            title: "Thinking in React",
            summary: "Components, props, state, and lifting state up. Rebuild one page from a Figma file.",
            duration: "12 hours",
            resources: [{ title: "react.dev: Learn React", url: "https://react.dev/learn", kind: "Docs" }],
          },
          {
            id: "fe-hooks",
            title: "Hooks and effects",
            summary: "useState, useEffect, custom hooks, and when you don't need an effect at all.",
            duration: "8 hours",
            resources: [{ title: "react.dev: You might not need an effect", url: "https://react.dev/learn/you-might-not-need-an-effect", kind: "Article" }],
          },
          {
            id: "fe-next",
            title: "Next.js App Router",
            summary: "Routing, layouts, server and client components, and data fetching.",
            duration: "12 hours",
            resources: [{ title: "Next.js Learn", url: "https://nextjs.org/learn", kind: "Course" }],
          },
          {
            id: "fe-tailwind",
            title: "Tailwind CSS",
            summary: "Utility-first styling, design tokens and responsive variants.",
            duration: "4 hours",
            optional: true,
            resources: [{ title: "Tailwind CSS docs", url: "https://tailwindcss.com/docs", kind: "Docs" }],
          },
        ],
      },
      {
        id: "fe-ship",
        title: "Shipping production work",
        summary: "What separates a tutorial project from one a business will pay for.",
        topics: [
          {
            id: "fe-git",
            title: "Git and pull requests",
            summary: "Branches, commits that explain themselves, and reviewing someone else's code.",
            duration: "5 hours",
            resources: [{ title: "Pro Git (free book)", url: "https://git-scm.com/book/en/v2", kind: "Book" }],
          },
          {
            id: "fe-testing",
            title: "Testing",
            summary: "Component tests with Testing Library and one end-to-end test of a critical flow.",
            duration: "8 hours",
            resources: [{ title: "Testing Library docs", url: "https://testing-library.com/docs/", kind: "Docs" }],
          },
          {
            id: "fe-perf",
            title: "Performance on slow networks",
            summary: "Core Web Vitals, image formats and bundle size. Many of our users are on 4G phones.",
            duration: "6 hours",
            resources: [{ title: "web.dev: Learn performance", url: "https://web.dev/learn/performance", kind: "Course" }],
          },
          {
            id: "fe-brief",
            title: "Practice brief: inventory dashboard",
            summary: "Build a reviewed, deployed dashboard from a real client brief. It becomes your first case study.",
            duration: "2 weeks",
          },
        ],
      },
    ],
  },
  {
    slug: "ui-ux",
    title: "UI/UX and product designer",
    bangla: "ডিজাইন",
    audience: "For people who want to design products people can actually use.",
    summary:
      "Visual fundamentals, research, Figma systems and handoff. Ends with a reviewed case study that businesses can read.",
    sections: [
      {
        id: "ux-visual",
        title: "Visual foundations",
        summary: "The principles behind interfaces that look considered.",
        topics: [
          {
            id: "ux-type",
            title: "Typography",
            summary: "Type scales, line length, hierarchy and pairing Latin with Bangla scripts.",
            duration: "5 hours",
            resources: [{ title: "Butterick's Practical Typography", url: "https://practicaltypography.com", kind: "Book" }],
          },
          {
            id: "ux-color",
            title: "Colour and contrast",
            summary: "Building a palette, semantic colour roles and WCAG contrast ratios.",
            duration: "4 hours",
            resources: [{ title: "WebAIM contrast checker", url: "https://webaim.org/resources/contrastchecker/", kind: "Practice" }],
          },
          {
            id: "ux-layout",
            title: "Layout and spacing",
            summary: "Grids, spacing scales and grouping with Gestalt principles.",
            duration: "5 hours",
            resources: [{ title: "Laws of UX", url: "https://lawsofux.com", kind: "Article" }],
          },
        ],
      },
      {
        id: "ux-research",
        title: "Research and structure",
        summary: "Find the real problem before drawing anything.",
        topics: [
          {
            id: "ux-interviews",
            title: "User interviews",
            summary: "Write a discussion guide, run five interviews and pull out patterns.",
            duration: "6 hours",
            resources: [{ title: "NN/g: User interviews", url: "https://www.nngroup.com/articles/user-interviews/", kind: "Article" }],
          },
          {
            id: "ux-flows",
            title: "User flows and IA",
            summary: "Map the steps a person takes and organise content so they can find it.",
            duration: "5 hours",
            resources: [{ title: "NN/g: Information architecture", url: "https://www.nngroup.com/articles/ia-vs-navigation/", kind: "Article" }],
          },
          {
            id: "ux-wire",
            title: "Wireframing",
            summary: "Low-fidelity layouts that let you test structure quickly and cheaply.",
            duration: "4 hours",
          },
        ],
      },
      {
        id: "ux-figma",
        title: "Figma at a professional level",
        summary: "The tooling clients expect you to use fluently.",
        topics: [
          {
            id: "ux-autolayout",
            title: "Auto layout",
            summary: "Responsive frames that resize like real code.",
            duration: "4 hours",
            resources: [{ title: "Figma: Guide to auto layout", url: "https://help.figma.com/hc/en-us/articles/360040451373", kind: "Docs" }],
          },
          {
            id: "ux-components",
            title: "Components and variants",
            summary: "Build a button, input and card set with states and properties.",
            duration: "6 hours",
            resources: [{ title: "Figma: Create components", url: "https://help.figma.com/hc/en-us/articles/360038662654", kind: "Docs" }],
          },
          {
            id: "ux-tokens",
            title: "Variables and design tokens",
            summary: "Colour, spacing and type as variables, with light and dark modes.",
            duration: "4 hours",
          },
          {
            id: "ux-proto",
            title: "Prototyping",
            summary: "Clickable flows good enough to test with users and present to clients.",
            duration: "4 hours",
            optional: true,
          },
        ],
      },
      {
        id: "ux-ship",
        title: "Delivering to clients",
        summary: "Turning good design into work that gets approved and paid.",
        topics: [
          {
            id: "ux-test",
            title: "Usability testing",
            summary: "Test a prototype with five people and fix what you find.",
            duration: "5 hours",
            resources: [{ title: "NN/g: Usability testing 101", url: "https://www.nngroup.com/articles/usability-testing-101/", kind: "Article" }],
          },
          {
            id: "ux-handoff",
            title: "Developer handoff",
            summary: "Annotate specs, states and edge cases so engineers don't have to guess.",
            duration: "3 hours",
          },
          {
            id: "ux-casestudy",
            title: "Writing a case study",
            summary: "Problem, approach, decisions and outcome, in that order, in under 800 words.",
            duration: "4 hours",
          },
          {
            id: "ux-brief",
            title: "Practice brief: courier dispatch app",
            summary: "Design a reviewed dispatch dashboard from a real client brief.",
            duration: "2 weeks",
          },
        ],
      },
    ],
  },
  {
    slug: "backend",
    title: "Backend engineer",
    bangla: "ব্যাকএন্ড",
    audience: "For people who want to build the APIs and data behind apps.",
    summary:
      "Node.js, SQL, authentication and deployment. Finishes with a reviewed API that handles real payment webhooks.",
    sections: [
      {
        id: "be-basics",
        title: "Foundations",
        summary: "Tools every backend engineer uses daily.",
        topics: [
          {
            id: "be-terminal",
            title: "Terminal and Linux",
            summary: "Navigate, inspect processes, read logs and use SSH.",
            duration: "5 hours",
            resources: [{ title: "The Missing Semester (MIT)", url: "https://missing.csail.mit.edu", kind: "Course" }],
          },
          {
            id: "be-node",
            title: "Node.js",
            summary: "The runtime, modules, npm and the event loop.",
            duration: "10 hours",
            resources: [{ title: "Node.js: Learn", url: "https://nodejs.org/en/learn", kind: "Docs" }],
          },
          {
            id: "be-http",
            title: "REST API design",
            summary: "Resources, methods, status codes, pagination and versioning.",
            duration: "6 hours",
            resources: [{ title: "MDN: HTTP request methods", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods", kind: "Docs" }],
          },
        ],
      },
      {
        id: "be-data",
        title: "Data",
        summary: "Store it, query it, and keep it consistent.",
        topics: [
          {
            id: "be-sql",
            title: "SQL and PostgreSQL",
            summary: "Joins, indexes, transactions and reading a query plan.",
            duration: "14 hours",
            resources: [{ title: "PostgreSQL tutorial", url: "https://www.postgresql.org/docs/current/tutorial.html", kind: "Docs" }],
          },
          {
            id: "be-modeling",
            title: "Data modelling",
            summary: "Design tables for orders, users and payments without painting yourself into a corner.",
            duration: "6 hours",
          },
          {
            id: "be-redis",
            title: "Caching with Redis",
            summary: "Cache reads, rate-limit requests and run simple queues.",
            duration: "5 hours",
            optional: true,
            resources: [{ title: "Redis docs", url: "https://redis.io/docs/latest/", kind: "Docs" }],
          },
        ],
      },
      {
        id: "be-security",
        title: "Security and payments",
        summary: "The parts clients worry about most.",
        topics: [
          {
            id: "be-auth",
            title: "Authentication",
            summary: "Sessions, JWTs, password hashing and OAuth sign-in.",
            duration: "8 hours",
            resources: [{ title: "OWASP Authentication Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html", kind: "Article" }],
          },
          {
            id: "be-owasp",
            title: "OWASP Top 10",
            summary: "Injection, broken access control and the other common ways APIs get breached.",
            duration: "5 hours",
            resources: [{ title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/", kind: "Article" }],
          },
          {
            id: "be-webhooks",
            title: "Payment webhooks",
            summary: "Verify signatures, handle retries and make handlers idempotent.",
            duration: "6 hours",
          },
        ],
      },
      {
        id: "be-ship",
        title: "Running in production",
        summary: "Deploy it, watch it, and fix it at 2am.",
        topics: [
          {
            id: "be-docker",
            title: "Docker",
            summary: "Containerise an API and its database for local development and deployment.",
            duration: "6 hours",
            resources: [{ title: "Docker: Get started", url: "https://docs.docker.com/get-started/", kind: "Docs" }],
          },
          {
            id: "be-observe",
            title: "Logging and monitoring",
            summary: "Structured logs, health checks and alerts that mean something.",
            duration: "4 hours",
          },
          {
            id: "be-brief",
            title: "Practice brief: scheduling API",
            summary: "Build a reviewed booking API with escrow webhooks from a real client brief.",
            duration: "3 weeks",
          },
        ],
      },
    ],
  },
  {
    slug: "data-ai",
    title: "Data and AI engineer",
    bangla: "ডেটা ও এআই",
    audience: "For people who want to turn data into decisions and features.",
    summary:
      "Python, SQL analysis, classic machine learning and shipping a model behind an API, including Bangla-language text.",
    sections: [
      {
        id: "ai-python",
        title: "Python for data",
        summary: "The language and libraries the whole field runs on.",
        topics: [
          {
            id: "ai-py",
            title: "Python fundamentals",
            summary: "Data types, functions, comprehensions and virtual environments.",
            duration: "12 hours",
            resources: [{ title: "Python tutorial", url: "https://docs.python.org/3/tutorial/", kind: "Docs" }],
          },
          {
            id: "ai-pandas",
            title: "pandas",
            summary: "Load, clean, join and summarise messy business data.",
            duration: "10 hours",
            resources: [{ title: "Kaggle Learn: pandas", url: "https://www.kaggle.com/learn/pandas", kind: "Course" }],
          },
          {
            id: "ai-viz",
            title: "Visualising data",
            summary: "Charts that answer a question instead of decorating a slide.",
            duration: "5 hours",
            resources: [{ title: "Kaggle Learn: Data visualization", url: "https://www.kaggle.com/learn/data-visualization", kind: "Course" }],
          },
        ],
      },
      {
        id: "ai-ml",
        title: "Machine learning",
        summary: "Models you can explain to a client.",
        topics: [
          {
            id: "ai-stats",
            title: "Statistics you'll use",
            summary: "Distributions, sampling, A/B tests and why correlation misleads.",
            duration: "8 hours",
          },
          {
            id: "ai-sklearn",
            title: "scikit-learn",
            summary: "Regression, classification, cross-validation and feature pipelines.",
            duration: "12 hours",
            resources: [{ title: "scikit-learn tutorials", url: "https://scikit-learn.org/stable/tutorial/index.html", kind: "Docs" }],
          },
          {
            id: "ai-eval",
            title: "Evaluating models",
            summary: "Precision, recall and choosing a metric that matches the business cost of mistakes.",
            duration: "4 hours",
          },
        ],
      },
      {
        id: "ai-nlp",
        title: "Language and LLMs",
        summary: "Working with text, including Bangla.",
        topics: [
          {
            id: "ai-nlp-basics",
            title: "Text processing",
            summary: "Tokenisation, embeddings and the quirks of Bangla script and transliterated Banglish.",
            duration: "8 hours",
            resources: [{ title: "Hugging Face LLM course", url: "https://huggingface.co/learn/llm-course", kind: "Course" }],
          },
          {
            id: "ai-llm-apps",
            title: "Building with LLM APIs",
            summary: "Prompting, structured output, retrieval and measuring quality.",
            duration: "8 hours",
          },
          {
            id: "ai-finetune",
            title: "Fine-tuning",
            summary: "When it's worth it, and how to do it on a small budget.",
            duration: "6 hours",
            optional: true,
          },
        ],
      },
      {
        id: "ai-ship",
        title: "Shipping models",
        summary: "A model only counts once someone can use it.",
        topics: [
          {
            id: "ai-fastapi",
            title: "Serving with FastAPI",
            summary: "Wrap a model in a typed, documented API.",
            duration: "6 hours",
            resources: [{ title: "FastAPI tutorial", url: "https://fastapi.tiangolo.com/tutorial/", kind: "Docs" }],
          },
          {
            id: "ai-sql",
            title: "Analytics SQL",
            summary: "Window functions and cohort queries for product metrics.",
            duration: "6 hours",
            resources: [{ title: "Mode SQL tutorial", url: "https://mode.com/sql-tutorial/", kind: "Course" }],
          },
          {
            id: "ai-brief",
            title: "Practice brief: symptom triage",
            summary: "Build a reviewed Bangla text classifier behind an API from a real client brief.",
            duration: "3 weeks",
          },
        ],
      },
    ],
  },
];

export function getPublicRoadmap(slug: string) {
  return publicRoadmaps.find((r) => r.slug === slug) ?? null;
}

export function countTopics(sections: RoadmapSection[]) {
  return sections.reduce((n, s) => n + s.topics.length, 0);
}

/** Study hours summed from topic durations written in hours (practice briefs are counted separately). */
export function studyHours(sections: RoadmapSection[]) {
  let total = 0;
  for (const s of sections)
    for (const t of s.topics) {
      const m = t.duration?.match(/^(\d+(?:\.\d+)?) hours?$/);
      if (m) total += parseFloat(m[1]);
    }
  return Math.round(total);
}

/** Weeks at a given weekly pace, rounded up. */
export function weeksAt(hours: number, perWeek = 10) {
  return Math.ceil(hours / perWeek);
}
