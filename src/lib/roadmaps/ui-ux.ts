import type { PublicRoadmap } from "./types";

export const uiUxRoadmap: PublicRoadmap = {
  slug: "ui-ux",
  group: "Design",
  kind: "role",
  interests: ["UI/UX Design", "Graphic Design"],
  title: "UI/UX and product designer",
  bangla: "ডিজাইন",
  audience:
    "For people who want to design websites and apps that small businesses and their customers can actually use, and get paid for it.",
  summary:
    "Visual foundations, user research, structure, professional Figma, design systems and accessibility, then the realities of designing for Bangladeshi users on low-end Android phones. Ends with usability testing, a reviewed case study and the client skills to scope, price and present paid work.",
  prerequisites:
    "Comfortable using a laptop and a browser, able to read English documentation, and ideally some interest in how apps and websites are put together; no design or coding experience needed.",
  outcomes: [
    "Plan and run small research studies (interviews, surveys, competitor reviews) and turn the findings into clear design decisions.",
    "Design responsive, accessible interfaces in Figma using auto layout, components, variables and a small design system.",
    "Design for Bangladeshi users on low-end Android phones and slow connections, with clear Bangla and English copy.",
    "Test a prototype with real users, fix what you find and hand off specs a developer can build from.",
    "Write a case study, scope and price a small project, and present work to a client and handle their feedback.",
  ],
  tools: [
    "Figma",
    "FigJam",
    "Maze or Useberry",
    "Google Forms",
    "WebAIM contrast checker",
    "Google Fonts",
    "Google Meet or Zoom for remote interviews",
  ],
  software: [
    { name: "Figma", stage: "start", free: true, use: "Wireframes, designs and prototypes" },
    { name: "FigJam or Miro", stage: "start", free: true, use: "Mapping user flows" },
    { name: "Google Forms", stage: "start", free: true, phone: true, use: "Quick user surveys" },
    { name: "Maze or Useberry", stage: "grow", free: true, use: "Testing designs with users" },
    { name: "Adobe Illustrator", stage: "grow", use: "Icons and illustrations" },
    { name: "Framer", stage: "pro", free: true, use: "Interactive prototypes and sites" },
    { name: "ProtoPie", stage: "pro", use: "Advanced prototypes" },
  ],
  sections: [
    {
      id: "ux-visual",
      title: "Visual foundations",
      summary:
        "The principles behind interfaces that look considered: type, colour, space, icons and hierarchy. Every later stage builds on these.",
      topics: [
        {
          id: "ux-type",
          title: "Typography",
          summary:
            "Choosing typefaces, building a type scale and setting line length and spacing, including pairing Latin with Bangla scripts. Most interface content is text, so type decides whether a screen is readable.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Type scale and hierarchy",
            "Line length and line height",
            "Font weight and size for body text",
            "Pairing Latin and Bangla typefaces",
            "Bangla conjuncts and vowel signs needing extra line height",
            "Web font file size on slow connections",
          ],
          checks: [
            "Build a five-step type scale and apply it to a mobile screen.",
            "Pair a Latin font with a Bangla font so both look the same visual size on one line.",
            "Explain why Bangla body text usually needs more line height than English.",
          ],
          resources: [
            { title: "Butterick's Practical Typography", url: "https://practicaltypography.com/", kind: "Book" },
            { title: "Typography in ten minutes", url: "https://practicaltypography.com/typography-in-ten-minutes.html", kind: "Article" },
            { title: "Noto Sans Bengali on Google Fonts", url: "https://fonts.google.com/noto/specimen/Noto+Sans+Bengali", kind: "Docs" },
            { title: "Google Fonts Knowledge", url: "https://fonts.google.com/knowledge", kind: "Course" },
          ],
        },
        {
          id: "ux-color",
          title: "Colour and contrast",
          summary:
            "Building a palette with semantic roles and checking contrast against WCAG ratios. Clients often bring a brand colour, and you need to turn it into a usable, readable set.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Primary, neutral and semantic colours",
            "Tints and shades from one brand colour",
            "WCAG contrast ratios (4.5:1 and 3:1)",
            "Not relying on colour alone",
            "Screens in bright sunlight",
          ],
          checks: [
            "Turn one brand colour into a palette with neutrals and success, warning and error colours.",
            "Check every text and background pair in a design with a contrast checker and fix failures.",
            "Show status with an icon or label as well as colour.",
          ],
          resources: [
            { title: "WebAIM contrast checker", url: "https://webaim.org/resources/contrastchecker/", kind: "Practice" },
            { title: "WebAIM: Contrast and colour accessibility", url: "https://webaim.org/articles/contrast/", kind: "Article" },
            { title: "Apple HIG: Color", url: "https://developer.apple.com/design/human-interface-guidelines/color", kind: "Docs" },
          ],
        },
        {
          id: "ux-layout",
          title: "Layout and spacing",
          summary:
            "Grids, spacing scales and grouping with Gestalt principles. Consistent spacing is the fastest way to make a design look professional and easy to scan.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "4 or 8 point spacing scale",
            "Column grids for mobile and desktop",
            "Proximity and grouping",
            "Alignment and white space",
            "Responsive breakpoints",
          ],
          checks: [
            "Lay out a product listing screen on a 4-column mobile grid and a 12-column desktop grid.",
            "Use only values from a spacing scale and explain each grouping choice.",
          ],
          resources: [
            { title: "Laws of UX", url: "https://lawsofux.com/", kind: "Article" },
            { title: "NN/g: Proximity principle in visual design", url: "https://www.nngroup.com/articles/gestalt-proximity/", kind: "Article" },
            { title: "Apple HIG: Layout", url: "https://developer.apple.com/design/human-interface-guidelines/layout", kind: "Docs" },
            { title: "web.dev: Learn responsive design", url: "https://web.dev/learn/design", kind: "Course" },
          ],
        },
        {
          id: "ux-icons",
          title: "Iconography",
          summary:
            "Choosing and using an icon set consistently, and knowing when an icon needs a text label. Unlabelled icons are a common reason first-time smartphone users get lost.",
          duration: "3 hours",
          level: "recommended",
          concepts: [
            "Consistent stroke, size and style",
            "Icons with text labels",
            "Universally understood versus ambiguous icons",
            "Icon touch targets",
            "Open-source icon sets",
          ],
          checks: [
            "Pick one open-source icon set and use it across a whole app without mixing styles.",
            "Decide which icons in a bottom navigation bar need labels and justify it.",
          ],
          resources: [
            { title: "NN/g: Icon usability", url: "https://www.nngroup.com/articles/icon-usability/", kind: "Article" },
            { title: "Material Symbols on Google Fonts", url: "https://fonts.google.com/icons", kind: "Docs" },
            { title: "Lucide icons", url: "https://lucide.dev/", kind: "Docs" },
          ],
        },
        {
          id: "ux-hierarchy",
          title: "Visual hierarchy",
          summary:
            "Using size, weight, colour and position to show what matters most on a screen. Clients judge a design in seconds, and hierarchy decides what they notice first.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "One primary action per screen",
            "Size, weight and colour as emphasis",
            "Scanning patterns",
            "De-emphasising secondary content",
          ],
          checks: [
            "Redesign a cluttered screen so the primary action is obvious within five seconds.",
            "Explain the reading order of a screen and why it follows that order.",
          ],
          resources: [
            { title: "NN/g: Visual hierarchy in UX", url: "https://www.nngroup.com/articles/visual-hierarchy-ux-definition/", kind: "Article" },
            { title: "NN/g: F-shaped pattern of reading", url: "https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/", kind: "Article" },
          ],
        },
      ],
      project: {
        title: "Bilingual menu screen for a Dhanmondi bakery",
        brief:
          "A small bakery in Dhanmondi takes most orders through Facebook and wants a clean menu screen it can share as a link and print as a poster. The owner wants Bangla and English on the same screen and their orange brand colour kept.",
        deliverables: [
          "Type scale pairing one Latin and one Bangla font",
          "Colour palette built from the brand orange, with contrast checks recorded",
          "Mobile menu screen and an A4 poster version on a spacing scale",
          "Short note explaining the hierarchy and font choices",
        ],
        duration: "1 week",
      },
    },
    {
      id: "ux-research",
      title: "UX research",
      summary:
        "Find the real problem before drawing anything. Small, cheap research methods that fit a freelance budget and a two-week project.",
      topics: [
        {
          id: "ux-interviews",
          title: "User interviews",
          summary:
            "Writing a discussion guide, running five interviews and pulling out patterns. Interviews show how people actually buy, order and pay, which is often different from what the client assumes.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Research goals and questions",
            "Discussion guide",
            "Open, non-leading questions",
            "Asking about past behaviour, not opinions",
            "Consent and note-taking",
            "Interviewing in Bangla and translating notes",
          ],
          checks: [
            "Write a discussion guide of 10 to 15 open questions for a stated research goal.",
            "Run a 30-minute interview without leading the participant.",
            "Turn interview notes into three or more patterns backed by quotes.",
          ],
          resources: [
            { title: "NN/g: User interviews 101", url: "https://www.nngroup.com/articles/user-interviews/", kind: "Article" },
            { title: "GOV.UK Service Manual: User research", url: "https://www.gov.uk/service-manual/user-research", kind: "Docs" },
          ],
        },
        {
          id: "ux-surveys",
          title: "Surveys",
          summary:
            "Writing short surveys that give usable answers, and knowing when a survey is the wrong tool. Clients often ask for one, and a badly written survey wastes everyone's time.",
          duration: "4 hours",
          level: "recommended",
          concepts: [
            "Closed versus open questions",
            "Avoiding leading and double-barrelled questions",
            "Sampling and response bias",
            "Short surveys for mobile",
            "Sharing through Facebook groups and WhatsApp",
          ],
          checks: [
            "Write a 10-question Google Forms survey that takes under five minutes on a phone.",
            "Spot and rewrite leading or double-barrelled questions in someone else's survey.",
            "Summarise survey results in a chart and two sentences of findings.",
          ],
          resources: [
            { title: "NN/g: Qualitative surveys", url: "https://www.nngroup.com/articles/qualitative-surveys/", kind: "Article" },
            { title: "NN/g: When to use which UX research methods", url: "https://www.nngroup.com/articles/which-ux-research-methods/", kind: "Article" },
          ],
        },
        {
          id: "ux-competitive",
          title: "Competitive analysis",
          summary:
            "Reviewing how competitors and similar apps solve the same problem. It gives a client quick context and stops you reinventing patterns users already know.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Direct and indirect competitors",
            "Feature and flow comparison table",
            "Heuristic review",
            "Patterns users already know from local apps",
          ],
          checks: [
            "Compare the checkout flow of three local apps or sites in a structured table.",
            "Review a competitor screen against the ten usability heuristics.",
          ],
          resources: [
            { title: "NN/g: Competitive usability evaluations", url: "https://www.nngroup.com/articles/competitive-usability-evaluations/", kind: "Article" },
            { title: "NN/g: 10 usability heuristics", url: "https://www.nngroup.com/articles/ten-usability-heuristics/", kind: "Article" },
          ],
        },
        {
          id: "ux-personas",
          title: "Personas and jobs to be done",
          summary:
            "Summarising who the users are and what they are trying to get done. A short, research-based persona keeps a small team and the client focused on real people.",
          duration: "4 hours",
          level: "recommended",
          concepts: [
            "Research-based versus made-up personas",
            "Goals, context and frustrations",
            "Jobs-to-be-done statements",
            "Journey maps",
          ],
          checks: [
            "Write a one-page persona that only contains things your research supports.",
            "Write three job statements in the form: when I..., I want to..., so I can....",
            "Draw a simple journey map showing where a user gets stuck.",
          ],
          resources: [
            { title: "NN/g: Personas make users memorable", url: "https://www.nngroup.com/articles/persona/", kind: "Article" },
            { title: "NN/g: Journey mapping 101", url: "https://www.nngroup.com/articles/journey-mapping-101/", kind: "Article" },
          ],
        },
        {
          id: "ux-synthesis",
          title: "Research synthesis",
          summary:
            "Turning notes into findings with affinity mapping and writing them up so a client can act on them. Research only matters if it changes decisions.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Affinity diagramming in FigJam",
            "Findings versus observations",
            "Prioritising problems",
            "One-page research summary",
          ],
          checks: [
            "Cluster 40 or more sticky notes into themes in FigJam.",
            "Write a one-page summary with findings, evidence and recommended next steps.",
          ],
          resources: [
            { title: "NN/g: Affinity diagramming", url: "https://www.nngroup.com/articles/affinity-diagram/", kind: "Article" },
            { title: "Figma Help Center (FigJam guides)", url: "https://help.figma.com/hc/en-us", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Research for a Mirpur tailoring shop",
        brief:
          "A tailoring shop in Mirpur wants customers to place and track orders online instead of visiting twice. Before anything is designed, the owner wants to know how customers order today and what stops them ordering online.",
        deliverables: [
          "Discussion guide and five interview summaries",
          "Short Google Forms survey with at least 20 responses",
          "Comparison of three similar local services",
          "Affinity map, one persona and a one-page findings summary",
        ],
        duration: "1 week",
      },
    },
    {
      id: "ux-structure",
      title: "Information architecture, flows and wireframes",
      summary:
        "Decide what goes where and how people move through it, then test the structure cheaply with low-fidelity wireframes.",
      topics: [
        {
          id: "ux-ia",
          title: "Information architecture",
          summary:
            "Organising and labelling content so people can find it. Poor navigation labels are one of the most common problems in small-business sites.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Sitemaps",
            "Navigation versus IA",
            "Card sorting",
            "Tree testing",
            "Labels users understand",
          ],
          checks: [
            "Draw a sitemap for a small e-commerce site.",
            "Run an open card sort with five people and adjust categories from the results.",
          ],
          resources: [
            { title: "NN/g: IA vs. navigation", url: "https://www.nngroup.com/articles/ia-vs-navigation/", kind: "Article" },
            { title: "NN/g: Card sorting", url: "https://www.nngroup.com/articles/card-sorting-definition/", kind: "Article" },
            { title: "NN/g: Tree testing", url: "https://www.nngroup.com/articles/tree-testing/", kind: "Article" },
          ],
        },
        {
          id: "ux-flows",
          title: "User flows",
          summary:
            "Mapping each step a person takes to finish a task, including errors and dead ends. Flows expose missing screens before you design them.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Task flows and user flows",
            "Entry points and exits",
            "Error and empty paths",
            "Wireflows",
          ],
          checks: [
            "Map a full order flow, including payment failure and cancelled order paths.",
            "List every screen and state a flow needs before designing it.",
          ],
          resources: [
            { title: "NN/g: Wireflows", url: "https://www.nngroup.com/articles/wireflows/", kind: "Article" },
            { title: "NN/g: Journey mapping 101", url: "https://www.nngroup.com/articles/journey-mapping-101/", kind: "Article" },
          ],
        },
        {
          id: "ux-wire",
          title: "Wireframing",
          summary:
            "Low-fidelity layouts that test structure quickly and cheaply. Clients give better feedback on structure when colour and imagery are not distracting them.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Paper sketches and grey boxes",
            "Real content instead of lorem ipsum",
            "Mobile-first wireframes",
            "Annotating wireframes",
          ],
          checks: [
            "Sketch three different layouts for one screen in 15 minutes.",
            "Produce annotated mobile wireframes for a five-screen flow.",
          ],
          resources: [
            { title: "Figma resource library", url: "https://www.figma.com/resource-library/", kind: "Article" },
            { title: "web.dev: Learn responsive design", url: "https://web.dev/learn/design", kind: "Course" },
          ],
        },
        {
          id: "ux-patterns",
          title: "Common UI patterns",
          summary:
            "Knowing standard patterns for navigation, lists, search, filters and checkout. Reusing familiar patterns saves time and means users already know how things work.",
          duration: "4 hours",
          level: "recommended",
          concepts: [
            "Bottom navigation and tabs",
            "Lists, cards and detail screens",
            "Search and filters",
            "Empty, loading and error states",
            "Platform conventions",
          ],
          checks: [
            "Pick the right navigation pattern for a five-section mobile app and explain why.",
            "Design empty, loading and error states for one list screen.",
          ],
          resources: [
            { title: "Material Design 3", url: "https://m3.material.io/", kind: "Docs" },
            { title: "Apple Human Interface Guidelines", url: "https://developer.apple.com/design/human-interface-guidelines", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Wireframes for a Chattogram pharmacy delivery service",
        brief:
          "A pharmacy in Chattogram delivers medicine to nearby homes and takes orders by phone. They want a simple mobile site where customers can search medicines, upload a prescription photo and order for delivery.",
        deliverables: [
          "Sitemap and card sort results",
          "User flow covering search, prescription upload, order and failed payment",
          "Annotated low-fidelity mobile wireframes for every screen in the flow",
          "Empty, loading and error states for the search screen",
        ],
        duration: "1 week",
      },
    },
    {
      id: "ux-figma",
      title: "Figma at a professional level",
      summary:
        "The tooling clients and teams expect you to use fluently, from tidy files to components, variables, prototypes and developer handoff.",
      topics: [
        {
          id: "ux-figma-basics",
          title: "Figma file basics",
          summary:
            "Frames, layers, styles and a tidy file structure. Clients and developers open your files, so organisation is part of the work.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Frames versus groups",
            "Pages and naming",
            "Text and colour styles",
            "Constraints",
            "Sharing and comment permissions",
          ],
          checks: [
            "Set up a file with pages for research, wireframes, designs and archive.",
            "Name layers and frames so a developer can find any screen in under a minute.",
          ],
          resources: [
            { title: "Figma Help Center", url: "https://help.figma.com/hc/en-us", kind: "Docs" },
            { title: "Figma resource library", url: "https://www.figma.com/resource-library/", kind: "Article" },
          ],
        },
        {
          id: "ux-autolayout",
          title: "Auto layout",
          summary:
            "Frames that grow, shrink and wrap like real code. Auto layout makes designs responsive and makes edits quick when a client changes copy.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Direction, gap and padding",
            "Hug, fill and fixed sizing",
            "Nested auto layout",
            "Wrap and min or max width",
          ],
          checks: [
            "Build a product card that resizes correctly when the title is twice as long.",
            "Build a full mobile screen using only nested auto layout frames.",
          ],
          resources: [
            { title: "Figma: Guide to auto layout", url: "https://help.figma.com/hc/en-us/articles/360040451373", kind: "Docs" },
            { title: "Figma Help Center", url: "https://help.figma.com/hc/en-us", kind: "Docs" },
          ],
        },
        {
          id: "ux-components",
          title: "Components and variants",
          summary:
            "Building buttons, inputs and cards with states and properties. Components keep a design consistent and let you change dozens of screens at once.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Main components and instances",
            "Variants for states and sizes",
            "Component properties (boolean, text, instance swap)",
            "Overrides",
            "Team libraries",
          ],
          checks: [
            "Build a button with size, style and state variants and boolean icon properties.",
            "Build an input with default, focus, error and disabled states.",
            "Update one main component and confirm every instance changes.",
          ],
          resources: [
            { title: "Figma: Create components", url: "https://help.figma.com/hc/en-us/articles/360038662654", kind: "Docs" },
            { title: "Figma Help Center", url: "https://help.figma.com/hc/en-us", kind: "Docs" },
          ],
        },
        {
          id: "ux-tokens",
          title: "Variables and design tokens",
          summary:
            "Colour, spacing and type stored as variables, with light and dark modes. Tokens are how designers and developers share one source of truth.",
          duration: "5 hours",
          level: "recommended",
          concepts: [
            "Primitive and semantic tokens",
            "Colour, number and string variables",
            "Modes for light and dark themes",
            "Token naming",
          ],
          checks: [
            "Set up primitive and semantic colour variables with a light and a dark mode.",
            "Switch a whole screen between modes without editing any layer by hand.",
          ],
          resources: [
            { title: "Figma Help Center (variables)", url: "https://help.figma.com/hc/en-us", kind: "Docs" },
            { title: "Material Design 3", url: "https://m3.material.io/", kind: "Docs" },
          ],
        },
        {
          id: "ux-proto",
          title: "Prototyping",
          summary:
            "Clickable flows good enough to test with users and present to clients. A prototype answers questions that static screens cannot.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Connections and triggers",
            "Overlays and scroll behaviour",
            "Smart animate",
            "Interactive components",
            "Sharing prototypes on a phone",
          ],
          checks: [
            "Build a prototype of a full order flow that runs on a phone.",
            "Add an overlay for a bottom sheet and a scrolling list with a fixed header.",
          ],
          resources: [
            { title: "Figma Help Center (prototyping)", url: "https://help.figma.com/hc/en-us", kind: "Docs" },
            { title: "Figma resource library", url: "https://www.figma.com/resource-library/", kind: "Article" },
          ],
        },
        {
          id: "ux-handoff",
          title: "Dev mode and handoff",
          summary:
            "Annotating specs, states and edge cases so engineers do not have to guess. Good handoff cuts revision rounds and is a big part of whether a project finishes on time.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Dev Mode inspection",
            "Annotations and measurements",
            "Marking frames ready for development",
            "Exporting assets",
            "Edge cases: long names, missing images, errors",
          ],
          checks: [
            "Annotate a screen with spacing, states and behaviour notes a developer can follow.",
            "Export icons and images in the right formats and sizes.",
            "List the edge cases for a screen and show a design for each.",
          ],
          resources: [
            { title: "Figma Help Center (Dev Mode)", url: "https://help.figma.com/hc/en-us", kind: "Docs" },
            { title: "Figma resource library", url: "https://www.figma.com/resource-library/", kind: "Article" },
          ],
        },
      ],
      project: {
        title: "Catalogue app for a Banani clothing boutique",
        brief:
          "A boutique in Banani sells mostly through Facebook posts and loses orders in message threads. They want a mobile catalogue where customers can browse, pick a size and place an order, designed so their developer can build it.",
        deliverables: [
          "Tidy Figma file with pages, styles and variables",
          "Component set for buttons, inputs, product cards and navigation",
          "High-fidelity screens built with auto layout",
          "Clickable prototype of the browse-to-order flow",
          "Screens marked ready for development with annotations",
        ],
        duration: "2 weeks",
      },
    },
    {
      id: "ux-system",
      title: "Design systems, accessibility and motion",
      summary:
        "Make designs consistent at scale and usable by everyone, including people with low vision, older users and people on small screens.",
      topics: [
        {
          id: "ux-ds",
          title: "Design system foundations",
          summary:
            "Documenting tokens, components and usage rules so others can build consistently. Even a small client benefits from a one-page system when a second developer joins.",
          duration: "6 hours",
          level: "recommended",
          concepts: [
            "Style guide, component library and pattern library",
            "Usage guidelines and do or don't examples",
            "Versioning and change notes",
            "Learning from public design systems",
          ],
          checks: [
            "Document five components with purpose, states and usage rules.",
            "Explain how a public design system organises foundations, components and patterns.",
          ],
          resources: [
            { title: "NN/g: Design systems 101", url: "https://www.nngroup.com/articles/design-systems-101/", kind: "Article" },
            { title: "U.S. Web Design System", url: "https://designsystem.digital.gov/", kind: "Docs" },
            { title: "GOV.UK Design System", url: "https://design-system.service.gov.uk/", kind: "Docs" },
          ],
        },
        {
          id: "ux-a11y",
          title: "Accessibility and WCAG 2.2",
          summary:
            "The WCAG 2.2 basics a designer controls: contrast, text size, focus, target size and alternatives to colour. Accessible design also helps older users and anyone on a cracked or dim screen.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Perceivable, operable, understandable, robust",
            "Level A and AA",
            "Focus visible and focus order",
            "Target size (minimum)",
            "Text alternatives and headings",
            "What is new in WCAG 2.2",
          ],
          checks: [
            "Audit a design against a WCAG 2.2 AA checklist and list fixes.",
            "Design visible focus states for every interactive component.",
            "Annotate headings, alt text and reading order for a developer.",
          ],
          resources: [
            { title: "W3C WAI: Accessibility fundamentals", url: "https://www.w3.org/WAI/fundamentals/", kind: "Docs" },
            { title: "How to meet WCAG 2.2 (quick reference)", url: "https://www.w3.org/WAI/WCAG22/quickref/", kind: "Docs" },
            { title: "W3C WAI: What's new in WCAG 2.2", url: "https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/", kind: "Article" },
            { title: "W3C WAI: Designing for web accessibility", url: "https://www.w3.org/WAI/tips/designing/", kind: "Article" },
          ],
        },
        {
          id: "ux-forms",
          title: "Forms and error handling",
          summary:
            "Designing forms that people finish, with clear labels, input types and error messages. Sign-up, checkout and booking forms are where most small-business revenue is won or lost.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Visible labels, not placeholders",
            "Right keyboard for each field",
            "Inline validation",
            "Helpful error messages",
            "Asking for less information",
          ],
          checks: [
            "Redesign a long form to remove unnecessary fields and group the rest.",
            "Write error messages that say what went wrong and how to fix it.",
          ],
          resources: [
            { title: "NN/g: Website forms usability", url: "https://www.nngroup.com/articles/web-form-design/", kind: "Article" },
            { title: "NN/g: Error message guidelines", url: "https://www.nngroup.com/articles/error-message-guidelines/", kind: "Article" },
            { title: "GOV.UK Design System: Patterns", url: "https://design-system.service.gov.uk/patterns/", kind: "Docs" },
          ],
        },
        {
          id: "ux-motion",
          title: "Interaction and motion",
          summary:
            "Using feedback, transitions and micro-interactions to show what is happening. Motion should explain change, not decorate it, and must respect reduced-motion settings.",
          duration: "4 hours",
          level: "recommended",
          concepts: [
            "Feedback for every action",
            "Duration and easing",
            "Transitions between states",
            "Progress indicators",
            "Reduced motion",
          ],
          checks: [
            "Prototype a button press, loading state and success state with smart animate.",
            "Explain the purpose of every animation in a flow.",
          ],
          resources: [
            { title: "NN/g: The role of animation and motion in UX", url: "https://www.nngroup.com/articles/animation-purpose-ux/", kind: "Article" },
            { title: "Apple HIG: Motion", url: "https://developer.apple.com/design/human-interface-guidelines/motion", kind: "Docs" },
            { title: "NN/g: Progress indicators", url: "https://www.nngroup.com/articles/progress-indicators/", kind: "Article" },
          ],
        },
        {
          id: "ux-dark",
          title: "Dark mode and theming",
          summary:
            "Adapting a palette for dark mode and multiple brand themes using variables. Clients increasingly ask for it, and it tests whether your tokens are set up well.",
          duration: "3 hours",
          level: "optional",
          concepts: [
            "Semantic colour roles per mode",
            "Elevation in dark themes",
            "Contrast in both modes",
            "Brand theming with variables",
          ],
          checks: [
            "Produce a dark mode version of a screen that passes contrast checks.",
            "Explain why semantic tokens make theming cheaper.",
          ],
          resources: [
            { title: "Apple HIG: Dark Mode", url: "https://developer.apple.com/design/human-interface-guidelines/dark-mode", kind: "Docs" },
            { title: "Material Design 3", url: "https://m3.material.io/", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Accessible mini design system for a coaching centre",
        brief:
          "A coaching centre in Rajshahi runs admission and fee payment through paper forms and wants an online version that parents and students can use. Many parents are older and use small phones, so the forms must be easy to read and hard to get wrong.",
        deliverables: [
          "Token set with light and dark modes",
          "Documented components: button, input, select, checkbox, alert",
          "Accessible admission form with error states",
          "WCAG 2.2 AA audit checklist with fixes noted",
        ],
        duration: "1 week",
      },
    },
    {
      id: "ux-context",
      title: "Mobile, copy and the Bangladeshi context",
      summary:
        "Design for the phones, networks, languages and payment habits your users actually have, not the ones in design tutorials.",
      topics: [
        {
          id: "ux-mobile",
          title: "Mobile-first design",
          summary:
            "Designing for small screens and touch first, then scaling up. Most Bangladeshi users reach a small business through a phone, often from a Facebook link.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Small-screen layouts around 360 pixels wide",
            "Touch target size",
            "Thumb reach and bottom actions",
            "Android navigation conventions",
            "Opening from in-app browsers",
          ],
          checks: [
            "Design a screen at 360 pixels wide with all key actions reachable by thumb.",
            "Check every tap target meets the minimum size and spacing.",
          ],
          resources: [
            { title: "NN/g: Touch target size", url: "https://www.nngroup.com/articles/touch-target-size/", kind: "Article" },
            { title: "Material Design 3", url: "https://m3.material.io/", kind: "Docs" },
            { title: "web.dev: Learn responsive design", url: "https://web.dev/learn/design", kind: "Course" },
          ],
        },
        {
          id: "ux-lowend",
          title: "Designing for low-end Android and slow data",
          summary:
            "Making designs that stay fast and usable on cheap phones, small storage and expensive mobile data. Heavy images and custom fonts that look fine on a laptop can make a site unusable for many customers.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Image weight and formats",
            "Limiting web fonts",
            "Loading and offline states",
            "Low-brightness and outdoor screens",
            "Data cost awareness",
          ],
          checks: [
            "Set an image and font budget for a page and design within it.",
            "Design loading, slow-network and offline states for a key flow.",
            "Test a prototype on a low-end Android phone and note what breaks.",
          ],
          resources: [
            { title: "web.dev: Learn performance", url: "https://web.dev/learn/performance", kind: "Course" },
            { title: "NN/g: Progress indicators", url: "https://www.nngroup.com/articles/progress-indicators/", kind: "Article" },
          ],
        },
        {
          id: "ux-copy",
          title: "UX writing",
          summary:
            "Writing buttons, labels, errors and empty states in plain language. Clear words fix more usability problems than visual polish.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Plain language",
            "Action-led button labels",
            "Error, empty and success messages",
            "Consistent terms",
            "Voice and tone",
          ],
          checks: [
            "Rewrite the copy of a flow so every button says what will happen.",
            "Write a short terms list so the same thing is always called the same name.",
          ],
          resources: [
            { title: "Apple HIG: Writing", url: "https://developer.apple.com/design/human-interface-guidelines/writing", kind: "Docs" },
            { title: "GOV.UK: Content design", url: "https://www.gov.uk/guidance/content-design", kind: "Docs" },
            { title: "Mailchimp content style guide", url: "https://styleguide.mailchimp.com/", kind: "Docs" },
            { title: "NN/g: Plain language is for everyone", url: "https://www.nngroup.com/articles/plain-language-experts/", kind: "Article" },
          ],
        },
        {
          id: "ux-bangla-copy",
          title: "Bangla and English copy",
          summary:
            "Deciding when to use Bangla, English or both, and designing layouts that survive translation. Many users read Bangla more comfortably, while some terms are better known in English.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Choosing a primary language per audience",
            "Language switchers",
            "Text length differences between Bangla and English",
            "Bangla and English numerals for prices and phone numbers",
            "Everyday words over formal or literal translation",
          ],
          checks: [
            "Design one screen in Bangla and English without the layout breaking.",
            "Write Bangla button and error copy that a shopkeeper would actually say.",
            "Decide which terms stay in English and record the choice in a glossary.",
          ],
          resources: [
            { title: "Hind Siliguri on Google Fonts", url: "https://fonts.google.com/specimen/Hind+Siliguri", kind: "Docs" },
            { title: "Google Fonts Knowledge", url: "https://fonts.google.com/knowledge", kind: "Course" },
          ],
        },
        {
          id: "ux-trust",
          title: "Trust and local payment flows",
          summary:
            "Designing checkout and payment steps around cash on delivery and mobile wallets, and showing the signals that make people trust a small business online.",
          duration: "3 hours",
          level: "recommended",
          concepts: [
            "Cash on delivery versus mobile wallet payment",
            "Order confirmation and tracking",
            "Contact details and social proof",
            "Clear delivery charges and return rules",
          ],
          checks: [
            "Design a checkout that offers cash on delivery and mobile wallet payment clearly.",
            "List the trust signals a first-time customer looks for and place them in a design.",
          ],
          resources: [
            { title: "NN/g: 10 usability heuristics", url: "https://www.nngroup.com/articles/ten-usability-heuristics/", kind: "Article" },
            { title: "NN/g: Website forms usability", url: "https://www.nngroup.com/articles/web-form-design/", kind: "Article" },
          ],
        },
      ],
      project: {
        title: "Ordering app for an agricultural input shop",
        brief:
          "A seed and fertiliser shop in Bogura wants farmers and village retailers to order by phone app instead of calling. Most customers use low-end Android phones on patchy mobile data and prefer Bangla.",
        deliverables: [
          "Bangla-first mobile screens for browse, cart and checkout",
          "Image and font budget with the reasons behind it",
          "Loading, offline and failed-payment states",
          "Bangla and English copy glossary",
          "Notes from testing the prototype on a low-end Android phone",
        ],
        duration: "1 week",
      },
    },
    {
      id: "ux-ship",
      title: "Testing, case studies and client work",
      summary:
        "Prove the design works, show your thinking in a case study, and run a paid project from first message to approved handoff.",
      topics: [
        {
          id: "ux-test",
          title: "Moderated usability testing",
          summary:
            "Testing a prototype with five people using think-aloud tasks and fixing what you find. It is the cheapest way to catch problems before a developer builds them.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Test plan and tasks",
            "Think-aloud protocol",
            "Five users per round",
            "Severity ratings",
            "Testing in person and over a video call",
          ],
          checks: [
            "Write realistic tasks that do not give away the answer.",
            "Run a moderated test with five people and rate the problems by severity.",
            "Show a before and after for the top three issues.",
          ],
          resources: [
            { title: "NN/g: Usability testing 101", url: "https://www.nngroup.com/articles/usability-testing-101/", kind: "Article" },
            { title: "NN/g: Why you only need to test with 5 users", url: "https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/", kind: "Article" },
            { title: "NN/g: Thinking aloud", url: "https://www.nngroup.com/articles/thinking-aloud-the-1-usability-tool/", kind: "Article" },
          ],
        },
        {
          id: "ux-unmoderated",
          title: "Unmoderated and remote testing",
          summary:
            "Running remote tests with tools like Maze or Useberry to get quick numbers on a flow. Useful when participants are in other cities or the client wants evidence fast.",
          duration: "3 hours",
          level: "optional",
          concepts: [
            "Moderated versus unmoderated tests",
            "Task success and misclick rates",
            "Testing a Figma prototype remotely",
            "Recruiting participants online",
          ],
          checks: [
            "Set up an unmoderated test of a Figma prototype and share the link.",
            "Read the results and explain what the success rate does and does not tell you.",
          ],
          resources: [
            { title: "NN/g: Remote usability tests", url: "https://www.nngroup.com/articles/remote-usability-tests/", kind: "Article" },
            { title: "Maze guides", url: "https://maze.co/guides/", kind: "Article" },
          ],
        },
        {
          id: "ux-casestudy",
          title: "Writing a case study",
          summary:
            "Problem, approach, decisions and outcome, in that order, in under 800 words. On DokkhoNagorik, reviewed case studies are what businesses read before hiring you.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Problem and constraints first",
            "Your role and decisions",
            "Before and after evidence",
            "Results or what you learned",
            "Short enough to read on a phone",
          ],
          checks: [
            "Write a case study under 800 words that a shop owner can follow.",
            "Show at least two decisions with the evidence behind them.",
          ],
          resources: [
            { title: "NN/g articles", url: "https://www.nngroup.com/articles/", kind: "Article" },
            { title: "GOV.UK: Content design", url: "https://www.gov.uk/guidance/content-design", kind: "Docs" },
          ],
        },
        {
          id: "ux-portfolio",
          title: "Portfolio",
          summary:
            "Choosing two or three strong projects and presenting them clearly. Clients hire from a few good case studies, not from a gallery of screenshots.",
          duration: "4 hours",
          level: "recommended",
          concepts: [
            "Quality over quantity",
            "Picking projects for the work you want",
            "Short intro and contact details",
            "Mobile-friendly presentation",
          ],
          checks: [
            "Publish a portfolio with two or three case studies that opens well on a phone.",
            "Explain in two sentences what kind of work you do and for whom.",
          ],
          resources: [
            { title: "Figma resource library", url: "https://www.figma.com/resource-library/", kind: "Article" },
            { title: "NN/g articles", url: "https://www.nngroup.com/articles/", kind: "Article" },
          ],
        },
        {
          id: "ux-scoping",
          title: "Scoping and pricing",
          summary:
            "Turning a vague client request into a clear scope, timeline and price with escrow milestones. Most freelance problems start with a scope that was never written down.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Stakeholder interviews",
            "Scope, deliverables and what is out of scope",
            "Fixed price versus hourly",
            "Milestones and revision rounds",
            "Estimating from past projects",
          ],
          checks: [
            "Write a one-page scope with deliverables, timeline and two revision rounds.",
            "Split a project into escrow milestones tied to deliverables.",
            "Estimate hours for a small project and explain the price.",
          ],
          resources: [
            { title: "NN/g: Stakeholder interviews", url: "https://www.nngroup.com/articles/stakeholder-interviews/", kind: "Article" },
            { title: "GOV.UK Service Manual: User research", url: "https://www.gov.uk/service-manual/user-research", kind: "Docs" },
          ],
        },
        {
          id: "ux-present",
          title: "Presenting work and handling feedback",
          summary:
            "Walking a client through design decisions and turning feedback into clear changes. Good presentation gets work approved in fewer rounds.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Presenting the problem before the screens",
            "Linking decisions to research",
            "Asking for specific feedback",
            "Separating preferences from problems",
            "Recording agreed changes",
          ],
          checks: [
            "Present a design in 10 minutes, starting from the problem.",
            "Turn a list of mixed client comments into agreed, prioritised changes.",
          ],
          resources: [
            { title: "NN/g: Design critiques", url: "https://www.nngroup.com/articles/design-critiques/", kind: "Article" },
            { title: "NN/g: Stakeholder interviews", url: "https://www.nngroup.com/articles/stakeholder-interviews/", kind: "Article" },
          ],
        },
      ],
      project: {
        title: "Practice brief: courier dispatch app",
        brief:
          "A Dhaka courier company with 40 riders assigns deliveries over phone calls and loses track of parcels. They want a dispatch dashboard for the office and a simple rider app, reviewed by a mentor before it goes into your portfolio.",
        deliverables: [
          "Scope with milestones and a short research summary",
          "Figma file with components, variables and annotated screens",
          "Usability test report with five participants and fixes",
          "Case study under 800 words, reviewed by a mentor",
        ],
        duration: "2 weeks",
      },
    },
  ],
};
