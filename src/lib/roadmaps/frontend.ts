import type { PublicRoadmap } from "./types";

export const frontendRoadmap: PublicRoadmap = {
  slug: "frontend",
  group: "Web and software",
  kind: "role",
  interests: ["Programming"],
  title: "Frontend engineer",
  bangla: "ফ্রন্টএন্ড",
  audience:
    "For people who want to build the websites, dashboards and order forms that small businesses run on, and get paid for it.",
  summary:
    "From how a browser loads a page to shipping a typed, tested Next.js app that stays fast on a budget Android phone, ending with a reviewed practice brief you can show to clients.",
  prerequisites:
    "Comfort using a computer, installing software and reading English documentation; no programming experience is needed.",
  outcomes: [
    "Build accessible, responsive pages from a design file that work on small phones and slow mobile data",
    "Write typed React components and Next.js pages that fetch, display and update real data",
    "Test the critical flows of an app and measure its performance before a client sees it",
    "Work in Git with pull requests, deploy to Vercel and hand the project over with clear documentation",
    "Scope and estimate a small-business project well enough to agree a fixed price and milestones",
  ],
  tools: ["VS Code", "Chrome DevTools", "Node.js and npm", "Git", "GitHub", "Vercel", "Figma (view and inspect)"],
  software: [
    { name: "Visual Studio Code", stage: "start", free: true, use: "Your code editor" },
    { name: "Chrome DevTools", stage: "start", free: true, use: "Debugging pages" },
    { name: "Git and GitHub", stage: "start", free: true, use: "Versions and portfolio" },
    { name: "React", stage: "grow", free: true, use: "Building app interfaces" },
    { name: "TypeScript", stage: "grow", free: true, use: "Catching mistakes before they ship" },
    { name: "Next.js", stage: "pro", free: true, use: "Production React sites" },
    { name: "Figma", stage: "pro", free: true, use: "Working from designers' files" },
  ],
  sections: [
    {
      id: "fe-web",
      title: "How the web works and HTML",
      summary:
        "What happens between typing a URL and seeing a page, and how to write HTML that works for every visitor before any styling.",
      topics: [
        {
          id: "fe-http",
          title: "HTTP, DNS and the browser",
          summary:
            "Requests, responses, status codes, caching headers, and how the browser turns bytes into pixels. You need this to debug why a page is slow or broken in production.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "DNS lookup and TLS",
            "Request methods and status codes",
            "Headers and caching",
            "Critical rendering path",
            "Client versus server",
          ],
          checks: [
            "Explain in plain words what happens from typing a URL to the first paint",
            "Read a request in the Network panel and say what each status code and cache header means",
            "Tell whether a bug comes from the server response or from the browser",
          ],
          resources: [
            { title: "MDN: HTTP", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP", kind: "Docs" },
            { title: "web.dev: How browsers work", url: "https://web.dev/articles/howbrowserswork", kind: "Article" },
            { title: "CS50x: Introduction to Computer Science", url: "https://cs50.harvard.edu/x/", kind: "Course" },
          ],
        },
        {
          id: "fe-devtools",
          title: "Browser DevTools",
          summary:
            "The Elements, Console, Network and Performance panels in Chrome. Most frontend debugging happens here, not in the editor.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Inspecting and editing styles live",
            "Console logging and errors",
            "Network panel and throttling",
            "Device mode for phone sizes",
          ],
          checks: [
            "Find which CSS rule is overriding a style and fix it in the browser first",
            "Load a page with Slow 4G throttling and name the three largest downloads",
            "Preview a page at 360 pixels wide, the size of a common budget Android phone",
          ],
          resources: [
            { title: "Chrome DevTools documentation", url: "https://developer.chrome.com/docs/devtools", kind: "Docs" },
            { title: "javascript.info: Debugging in the browser", url: "https://javascript.info/debugging-chrome", kind: "Article" },
          ],
        },
        {
          id: "fe-html",
          title: "Semantic HTML",
          summary:
            "Landmarks, headings, lists, links and buttons that work for screen readers and search engines before any CSS. Good HTML makes styling and accessibility far easier later.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Document structure and the head",
            "Landmarks: header, nav, main, footer",
            "Heading order",
            "Links versus buttons",
            "Images and alt text",
            "Meta tags for sharing",
          ],
          checks: [
            "Mark up a restaurant menu page with correct landmarks and a logical heading order",
            "Choose between a link and a button and explain why",
            "Write alt text that describes what an image is for, not only what it shows",
          ],
          resources: [
            { title: "web.dev: Learn HTML", url: "https://web.dev/learn/html", kind: "Course" },
            { title: "MDN: HTML", url: "https://developer.mozilla.org/en-US/docs/Web/HTML", kind: "Docs" },
            { title: "freeCodeCamp: Responsive Web Design", url: "https://www.freecodecamp.org/learn", kind: "Practice" },
          ],
        },
        {
          id: "fe-html-forms",
          title: "HTML forms",
          summary:
            "Inputs, labels, input types and built-in validation. Order forms, sign-ups and contact forms are the core of most small-business sites.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Labels tied to inputs",
            "Input types for phones and email",
            "Required, pattern and min/max",
            "Fieldset and legend",
            "Form submission basics",
          ],
          checks: [
            "Build an order form where every field has a visible label and the right mobile keyboard appears",
            "Use built-in validation to block an empty phone number without any JavaScript",
            "Group related radio buttons so a screen reader announces the question",
          ],
          resources: [
            { title: "web.dev: Learn Forms", url: "https://web.dev/learn/forms", kind: "Course" },
            { title: "W3C WAI: Forms tutorial", url: "https://www.w3.org/WAI/tutorials/forms/", kind: "Docs" },
          ],
        },
        {
          id: "fe-a11y",
          title: "Accessibility basics",
          summary:
            "Keyboard navigation, focus states, colour contrast and alt text. More clients now ask for WCAG 2.1 AA, and accessible pages are easier for everyone to use on a small screen.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "WCAG principles",
            "Keyboard navigation and focus order",
            "Colour contrast",
            "Accessible names",
            "When to use ARIA and when not to",
          ],
          checks: [
            "Complete a full checkout flow using only the keyboard and fix anything that traps focus",
            "Check text contrast against WCAG AA and adjust colours that fail",
            "Explain why a native button is better than a clickable div",
          ],
          resources: [
            { title: "web.dev: Learn Accessibility", url: "https://web.dev/learn/accessibility", kind: "Course" },
            { title: "W3C WAI: Web accessibility tutorials", url: "https://www.w3.org/WAI/tutorials/", kind: "Docs" },
            { title: "MDN: Accessibility", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Single-page site for a home bakery",
        brief:
          "A home bakery in Mirpur takes orders through Facebook messages and wants a simple page that lists cakes, prices and delivery areas, with an order form. Build it in plain HTML only, so it loads instantly and works with a screen reader.",
        deliverables: [
          "One semantic HTML page with menu, prices, delivery areas and contact details",
          "An order form with labelled fields, phone input type and built-in validation",
          "A short accessibility check: keyboard-only test and heading outline",
          "A note listing what you would add once CSS is allowed",
        ],
        duration: "1 week",
      },
    },
    {
      id: "fe-css",
      title: "CSS and responsive layout",
      summary:
        "How styles are applied and combined, then layouts that start from a small phone screen and grow to a desktop.",
      topics: [
        {
          id: "fe-css-cascade",
          title: "Cascade, specificity and the box model",
          summary:
            "Why a style applies or does not, and how width, padding, border and margin add up. Most CSS bugs come from misunderstanding these rules.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Selectors",
            "The cascade and specificity",
            "Inheritance",
            "Box model and box-sizing",
            "Units: rem, em, %, vw",
          ],
          checks: [
            "Predict which of two competing rules wins and explain why",
            "Fix a layout that overflows because padding was added to a fixed width",
            "Choose rem or px for font sizes and justify the choice",
          ],
          resources: [
            { title: "web.dev: Learn CSS", url: "https://web.dev/learn/css", kind: "Course" },
            { title: "MDN: CSS", url: "https://developer.mozilla.org/en-US/docs/Web/CSS", kind: "Docs" },
          ],
        },
        {
          id: "fe-css",
          title: "CSS layout with flexbox and grid",
          summary:
            "Flexbox for rows and columns of items, grid for two-dimensional page layouts. Build three layouts without a framework.",
          duration: "10 hours",
          level: "core",
          concepts: [
            "Flex direction, wrap and alignment",
            "Grid tracks and the fr unit",
            "Gap",
            "auto-fit and minmax",
            "Positioning and stacking",
          ],
          checks: [
            "Build a three-column layout that collapses to one column on phones without media-query hacks",
            "Centre content vertically and horizontally in more than one way",
            "Build a product card grid that adds columns as the screen gets wider",
          ],
          resources: [
            { title: "Flexbox Froggy", url: "https://flexboxfroggy.com", kind: "Practice" },
            { title: "Grid Garden", url: "https://cssgridgarden.com", kind: "Practice" },
            { title: "MDN: CSS grid layout", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout", kind: "Docs" },
            { title: "MDN: CSS flexible box layout", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout", kind: "Docs" },
          ],
        },
        {
          id: "fe-responsive",
          title: "Responsive, mobile-first design",
          summary:
            "Design for a 360-pixel phone first, then add space for larger screens. Most customers of Bangladeshi small businesses arrive on a phone.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "The viewport meta tag",
            "Mobile-first media queries",
            "Fluid type with clamp()",
            "Responsive images",
            "Touch target sizes",
          ],
          checks: [
            "Turn a desktop design into a mobile-first stylesheet with no horizontal scrolling at 360 pixels",
            "Size buttons and links so they are easy to tap with a thumb",
            "Serve a smaller image to phones using srcset",
          ],
          resources: [
            { title: "web.dev: Learn Responsive Design", url: "https://web.dev/learn/design", kind: "Course" },
            { title: "MDN: Using media queries", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries", kind: "Docs" },
          ],
        },
        {
          id: "fe-css-type",
          title: "Typography, colour and Bangla text",
          summary:
            "Readable type scales, colour systems with enough contrast, and pages that display Bangla and English side by side without broken line heights.",
          duration: "4 hours",
          level: "recommended",
          concepts: [
            "Type scale and line height",
            "Web fonts and font-display",
            "Bangla font fallbacks",
            "Colour tokens with custom properties",
            "The lang attribute",
          ],
          checks: [
            "Set up a page that mixes Bangla and English text with consistent line heights",
            "Load a web font without invisible text while it downloads",
            "Define a small colour palette as CSS custom properties and use it everywhere",
          ],
          resources: [
            { title: "web.dev: Learn CSS, typography", url: "https://web.dev/learn/css/typography", kind: "Course" },
            { title: "MDN: CSS fonts", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_fonts", kind: "Docs" },
          ],
        },
        {
          id: "fe-tailwind",
          title: "Tailwind CSS",
          summary:
            "Utility-first styling, design tokens and responsive variants. Many Next.js projects and client codebases use it, so you need to read and write it fluently.",
          duration: "5 hours",
          level: "recommended",
          concepts: [
            "Utility classes",
            "Responsive and state variants",
            "Theme configuration",
            "Extracting repeated patterns into components",
          ],
          checks: [
            "Rebuild a page you styled by hand using only Tailwind utilities",
            "Add a brand colour and font to the theme and use them in components",
            "Explain when a repeated set of classes should become a component",
          ],
          resources: [
            { title: "Tailwind CSS docs", url: "https://tailwindcss.com/docs", kind: "Docs" },
            { title: "web.dev: Learn CSS", url: "https://web.dev/learn/css", kind: "Course" },
          ],
        },
      ],
      project: {
        title: "Responsive catalogue for a clothing shop",
        brief:
          "A small boutique in Chattogram sells salwar kameez and panjabi through Facebook and wants a catalogue page customers can browse on their phones. Style it mobile first, with a product grid that grows on larger screens and text in both Bangla and English.",
        deliverables: [
          "A styled catalogue page with a responsive product grid",
          "Mobile, tablet and desktop screenshots with no horizontal scrolling",
          "Bangla and English product names displayed cleanly",
          "A contrast check of all text colours",
        ],
        duration: "1 week",
      },
    },
    {
      id: "fe-js",
      title: "JavaScript",
      summary: "The language itself, how it runs in the browser, and the tools that build and run modern projects.",
      topics: [
        {
          id: "fe-js-core",
          title: "Core JavaScript",
          summary:
            "Values, functions, closures, arrays and objects, and modules. Every framework you use later is built on these.",
          duration: "16 hours",
          level: "core",
          concepts: [
            "let, const and scope",
            "Functions and closures",
            "Arrays: map, filter, reduce",
            "Objects and destructuring",
            "Equality and truthiness",
            "Modules: import and export",
          ],
          checks: [
            "Write a function that totals an order from an array of items with prices and quantities",
            "Explain what a closure is with a small example",
            "Transform a list of products into a filtered, sorted list without loops that mutate data",
          ],
          resources: [
            { title: "javascript.info: The Modern JavaScript Tutorial", url: "https://javascript.info", kind: "Course" },
            { title: "MDN: JavaScript Guide", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", kind: "Docs" },
            { title: "The Odin Project: Full Stack JavaScript", url: "https://www.theodinproject.com/paths/full-stack-javascript", kind: "Course" },
          ],
        },
        {
          id: "fe-dom",
          title: "DOM and events",
          summary:
            "Query and change the page, handle clicks and input, and understand the problems frameworks were built to solve.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Selecting elements",
            "Changing content and classes",
            "Event listeners",
            "Event delegation",
            "Form events",
          ],
          checks: [
            "Add a working cart counter to a static product page with plain JavaScript",
            "Handle clicks on a list of items with one listener on the parent",
            "Show a live price total as the customer changes quantities",
          ],
          resources: [
            { title: "MDN: Introduction to the DOM", url: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction", kind: "Docs" },
            { title: "javascript.info: Document", url: "https://javascript.info/document", kind: "Course" },
            { title: "javascript.info: Introduction to events", url: "https://javascript.info/events", kind: "Course" },
          ],
        },
        {
          id: "fe-async",
          title: "Async and fetch",
          summary:
            "Promises, async/await, error handling, and loading data from a real API. Nearly every client app waits on a network that can be slow or fail.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "The event loop",
            "Promises",
            "async and await",
            "fetch and JSON",
            "Loading and error states",
          ],
          checks: [
            "Fetch a list from a public API and show loading, empty and error states",
            "Handle a failed request without crashing the page",
            "Run two requests in parallel and wait for both",
          ],
          resources: [
            { title: "MDN: Using the Fetch API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch", kind: "Docs" },
            { title: "javascript.info: Promises, async/await", url: "https://javascript.info/async", kind: "Course" },
          ],
        },
        {
          id: "fe-tooling",
          title: "Node.js, npm and project tooling",
          summary:
            "Install packages, run scripts and understand what a bundler and a linter do. You will meet these on the first day of any real project.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Node.js and the terminal",
            "package.json and scripts",
            "Dependencies and lock files",
            "ES modules",
            "Linters and formatters",
          ],
          checks: [
            "Clone a project, install its dependencies and run its dev script",
            "Explain the difference between dependencies and devDependencies",
            "Set up ESLint and Prettier in a new project",
          ],
          resources: [
            { title: "npm Docs", url: "https://docs.npmjs.com/", kind: "Docs" },
            { title: "MDN: JavaScript modules", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules", kind: "Docs" },
          ],
        },
        {
          id: "fe-debugging",
          title: "Debugging JavaScript",
          summary:
            "Breakpoints, stepping through code and reading stack traces. Finding bugs quickly is what clients actually pay for.",
          duration: "3 hours",
          level: "recommended",
          concepts: [
            "Reading error messages and stack traces",
            "Breakpoints and stepping",
            "Watching variables",
            "Reproducing a bug reliably",
          ],
          checks: [
            "Pause code at a breakpoint and inspect variables at that moment",
            "Trace an error message back to the line that caused it",
            "Write down steps that reproduce a bug before trying to fix it",
          ],
          resources: [
            { title: "javascript.info: Debugging in the browser", url: "https://javascript.info/debugging-chrome", kind: "Article" },
            { title: "Chrome DevTools documentation", url: "https://developer.chrome.com/docs/devtools", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Interactive price calculator for a print shop",
        brief:
          "A print shop in Nilkhet quotes prices for business cards and banners over the phone and wants customers to get an estimate online. Build a calculator in plain JavaScript that updates the price as options change and loads the current paper rates from a JSON file.",
        deliverables: [
          "A calculator page with quantity, size and paper options",
          "A live total that updates without reloading",
          "Rates loaded with fetch, with loading and error states",
          "A short README explaining how the shop can update the rates file",
        ],
        duration: "1 week",
      },
    },
    {
      id: "fe-typescript",
      title: "TypeScript",
      summary: "The type system that catches mistakes before they reach a client and makes team code easier to change.",
      topics: [
        {
          id: "fe-ts",
          title: "TypeScript basics",
          summary:
            "Types, interfaces, type aliases and functions. Enough to read and write typed code in an existing project.",
          duration: "10 hours",
          level: "core",
          concepts: [
            "Primitive and array types",
            "Type aliases and interfaces",
            "Optional properties",
            "Typing function parameters and returns",
            "Type inference",
          ],
          checks: [
            "Describe a product, an order and a customer as TypeScript types",
            "Read a type error and fix the code rather than silencing it",
            "Explain when to let TypeScript infer a type and when to write it",
          ],
          resources: [
            { title: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/handbook/intro.html", kind: "Docs" },
            { title: "TypeScript Handbook: Everyday types", url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html", kind: "Docs" },
          ],
        },
        {
          id: "fe-ts-narrowing",
          title: "Unions and narrowing",
          summary:
            "Model values that can be one of several shapes, such as an order that is pending, paid or cancelled, and let the compiler check each case.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Union and literal types",
            "typeof and in checks",
            "Discriminated unions",
            "null and undefined handling",
            "Exhaustive checks",
          ],
          checks: [
            "Model an order status as a discriminated union and handle every case in a switch",
            "Handle a value that may be null without using the non-null assertion",
            "Get a compile error when a new status is added but not handled",
          ],
          resources: [
            { title: "TypeScript Handbook: Narrowing", url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html", kind: "Docs" },
            { title: "TypeScript Handbook: Object types", url: "https://www.typescriptlang.org/docs/handbook/2/objects.html", kind: "Docs" },
          ],
        },
        {
          id: "fe-ts-api",
          title: "Typing API data",
          summary:
            "Data from an API is not guaranteed to match your types. Learn to type responses and check them at runtime so bad data fails loudly instead of silently.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "unknown versus any",
            "Typing fetch responses",
            "Runtime validation of untrusted data",
            "Shared types between client and server",
          ],
          checks: [
            "Fetch JSON as unknown and turn it into a typed value safely",
            "Explain why casting an API response with as is risky",
            "Share one type between a form and the API route that receives it",
          ],
          resources: [
            { title: "TypeScript Handbook: Narrowing", url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html", kind: "Docs" },
            { title: "TypeScript Handbook: TypeScript for JavaScript programmers", url: "https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html", kind: "Docs" },
          ],
        },
        {
          id: "fe-ts-generics",
          title: "Generics and utility types",
          summary:
            "Write reusable typed helpers and read the generic types in library code. Common in component libraries and data-fetching code.",
          duration: "5 hours",
          level: "recommended",
          concepts: [
            "Generic functions",
            "Generic constraints",
            "Partial, Pick and Omit",
            "Record",
            "Reading library type definitions",
          ],
          checks: [
            "Write a generic function that groups any list by a key",
            "Derive an update form type from a full type using Partial and Omit",
            "Read the type signature of a library function and use it correctly",
          ],
          resources: [
            { title: "TypeScript Handbook: Generics", url: "https://www.typescriptlang.org/docs/handbook/2/generics.html", kind: "Docs" },
            { title: "TypeScript: Utility types", url: "https://www.typescriptlang.org/docs/handbook/utility-types.html", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Typed order tracker for a grocery delivery service",
        brief:
          "A neighbourhood grocery in Sylhet delivers by motorbike and tracks orders in a notebook. Convert your earlier JavaScript work into a small TypeScript app that lists orders, filters by status and refuses malformed order data.",
        deliverables: [
          "Types for orders, items and customers with a discriminated union for status",
          "A filtered order list that compiles in strict mode",
          "A runtime check that rejects malformed order data with a clear message",
          "No uses of any in the codebase",
        ],
        duration: "1 week",
      },
    },
    {
      id: "fe-react",
      title: "React",
      summary: "Components, props and state, and how to structure an interface so it stays easy to change.",
      topics: [
        {
          id: "fe-react-core",
          title: "Thinking in React",
          summary:
            "Components, props, state and lifting state up. Break a Figma design into components and rebuild one page.",
          duration: "12 hours",
          level: "core",
          concepts: [
            "JSX",
            "Components and props",
            "Rendering lists with keys",
            "Conditional rendering",
            "State and lifting state up",
            "Events in React",
          ],
          checks: [
            "Split a design into a component tree and say where each piece of state lives",
            "Render a list of products with stable keys and a filter",
            "Share state between two sibling components by lifting it to their parent",
          ],
          resources: [
            { title: "react.dev: Learn React", url: "https://react.dev/learn", kind: "Docs" },
            { title: "react.dev: Thinking in React", url: "https://react.dev/learn/thinking-in-react", kind: "Article" },
          ],
        },
        {
          id: "fe-hooks",
          title: "Hooks and effects",
          summary:
            "useState, useEffect, custom hooks, and when you do not need an effect at all. Misused effects cause most React bugs in client projects.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "useState and useRef",
            "useEffect and cleanup",
            "Derived values instead of effects",
            "Custom hooks",
            "Rules of hooks",
          ],
          checks: [
            "Remove an unnecessary effect by calculating a value during render",
            "Write a custom hook that reads and writes a value to localStorage",
            "Clean up a timer or subscription when a component unmounts",
          ],
          resources: [
            { title: "react.dev: You might not need an effect", url: "https://react.dev/learn/you-might-not-need-an-effect", kind: "Article" },
            { title: "react.dev: Synchronizing with effects", url: "https://react.dev/learn/synchronizing-with-effects", kind: "Docs" },
            { title: "react.dev: Reusing logic with custom hooks", url: "https://react.dev/learn/reusing-logic-with-custom-hooks", kind: "Docs" },
          ],
        },
        {
          id: "fe-react-ts",
          title: "React with TypeScript",
          summary:
            "Type props, events, state and children so components are safe to reuse. Most professional React codebases are written in TypeScript.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Typing props",
            "Typing event handlers",
            "Typing useState",
            "Children and ReactNode",
          ],
          checks: [
            "Write a typed Button component that accepts all native button props",
            "Type an input change handler without using any",
            "Fix a type error caused by state that starts as null",
          ],
          resources: [
            { title: "react.dev: Using TypeScript", url: "https://react.dev/learn/typescript", kind: "Docs" },
            { title: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/handbook/intro.html", kind: "Docs" },
          ],
        },
        {
          id: "fe-react-state",
          title: "Structuring state and context",
          summary:
            "Choose a state shape that avoids duplication, use reducers for complex updates and context for values many components need.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Avoiding redundant state",
            "useReducer",
            "Context",
            "Reducer plus context",
            "State in the URL",
          ],
          checks: [
            "Refactor a cart from several useState calls into one reducer",
            "Provide the current user or language to the whole app with context",
            "Keep a filter in the URL so a customer can share the filtered page",
          ],
          resources: [
            { title: "react.dev: Managing state", url: "https://react.dev/learn/managing-state", kind: "Docs" },
            { title: "react.dev: Choosing the state structure", url: "https://react.dev/learn/choosing-the-state-structure", kind: "Docs" },
            { title: "react.dev: Scaling up with reducer and context", url: "https://react.dev/learn/scaling-up-with-reducer-and-context", kind: "Docs" },
          ],
        },
        {
          id: "fe-react-patterns",
          title: "Reusable components",
          summary:
            "Composition with children, small accessible building blocks and consistent variants. A small component set lets you deliver later client pages much faster.",
          duration: "5 hours",
          level: "recommended",
          concepts: [
            "Composition with children",
            "Variants through props",
            "Accessible dialogs and menus",
            "Keeping components presentational",
          ],
          checks: [
            "Build a Card, Button and Modal that cover most screens in a client project",
            "Make a modal that traps focus and closes with Escape",
            "Explain when to split a component and when to leave it",
          ],
          resources: [
            { title: "react.dev: Passing props to a component", url: "https://react.dev/learn/passing-props-to-a-component", kind: "Docs" },
            { title: "W3C WAI: Web accessibility tutorials", url: "https://www.w3.org/WAI/tutorials/", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Menu and cart for a biryani restaurant",
        brief:
          "A biryani restaurant in Old Dhaka wants customers to build an order on their phones before calling or messaging. Build a React app with a menu, item options, a cart and an order summary that can be copied into a message.",
        deliverables: [
          "A typed component tree built from a provided design",
          "A cart managed with a reducer, including quantity changes and removal",
          "An order summary that formats prices in taka",
          "A keyboard-accessible item options dialog",
        ],
        duration: "2 weeks",
      },
    },
    {
      id: "fe-next",
      title: "Next.js, data and forms",
      summary: "The framework most of our clients deploy: routing, server rendering, data fetching and forms that validate properly.",
      topics: [
        {
          id: "fe-next",
          title: "Next.js App Router",
          summary:
            "File-based routing, layouts, loading and error states, and the difference between server and client components.",
          duration: "12 hours",
          level: "core",
          concepts: [
            "File-based routing",
            "Layouts and nested routes",
            "Server and client components",
            "Dynamic routes",
            "loading and error files",
            "Metadata",
          ],
          checks: [
            "Build a multi-page site with a shared layout and dynamic product pages",
            "Explain why a component needs the use client directive or does not",
            "Add page titles and sharing previews through metadata",
          ],
          resources: [
            { title: "Next.js Learn", url: "https://nextjs.org/learn", kind: "Course" },
            { title: "Next.js docs: App Router", url: "https://nextjs.org/docs/app", kind: "Docs" },
          ],
        },
        {
          id: "fe-next-data",
          title: "Server data fetching and mutations",
          summary:
            "Fetch data in server components, cache it sensibly and update it with server actions or route handlers. This keeps pages fast and secrets off the client.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "Fetching in server components",
            "Caching and revalidation",
            "Server actions",
            "Route handlers",
            "Environment variables and secrets",
          ],
          checks: [
            "Load products on the server and show them without a client-side loading spinner",
            "Update a record with a server action and refresh the page data",
            "Keep an API key on the server and explain how to check it never reaches the browser",
          ],
          resources: [
            { title: "Next.js Learn: Dashboard app course", url: "https://nextjs.org/learn/dashboard-app", kind: "Course" },
            { title: "Next.js docs", url: "https://nextjs.org/docs", kind: "Docs" },
          ],
        },
        {
          id: "fe-client-data",
          title: "Client state and data fetching",
          summary:
            "Handle data that changes while the user is on the page, such as search-as-you-type or a live order list, with clear loading and error states.",
          duration: "6 hours",
          level: "recommended",
          concepts: [
            "Fetching in client components",
            "Race conditions and cancelling requests",
            "Optimistic updates",
            "Server state versus UI state",
          ],
          checks: [
            "Build a search box that ignores out-of-date responses",
            "Show an optimistic update and roll it back if the request fails",
            "Decide whether a piece of data belongs on the server or in client state",
          ],
          resources: [
            { title: "react.dev: Synchronizing with effects", url: "https://react.dev/learn/synchronizing-with-effects", kind: "Docs" },
            { title: "MDN: AbortController", url: "https://developer.mozilla.org/en-US/docs/Web/API/AbortController", kind: "Docs" },
          ],
        },
        {
          id: "fe-forms",
          title: "Forms and validation",
          summary:
            "Controlled inputs, client and server validation, and error messages people understand. A form that silently fails loses a small business real orders.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "Controlled and uncontrolled inputs",
            "Validating on the client and again on the server",
            "Accessible error messages",
            "Pending and success states",
            "Bangladeshi phone number formats",
          ],
          checks: [
            "Build an order form that validates a Bangladeshi mobile number on both client and server",
            "Show errors next to the right field and announce them to screen readers",
            "Prevent double submission while a request is pending",
          ],
          resources: [
            { title: "web.dev: Learn Forms", url: "https://web.dev/learn/forms", kind: "Course" },
            { title: "react.dev: input component reference", url: "https://react.dev/reference/react-dom/components/input", kind: "Docs" },
            { title: "W3C WAI: Forms tutorial", url: "https://www.w3.org/WAI/tutorials/forms/", kind: "Docs" },
          ],
        },
        {
          id: "fe-next-assets",
          title: "Images, fonts and SEO",
          summary:
            "Use the Next.js Image component, self-hosted fonts and metadata so pages load fast and show up properly in search and when shared on Facebook.",
          duration: "4 hours",
          level: "recommended",
          concepts: [
            "next/image sizing and formats",
            "next/font",
            "Open Graph tags",
            "Sitemaps and robots",
          ],
          checks: [
            "Replace plain img tags with next/image and confirm smaller downloads in the Network panel",
            "Add a sharing preview that shows correctly when the link is posted on Facebook",
            "Load a Bangla font without a layout shift",
          ],
          resources: [
            { title: "Next.js docs: Image component", url: "https://nextjs.org/docs/app/api-reference/components/image", kind: "Docs" },
            { title: "web.dev: Learn Images", url: "https://web.dev/learn/images", kind: "Course" },
          ],
        },
      ],
      project: {
        title: "Booking site for a beauty parlour",
        brief:
          "A beauty parlour in Uttara takes bookings by phone and loses track of them on busy days before Eid. Build a Next.js site with service pages, a booking form that validates on the server, and a simple staff page listing upcoming bookings.",
        deliverables: [
          "Service pages rendered on the server with correct metadata",
          "A booking form with client and server validation and clear errors",
          "A staff page listing bookings, updated through a server action",
          "A README covering setup and environment variables",
        ],
        duration: "2 weeks",
      },
    },
    {
      id: "fe-ship",
      title: "Shipping production work",
      summary:
        "Version control, tests, performance on slow networks, deployment and client handoff: what separates a tutorial project from one a business will pay for.",
      topics: [
        {
          id: "fe-git",
          title: "Git and pull requests",
          summary:
            "Branches, commits that explain themselves, pull requests and reviewing someone else's code. Every paid project on the platform is reviewed through a pull request.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Commits and staging",
            "Branches and merging",
            "Resolving conflicts",
            "Pull requests and review comments",
            "Writing a useful commit message",
          ],
          checks: [
            "Work on a feature branch and open a pull request with a clear description",
            "Resolve a merge conflict without losing anyone's changes",
            "Leave a review comment that points to a problem and suggests a fix",
          ],
          resources: [
            { title: "Pro Git (free book)", url: "https://git-scm.com/book/en/v2", kind: "Book" },
            { title: "GitHub Docs: Pull requests", url: "https://docs.github.com/en/pull-requests", kind: "Docs" },
          ],
        },
        {
          id: "fe-testing",
          title: "Component and unit testing",
          summary:
            "Test components the way users use them with Testing Library and Vitest. Tests let you change client code later without breaking what already works.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "Unit versus component tests",
            "Queries by role and label",
            "Simulating user events",
            "Mocking network requests",
            "What not to test",
          ],
          checks: [
            "Write a test that fills in a form and checks the error message appears",
            "Test a pure function such as a price calculator with several edge cases",
            "Explain why querying by role is better than querying by class name",
          ],
          resources: [
            { title: "Testing Library docs", url: "https://testing-library.com/docs/", kind: "Docs" },
            { title: "Vitest guide", url: "https://vitest.dev/guide/", kind: "Docs" },
          ],
        },
        {
          id: "fe-e2e",
          title: "End-to-end tests with Playwright",
          summary:
            "Test one critical flow, such as placing an order, in a real browser. One reliable end-to-end test catches problems that unit tests miss.",
          duration: "5 hours",
          level: "recommended",
          concepts: [
            "Locators and auto-waiting",
            "Testing a full user flow",
            "Running tests on a phone viewport",
            "Running tests in CI",
          ],
          checks: [
            "Write a Playwright test that places an order from start to finish",
            "Run the same test at a phone screen size",
            "Run tests automatically on every pull request with GitHub Actions",
          ],
          resources: [
            { title: "Playwright: Getting started", url: "https://playwright.dev/docs/intro", kind: "Docs" },
            { title: "GitHub Docs: Actions", url: "https://docs.github.com/en/actions", kind: "Docs" },
          ],
        },
        {
          id: "fe-perf",
          title: "Performance on slow networks and phones",
          summary:
            "Core Web Vitals, image formats, JavaScript bundle size and testing on throttled connections. Many customers are on budget Android phones with patchy 3G or 4G, so a heavy page loses them.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "LCP, INP and CLS",
            "Image size and modern formats",
            "JavaScript bundle size",
            "Lazy loading",
            "Throttled testing on Slow 3G and Slow 4G",
            "Performance budgets",
          ],
          checks: [
            "Measure a page with PageSpeed Insights and fix the top two issues",
            "Get the main content of a page visible within 3 seconds on a throttled Slow 4G profile",
            "Find which package is making the JavaScript bundle large and replace or defer it",
          ],
          resources: [
            { title: "web.dev: Learn Performance", url: "https://web.dev/learn/performance", kind: "Course" },
            { title: "web.dev: Web Vitals", url: "https://web.dev/articles/vitals", kind: "Article" },
            { title: "PageSpeed Insights", url: "https://pagespeed.web.dev", kind: "Practice" },
          ],
        },
        {
          id: "fe-deploy",
          title: "Deployment and environments",
          summary:
            "Deploy to Vercel from GitHub, use preview deployments for client review and manage environment variables and custom domains.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Deploying from a Git repository",
            "Preview and production deployments",
            "Environment variables",
            "Custom domains and DNS",
            "Reading build logs",
          ],
          checks: [
            "Deploy a Next.js app and share a preview link for a pull request",
            "Set production and preview environment variables separately",
            "Point a client's domain at the deployment and confirm HTTPS works",
          ],
          resources: [
            { title: "Vercel documentation", url: "https://vercel.com/docs", kind: "Docs" },
            { title: "Next.js docs", url: "https://nextjs.org/docs", kind: "Docs" },
          ],
        },
        {
          id: "fe-client",
          title: "Estimating, scoping and handoff",
          summary:
            "Break a client request into tasks, estimate hours, agree milestones for escrow and hand over a project the client can keep running. Clear scope is what gets you paid on time.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Breaking a brief into tasks",
            "Estimating with a buffer",
            "Milestones tied to escrow releases",
            "Handling change requests",
            "README and handoff notes",
          ],
          checks: [
            "Turn a one-paragraph client message into a task list with hour estimates",
            "Split a project into milestones that each deliver something the client can check",
            "Write handoff notes that let another developer run and deploy the project",
          ],
          resources: [
            { title: "GitHub Docs: Issues and projects", url: "https://docs.github.com/en/issues", kind: "Docs" },
            { title: "GitHub Docs: Repositories", url: "https://docs.github.com/en/repositories", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Practice brief: inventory dashboard",
        brief:
          "A pharmacy in Rajshahi tracks stock in an Excel sheet and runs out of common medicines without noticing. Build and deploy a reviewed Next.js dashboard that lists stock, flags items below a reorder level and stays usable on the owner's phone over mobile data. It is reviewed like a paid project and becomes your first case study.",
        deliverables: [
          "A deployed Next.js app with stock list, search and low-stock alerts",
          "Component tests and one Playwright test of the restock flow",
          "A PageSpeed Insights report and a throttled Slow 4G test of the main page",
          "A pull request reviewed by a mentor, with feedback addressed",
          "A written estimate, milestone plan and handoff README",
        ],
        duration: "2 weeks",
      },
    },
  ],
};
