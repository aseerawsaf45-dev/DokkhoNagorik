import {
  User,
  LearnerProfile,
  EarnerProfile,
  Roadmap,
  LearningResource,
  PracticeProject,
  PortfolioProject,
  MarketplaceProject,
  ProjectApplication,
  ActiveProject,
  Transaction,
  Review,
  Team,
  Notification
} from "@/types";

export const initialUsers: User[] = [
  // Learners
  {
    id: "user-learner-1",
    name: "Tanvir Ahmed",
    email: "learner@dokkhonagorik.demo",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    country: "Bangladesh",
    role: "learner",
    hasLearnerProfile: true,
    hasEarnerProfile: false,
    createdAt: "2026-10-15T09:00:00Z"
  },
  {
    id: "user-learner-2",
    name: "Nafisa Rahman",
    email: "nafisa@dokkhonagorik.demo",
    country: "Bangladesh",
    role: "learner",
    hasLearnerProfile: true,
    hasEarnerProfile: false,
    createdAt: "2026-10-20T11:30:00Z"
  },
  {
    id: "user-learner-3",
    name: "Rifat Karim",
    email: "rifat@dokkhonagorik.demo",
    country: "Bangladesh",
    role: "learner",
    hasLearnerProfile: true,
    hasEarnerProfile: false,
    createdAt: "2026-10-25T14:15:00Z"
  },
  // Earners
  {
    id: "user-earner-1",
    name: "Sabbir Hossain",
    email: "earner@dokkhonagorik.demo",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    country: "Bangladesh",
    role: "earner",
    hasLearnerProfile: true,
    hasEarnerProfile: true,
    createdAt: "2026-09-01T10:00:00Z"
  },
  {
    id: "user-earner-2",
    name: "Maliha Chowdhury",
    email: "maliha@dokkhonagorik.demo",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    country: "Bangladesh",
    role: "earner",
    hasLearnerProfile: true,
    hasEarnerProfile: true,
    createdAt: "2026-09-10T12:00:00Z"
  },
  {
    id: "user-earner-3",
    name: "Arifur Rahman",
    email: "arif@dokkhonagorik.demo",
    country: "Bangladesh",
    role: "earner",
    hasLearnerProfile: true,
    hasEarnerProfile: true,
    createdAt: "2026-09-18T16:00:00Z"
  },
  // Businesses
  {
    id: "user-business-1",
    name: "Karnaphuli Courier",
    email: "business@dokkhonagorik.demo",
    avatar: "https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=150&auto=format&fit=crop&q=80",
    country: "Bangladesh",
    role: "business",
    createdAt: "2026-08-15T08:00:00Z"
  },
  {
    id: "user-business-2",
    name: "Barind Organic Foods",
    email: "organic@dokkhonagorik.demo",
    country: "Bangladesh",
    role: "business",
    createdAt: "2026-08-20T09:30:00Z"
  },
  {
    id: "user-business-3",
    name: "Nirala Superstores",
    email: "apex@dokkhonagorik.demo",
    country: "Bangladesh",
    role: "business",
    createdAt: "2026-09-05T13:45:00Z"
  },
  // Admin
  {
    id: "user-admin-1",
    name: "DokkhoNagorik Admin",
    email: "admin@dokkhonagorik.demo",
    country: "Bangladesh",
    role: "admin",
    createdAt: "2026-07-14T09:00:00Z"
  }
];

export const initialLearnerProfiles: Record<string, LearnerProfile> = {
  "user-learner-1": {
    userId: "user-learner-1",
    ageRange: "21-25",
    educationLevel: "Bachelor's Student",
    occupation: "Computer Science Undergraduate",
    interests: ["UI/UX Design", "Programming", "Digital Marketing"],
    skills: [
      { name: "Figma", level: "Intermediate" },
      { name: "HTML & CSS", level: "Intermediate" },
      { name: "User Research", level: "Beginner" }
    ],
    goals: ["Become a freelancer", "Earn through part-time projects"],
    hoursPerWeek: 15,
    learningFormat: "Project-based & Hands-on",
    budgetPreference: "free",
    targetDomain: "UI/UX Design"
  }
};

export const initialEarnerProfiles: Record<string, EarnerProfile> = {
  "user-earner-1": {
    userId: "user-earner-1",
    title: "Product Designer & UI/UX Specialist",
    bio: "I design dashboards and order flows for small businesses in Dhaka and Chattogram, mostly in Figma, with handoff notes a developer can follow.",
    skills: [
      { name: "Figma", level: "Advanced" },
      { name: "UI/UX Design", level: "Advanced" },
      { name: "Design Systems", level: "Intermediate" },
      { name: "Responsive Web", level: "Advanced" },
      { name: "Wireframing & Prototyping", level: "Advanced" }
    ],
    hourlyRateBDT: 1200,
    expectedProjectBudgetBDT: 25000,
    availability: "Part-time (20h/wk)",
    preferredProjectTypes: ["SaaS Dashboards", "Landing Pages", "Mobile App UI"],
    workPreference: "Both",
    readinessScore: 92,
    readinessFeedback: [
      "Passed the Figma design systems skill check",
      "Completed 2 responsive web practice projects",
      "Two case studies reviewed and published",
      "Scored 88% on the UI/UX foundations check"
    ],
    rating: 4.9,
    reviewsCount: 7
  },
  "user-earner-2": {
    userId: "user-earner-2",
    title: "Full-Stack Web & Next.js Engineer",
    bio: "I build Next.js storefronts and admin panels for small shops, usually with bKash or Nagad checkout.",
    skills: [
      { name: "React / Next.js", level: "Advanced" },
      { name: "TypeScript", level: "Intermediate" },
      { name: "Tailwind CSS", level: "Advanced" },
      { name: "Node.js", level: "Intermediate" }
    ],
    hourlyRateBDT: 1500,
    expectedProjectBudgetBDT: 35000,
    availability: "Part-time (20h/wk)",
    preferredProjectTypes: ["Web Applications", "E-commerce Portals"],
    workPreference: "Individual",
    readinessScore: 95,
    readinessFeedback: [
      "Three deployed projects reviewed",
      "11 client projects delivered, 2 of them a few days late"
    ],
    rating: 4.8,
    reviewsCount: 11
  }
};

export const initialRoadmaps: Record<string, Roadmap> = {
  "user-learner-1": {
    id: "roadmap-1",
    userId: "user-learner-1",
    domain: "UI/UX Design",
    title: "UI/UX design roadmap",
    description: "From layout and type basics in Figma to your first paid project for a local business.",
    progressPercent: 58,
    isPaused: false,
    phases: [
      {
        id: "phase-1",
        phaseNumber: 1,
        title: "Phase 1: Foundations",
        description: "Colour, type, spacing and the layout rules most screens rely on.",
        status: "completed",
        tasks: [
          {
            id: "task-1-1",
            title: "Colour and contrast (WCAG 2.1)",
            description: "The 60-30-10 colour rule and the 4.5:1 minimum contrast for body text.",
            duration: "3 hours",
            completed: true,
            notes: "Checked my palette with the WebAIM contrast checker.",
            resourceUrls: [{ title: "Refactoring UI Color System", url: "https://www.refactoringui.com" }]
          },
          {
            id: "task-1-2",
            title: "Type scale and vertical rhythm",
            description: "Set up a type scale for headings, body text and small labels.",
            duration: "4 hours",
            completed: true,
            notes: "Set up a 1.25 (major third) scale in Figma."
          },
          {
            id: "task-1-3",
            title: "Gestalt principles in layouts",
            description: "Use proximity, common region and continuity to group related items.",
            duration: "3 hours",
            completed: true
          }
        ]
      },
      {
        id: "phase-2",
        phaseNumber: 2,
        title: "Phase 2: Working in Figma",
        description: "Auto Layout, components, variants and design tokens.",
        status: "completed",
        tasks: [
          {
            id: "task-2-1",
            title: "Auto Layout in Figma",
            description: "Build cards, navbars and tables that resize with the screen.",
            duration: "5 hours",
            completed: true,
            notes: "Practiced with min-width and max-width wrapping."
          },
          {
            id: "task-2-2",
            title: "Interactive components and variants",
            description: "Hover and active states, toggles and modal dialogs.",
            duration: "6 hours",
            completed: true
          }
        ]
      },
      {
        id: "phase-3",
        phaseNumber: 3,
        title: "Phase 3: Product skills",
        description: "Turn a business brief into user flows, wireframes and finished screens.",
        status: "in_progress",
        tasks: [
          {
            id: "task-3-1",
            title: "User journeys and information architecture",
            description: "Map each step from sign-up to a finished order or booking.",
            duration: "4 hours",
            completed: true,
            notes: "Completed flow diagram for local grocery order app."
          },
          {
            id: "task-3-2",
            title: "Responsive layouts for mobile and desktop",
            description: "Design the same screens at 1280px and 390px.",
            duration: "6 hours",
            completed: false,
            notes: "Currently working on mobile drawer navigation."
          },
          {
            id: "task-3-3",
            title: "Usability testing",
            description: "Run 3 short prototype tests and note where people get stuck.",
            duration: "4 hours",
            completed: false
          }
        ]
      },
      {
        id: "phase-4",
        phaseNumber: 4,
        title: "Phase 4: Portfolio Development",
        description: "Turn practice work into case studies that explain the problem, your choices and the result.",
        status: "in_progress",
        tasks: [
          {
            id: "task-4-1",
            title: "Case study: analytics dashboard redesign",
            description: "Write up the problem, what you tried, the wireframes and the final layout.",
            duration: "8 hours",
            completed: true,
            notes: "Added to portfolio with the Figma prototype embedded."
          },
          {
            id: "task-4-2",
            title: "Case study: food delivery app prototype",
            description: "Prototype ordering, tracking and messaging the rider.",
            duration: "10 hours",
            completed: false
          }
        ]
      },
      {
        id: "phase-5",
        phaseNumber: 5,
        title: "Phase 5: Working with clients",
        description: "Writing proposals, estimating time and keeping scope under control.",
        status: "locked",
        tasks: [
          {
            id: "task-5-1",
            title: "Asking clients the right questions",
            description: "What to ask before you quote a price.",
            duration: "3 hours",
            completed: false
          },
          {
            id: "task-5-2",
            title: "Writing proposals for local businesses",
            description: "Deliverables, milestones, payment schedule and how many revisions are included.",
            duration: "4 hours",
            completed: false
          }
        ]
      }
    ]
  }
};

export const initialResources: LearningResource[] = [
  {
    id: "res-1",
    title: "Figma for beginners: Auto Layout and components",
    category: "YouTube tutorials",
    domain: "UI/UX Design",
    skill: "Figma",
    difficulty: "Beginner",
    url: "https://www.youtube.com/watch?v=jwHm_yW2bvg",
    isPaid: false,
    estimatedTime: "45 mins",
    bookmarked: true,
    completed: true
  },
  {
    id: "res-2",
    title: "Laws of UX",
    category: "Articles",
    domain: "UI/UX Design",
    skill: "Design Principles",
    difficulty: "Beginner",
    url: "https://lawsofux.com",
    isPaid: false,
    estimatedTime: "30 mins",
    bookmarked: true,
    completed: true
  },
  {
    id: "res-3",
    title: "Refactoring UI",
    category: "Books",
    domain: "UI/UX Design",
    skill: "UI Layouts",
    difficulty: "Intermediate",
    url: "https://www.refactoringui.com",
    isPaid: true,
    estimatedTime: "3 hours",
    bookmarked: false,
    completed: false
  },
  {
    id: "res-4",
    title: "Tailwind CSS documentation",
    category: "Documentation",
    domain: "Programming",
    skill: "Tailwind CSS",
    difficulty: "Beginner",
    url: "https://tailwindcss.com/docs",
    isPaid: false,
    estimatedTime: "2 hours",
    bookmarked: true,
    completed: true
  },
  {
    id: "res-5",
    title: "Next.js App Router full course (freeCodeCamp)",
    category: "Free courses",
    domain: "Programming",
    skill: "React / Next.js",
    difficulty: "Intermediate",
    url: "https://www.youtube.com/watch?v=wm5gMKuwSYk",
    isPaid: false,
    estimatedTime: "5 hours",
    bookmarked: false,
    completed: false
  },
  {
    id: "res-6",
    title: "Frontend Mentor practice challenges",
    category: "Practice websites",
    domain: "Programming",
    skill: "HTML & CSS",
    difficulty: "Beginner",
    url: "https://www.frontendmentor.io",
    isPaid: false,
    estimatedTime: "Self-paced",
    bookmarked: true,
    completed: false
  },
  {
    id: "res-7",
    title: "Google UX Design Certificate materials",
    category: "Free courses",
    domain: "UI/UX Design",
    skill: "User Research",
    difficulty: "Intermediate",
    url: "https://grow.google/certificates/ux-design/",
    isPaid: false,
    estimatedTime: "12 hours",
    bookmarked: false,
    completed: false
  },
  {
    id: "res-8",
    title: "Growth.Design product case studies",
    category: "Articles",
    domain: "UI/UX Design",
    skill: "Product Strategy",
    difficulty: "Intermediate",
    url: "https://growth.design/case-studies",
    isPaid: false,
    estimatedTime: "2 hours",
    bookmarked: true,
    completed: true
  },
  {
    id: "res-9",
    title: "Component Gallery: components from real design systems",
    category: "Tools",
    domain: "UI/UX Design",
    skill: "Design Systems",
    difficulty: "Intermediate",
    url: "https://component.gallery",
    isPaid: false,
    estimatedTime: "1 hour",
    bookmarked: true,
    completed: false
  },
  {
    id: "res-10",
    title: "Intro to SQL (Kaggle Learn)",
    category: "Free courses",
    domain: "Data Analytics",
    skill: "SQL",
    difficulty: "Beginner",
    url: "https://www.kaggle.com/learn/intro-to-sql",
    isPaid: false,
    estimatedTime: "4 hours",
    bookmarked: false,
    completed: false
  },
  {
    id: "res-11",
    title: "HubSpot Academy: content marketing",
    category: "Free courses",
    domain: "Digital Marketing",
    skill: "SEO & Copywriting",
    difficulty: "Beginner",
    url: "https://academy.hubspot.com",
    isPaid: false,
    estimatedTime: "6 hours",
    bookmarked: false,
    completed: false
  },
  {
    id: "res-12",
    title: "React state with Redux Toolkit and Zustand",
    category: "YouTube tutorials",
    domain: "Programming",
    skill: "State Management",
    difficulty: "Intermediate",
    url: "https://youtube.com",
    isPaid: false,
    estimatedTime: "2.5 hours",
    bookmarked: false,
    completed: false
  },
  {
    id: "res-13",
    title: "Checklist Design: screen-by-screen UX checklists",
    category: "Tools",
    domain: "UI/UX Design",
    skill: "UI Layouts",
    difficulty: "Beginner",
    url: "https://www.checklist.design",
    isPaid: false,
    estimatedTime: "30 mins",
    bookmarked: true,
    completed: true
  },
  {
    id: "res-14",
    title: "Web accessibility by Google (Udacity)",
    category: "Free courses",
    domain: "UI/UX Design",
    skill: "Accessibility (a11y)",
    difficulty: "Intermediate",
    url: "https://www.udacity.com/course/web-accessibility--ud891",
    isPaid: false,
    estimatedTime: "3 hours",
    bookmarked: false,
    completed: false
  },
  {
    id: "res-15",
    title: "Smashing Magazine on micro-interactions",
    category: "Articles",
    domain: "UI/UX Design",
    skill: "Interaction Design",
    difficulty: "Advanced",
    url: "https://www.smashingmagazine.com",
    isPaid: false,
    estimatedTime: "40 mins",
    bookmarked: false,
    completed: false
  }
];

export const initialPracticeProjects: PracticeProject[] = [
  {
    id: "prac-1",
    title: "SaaS Analytics Dashboard Redesign",
    domain: "UI/UX Design",
    difficulty: "Intermediate",
    description: "Redesign a dashboard for a delivery company's operations team: data tables, filters, a few summary numbers and a side drawer for quick actions.",
    requiredSkills: ["Figma", "Design Systems", "Data Visualization", "Auto Layout"],
    estimatedTime: "12 hours",
    deliverables: [
      "Figma Prototype file link",
      "Desktop layout (1440px) & Tablet layout (768px)",
      "Design tokens sheet (Colors, Spacing, Typography)",
      "Interactive status filter component"
    ],
    evaluationCriteria: [
      "WCAG AA contrast compliance across all text labels",
      "The most important number on each screen is obvious",
      "Proper Auto Layout nesting with responsive resizing",
      "Logical placement of primary and secondary CTAs"
    ],
    status: "completed",
    submissionNotes: "Three screens at desktop and mobile sizes, with charts that pass contrast checks.",
    submissionUrl: "https://figma.com/file/sample-saas-dashboard",
    addedToPortfolio: true
  },
  {
    id: "prac-2",
    title: "Local Artisan E-Commerce Checkout Flow",
    domain: "UI/UX Design",
    difficulty: "Beginner",
    description: "Design a 3-step checkout for a Dhaka handicrafts shop that takes bKash, Nagad and cash on delivery.",
    requiredSkills: ["Wireframing", "Figma", "User Flows", "Mobile UX"],
    estimatedTime: "8 hours",
    deliverables: [
      "Step-by-step user flow diagram",
      "Low-fidelity wireframes",
      "High-fidelity responsive mobile checkout screens (390px)",
      "Order confirmation and tracking status screen"
    ],
    evaluationCriteria: [
      "Form validation states (error, active, filled)",
      "Every payment method is reachable in two taps",
      "Clear delivery fee and order total breakdown"
    ],
    status: "in_progress",
    submissionNotes: "Steps 1 and 2 drafted. Still working on the payment method picker.",
    submissionUrl: "",
    addedToPortfolio: false
  },
  {
    id: "prac-3",
    title: "Doctor appointment booking app",
    domain: "UI/UX Design",
    difficulty: "Intermediate",
    description: "Design a mobile flow for patients to find a nearby specialist, pick a time slot and upload an old prescription.",
    requiredSkills: ["Figma", "Mobile App UI", "Prototyping", "Design Systems"],
    estimatedTime: "14 hours",
    deliverables: [
      "Onboarding & Doctor search results",
      "Doctor detail profile & review ratings",
      "Date & Slot picker modal",
      "Prescription file uploader with preview"
    ],
    evaluationCriteria: [
      "Thumb-friendly tap targets (min 44px)",
      "Simple calendar navigation for elderly users",
      "Clear feedback on booking confirmation"
    ],
    status: "not_started",
    addedToPortfolio: false
  },
  {
    id: "prac-4",
    title: "Freelance Client Invoice Generator Web App",
    domain: "Programming",
    difficulty: "Intermediate",
    description: "Build a Next.js app that lets freelancers make PDF invoices with line items and VAT.",
    requiredSkills: ["React / Next.js", "Tailwind CSS", "TypeScript"],
    estimatedTime: "10 hours",
    deliverables: [
      "Live deployed Vercel link",
      "GitHub source repository",
      "Client profile management & PDF download"
    ],
    evaluationCriteria: [
      "Accurate real-time subtotal and tax calculation",
      "Print-ready stylesheet styling",
      "Clean TypeScript definitions"
    ],
    status: "not_started",
    addedToPortfolio: false
  },
  {
    id: "prac-5",
    title: "Pricing page with a monthly and yearly toggle",
    domain: "Programming",
    difficulty: "Beginner",
    description: "Code a pricing page with a monthly and yearly toggle, an FAQ accordion, a plan comparison table and a taka/dollar switch.",
    requiredSkills: ["HTML & CSS", "Tailwind CSS", "JavaScript"],
    estimatedTime: "6 hours",
    deliverables: ["Responsive web page code", "Working discount calculation switch"],
    evaluationCriteria: ["Smooth CSS transitions", "Accessible accordion keyboard navigation"],
    status: "not_started",
    addedToPortfolio: false
  },
  {
    id: "prac-6",
    title: "Organic food shop landing page",
    domain: "UI/UX Design",
    difficulty: "Beginner",
    description: "Redesign the top section, product benefits and customer quotes for a small organic food shop in Dhaka.",
    requiredSkills: ["Figma", "Visual Hierarchy", "Typography"],
    estimatedTime: "5 hours",
    deliverables: ["High-fidelity Figma landing page design", "Asset export kit"],
    evaluationCriteria: ["Consistent spacing and rhythm", "A visitor can tell what the shop sells within five seconds"],
    status: "not_started",
    addedToPortfolio: false
  },
  {
    id: "prac-7",
    title: "Customer churn analysis notebook",
    domain: "Data Analytics",
    difficulty: "Advanced",
    description: "Explore 5,000 transactions from a small retailer in Python and Pandas and find which customers stop buying, and why.",
    requiredSkills: ["Python", "Pandas", "Data Visualization", "SQL"],
    estimatedTime: "12 hours",
    deliverables: ["Jupyter Notebook with charts", "Five-slide summary for the shop owner"],
    evaluationCriteria: ["Clean data handling", "Recommendations the owner can act on"],
    status: "not_started",
    addedToPortfolio: false
  },
  {
    id: "prac-8",
    title: "SEO audit and content plan",
    domain: "Digital Marketing",
    difficulty: "Intermediate",
    description: "Run a keyword gap analysis for a software company and group the results into 5 topic clusters.",
    requiredSkills: ["SEO", "Content Strategy", "Market Research"],
    estimatedTime: "8 hours",
    deliverables: ["Keyword mapping spreadsheet", "3 sample outline briefs"],
    evaluationCriteria: ["Search intent alignment", "High difficulty vs volume balance"],
    status: "not_started",
    addedToPortfolio: false
  }
];

export const initialPortfolioProjects: PortfolioProject[] = [
  {
    id: "port-1",
    userId: "user-learner-1",
    title: "LogiTrack: dispatcher console redesign",
    description: "Practice case study: a redesign of a freight dispatcher console, tested with four fleet operators.",
    problemStatement: "Freight dispatchers were overwhelmed by fragmented spreadsheets, causing delayed route assignments and frequent manual miscalculations.",
    approach: "Conducted contextual interviews with 4 fleet operators, identified 5 critical daily workflows, created low-fidelity wireframes, and built an information-dense Figma component system.",
    skillsUsed: ["UI/UX Design", "Figma", "Design Systems", "User Research", "Data Visualization"],
    toolsUsed: ["Figma", "FigJam", "Contrast Checker", "Notion"],
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80",
    projectUrl: "https://dokkhonagorik.app/preview/logitrack",
    githubUrl: "",
    completionDate: "2026-11-05",
    keyOutcomes: "Across 8 test tasks, median time to book a shipment fell from 4.2 to 1.8 minutes. Two operators still preferred the old search.",
    isPublished: true
  },
  {
    id: "port-2",
    userId: "user-earner-1",
    title: "AgroFresh: wholesale produce ordering",
    description: "An ordering web app that lets Dhaka restaurants buy vegetables directly from farmers in Bogura and Jashore.",
    problemStatement: "Restaurateurs wasted hours every midnight placing phone orders with unpredictable wholesale pricing and inconsistent delivery manifests.",
    approach: "Designed a mobile-first catalog with live batch pricing, scheduled morning delivery slots, and automated SMS invoice receipts.",
    skillsUsed: ["Figma", "Mobile UI", "Information Architecture", "Design Systems"],
    toolsUsed: ["Figma", "Whimsical"],
    imageUrl: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80",
    projectUrl: "https://dokkhonagorik.app/preview/agrofresh",
    githubUrl: "",
    completionDate: "2026-10-12",
    keyOutcomes: "Six-week pilot with 6 restaurants and 4 suppliers; about ৳3.2 lakh of orders went through it.",
    isPublished: true
  },
  {
    id: "port-3",
    userId: "user-earner-1",
    title: "FinPulse: bookkeeping app for small shops",
    description: "A bookkeeping app for shop owners who are not accountants, with Bangla voice prompts and picture cues.",
    problemStatement: "Small grocery and pharmacy owners in Bangladesh struggle with complex bookkeeping software, resulting in untracked credit dues.",
    approach: "Built high-contrast visual cards with one-tap entry for Cash In / Cash Out and automated daily WhatsApp balance summaries.",
    skillsUsed: ["Fintech UX", "Mobile Design", "Figma", "Prototyping"],
    toolsUsed: ["Figma", "Lottie"],
    imageUrl: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&auto=format&fit=crop&q=80",
    projectUrl: "https://dokkhonagorik.app/preview/finpulse",
    completionDate: "2026-09-28",
    keyOutcomes: "Tested with 12 shop owners in Mirpur; 10 recorded a full day of sales without help.",
    isPublished: true
  },
  {
    id: "port-4",
    userId: "user-earner-2",
    title: "BengalStore: storefront rebuild",
    description: "A headless storefront for a Dhaka clothing seller, built with Next.js, Tailwind CSS and bKash checkout.",
    problemStatement: "Legacy WooCommerce site suffered 6.5s load times on 4G connections, driving mobile bounce rates over 68%.",
    approach: "Architected static generation with ISR, image optimization, and optimistic cart updates.",
    skillsUsed: ["React / Next.js", "TypeScript", "Tailwind CSS", "Performance Optimization"],
    toolsUsed: ["VS Code", "Vercel", "Chrome DevTools"],
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80",
    projectUrl: "https://bengalstore-demo.vercel.app",
    githubUrl: "https://github.com/bengalstore/frontend",
    completionDate: "2026-10-02",
    keyOutcomes: "Mobile Lighthouse performance went from 41 to 92; checkout completion rose from 1.2% to 2.1% in the first month.",
    isPublished: true
  }
];

export const initialMarketplaceProjects: MarketplaceProject[] = [
  {
    id: "proj-1",
    businessId: "user-business-1",
    businessName: "Karnaphuli Courier",
    businessIndustry: "Logistics & Supply Chain",
    title: "Driver Dispatch & Route Scheduling Web Console Redesign",
    category: "UI/UX Design",
    description: "We need a UI/UX designer to redesign our dispatcher dashboard: assigning riders, seeing where vans are, and handling failed or delayed deliveries. Our operations team in Agrabad will review each round.",
    requiredSkills: ["Figma", "UI/UX Design", "Design Systems", "Data Visualization"],
    experienceLevel: "Intermediate",
    workType: "Remote",
    collaborationType: "Individual",
    budgetBDT: 35000,
    budgetType: "fixed",
    duration: "3 weeks",
    deadline: "2026-12-15",
    postedDate: "2026-11-18",
    deliverables: [
      "Complete Figma design file with interactive prototype",
      "Component specification & design tokens handover",
      "Responsive views for desktop (1440px) and tablet (1024px)",
      "3 review iterations based on operations team feedback"
    ],
    acceptanceCriteria: [
      "Clear rider status: active, idle, delayed",
      "Reassigning a parcel takes no more than two clicks",
      "All text meets WCAG AA contrast"
    ],
    applicantCount: 3,
    status: "open"
  },
  {
    id: "proj-2",
    businessId: "user-business-2",
    businessName: "Barind Organic Foods",
    businessIndustry: "Agro & Food Processing",
    title: "Direct-to-Consumer Organic Honey & Ghee Brand Website",
    category: "Web Development",
    description: "We want a developer or small team to build our online shop for honey, ghee and mustard oil. It needs bKash and Nagad payments, customer reviews, and Bangla and English.",
    requiredSkills: ["React / Next.js", "Tailwind CSS", "TypeScript", "Responsive Web"],
    experienceLevel: "Intermediate",
    workType: "Remote",
    collaborationType: "Either",
    budgetBDT: 45000,
    budgetType: "range",
    budgetMaxBDT: 55000,
    duration: "4 weeks",
    deadline: "2026-12-25",
    postedDate: "2026-11-20",
    deliverables: [
      "Production-ready Next.js application repository",
      "Integration with payment gateway webhook",
      "Mobile-optimized product detail pages & checkout",
      "Admin order management overview screen"
    ],
    acceptanceCriteria: [
      "Product pages load in under 3 seconds on a mid-range phone over 4G",
      "Automated tests cover the checkout flow"
    ],
    applicantCount: 5,
    status: "open"
  },
  {
    id: "proj-3",
    businessId: "user-business-3",
    businessName: "Nirala Superstores",
    businessIndustry: "Retail & Point of Sale",
    title: "Store Inventory Barcode Scanner UI for Tablet",
    category: "UI/UX Design",
    description: "Design a tablet app for shop floor staff to scan a barcode, check warehouse stock and request a restock in a few taps.",
    requiredSkills: ["Figma", "UI/UX Design", "Mobile App UI"],
    experienceLevel: "Entry",
    workType: "Remote",
    collaborationType: "Individual",
    budgetBDT: 22000,
    budgetType: "fixed",
    duration: "2 weeks",
    deadline: "2026-12-10",
    postedDate: "2026-11-15",
    deliverables: [
      "Figma UI flow with large touch targets",
      "Offline state & low-connectivity warning indicators",
      "Stock lookup search modal"
    ],
    acceptanceCriteria: [
      "Designed specifically for iPad and 10-inch Android tablets",
      "Minimal text entry required; tap and swipe oriented"
    ],
    applicantCount: 2,
    status: "open"
  },
  {
    id: "proj-4",
    businessId: "user-business-1",
    businessName: "Karnaphuli Courier",
    businessIndustry: "Logistics & Supply Chain",
    title: "Customer Mobile Tracking & Push Notification Flow",
    category: "UI/UX Design",
    description: "Design the customer tracking screen for parcels, with the rider on a map and an SMS or push message at each step.",
    requiredSkills: ["Figma", "Mobile UI", "Prototyping"],
    experienceLevel: "Intermediate",
    workType: "Remote",
    collaborationType: "Individual",
    budgetBDT: 28000,
    budgetType: "fixed",
    duration: "2 weeks",
    deadline: "2026-12-20",
    postedDate: "2026-11-19",
    deliverables: [
      "Live tracking status UI with estimated delivery timer",
      "Rider rating & tipping modal",
      "Delivered and failed-delivery states"
    ],
    acceptanceCriteria: ["Compatible with iOS Human Interface Guidelines & Material Design 3"],
    applicantCount: 4,
    status: "open"
  },
  {
    id: "proj-5",
    businessId: "user-business-2",
    businessName: "Barind Organic Foods",
    businessIndustry: "Agro & Food Processing",
    title: "Social Media Campaign Visual Identity & Brand Assets",
    category: "Graphic Design",
    description: "Design 15 Facebook and Instagram posts for our winter mustard oil and Sundarban honey.",
    requiredSkills: ["Graphic Design", "Social Media Marketing", "Canva / Figma", "Copywriting"],
    experienceLevel: "Entry",
    workType: "Remote",
    collaborationType: "Individual",
    budgetBDT: 15000,
    budgetType: "fixed",
    duration: "10 days",
    deadline: "2026-12-05",
    postedDate: "2026-11-21",
    deliverables: [
      "15 square (1080x1080) and story (1080x1920) templates",
      "Source design files and compressed web assets"
    ],
    acceptanceCriteria: ["Brand guidelines adherence", "Cohesive color grading"],
    applicantCount: 6,
    status: "open"
  },
  {
    id: "proj-6",
    businessId: "user-business-3",
    businessName: "Nirala Superstores",
    businessIndustry: "Retail & Point of Sale",
    title: "Sales Trend Analysis & Demand Forecasting Dashboard",
    category: "Data Analytics",
    description: "Analyze 12 months of multi-store POS transaction records to highlight top-selling product categories, regional margin discrepancies, and stockout patterns.",
    requiredSkills: ["Data Analytics", "SQL", "Data Visualization", "Python"],
    experienceLevel: "Intermediate",
    workType: "Remote",
    collaborationType: "Either",
    budgetBDT: 40000,
    budgetType: "fixed",
    duration: "3 weeks",
    deadline: "2026-12-18",
    postedDate: "2026-11-17",
    deliverables: [
      "Interactive analytics dashboard",
      "A short written summary of what the numbers show"
    ],
    acceptanceCriteria: ["Validated calculations and clear metric glossaries"],
    applicantCount: 2,
    status: "open"
  },
  {
    id: "proj-7",
    businessId: "user-business-1",
    businessName: "Karnaphuli Courier",
    businessIndustry: "Logistics & Supply Chain",
    title: "Customer Support Chatbot Flow & Scriptwriting",
    category: "Content Writing",
    description: "Write conversational prompts and fallbacks for our WhatsApp delivery inquiry assistant.",
    requiredSkills: ["Content Writing", "Conversational UX", "Copywriting"],
    experienceLevel: "Entry",
    workType: "Remote",
    collaborationType: "Individual",
    budgetBDT: 15000,
    budgetType: "fixed",
    duration: "1 week",
    deadline: "2026-12-02",
    postedDate: "2026-11-22",
    deliverables: ["Conversation flowchart", "Spreadsheet of 40 FAQ intent replies"],
    acceptanceCriteria: ["Polite tone, and every reply ends with a clear next step"],
    applicantCount: 1,
    status: "open"
  },
  {
    id: "proj-8",
    businessId: "user-business-2",
    businessName: "Barind Organic Foods",
    businessIndustry: "Agro & Food Processing",
    title: "Packaging Label Design for Export Tea Collection",
    category: "Graphic Design",
    description: "Design labels for our Sylhet orthodox black tea tins, for shop buyers in Europe.",
    requiredSkills: ["Graphic Design", "Brand Identity", "Packaging Design"],
    experienceLevel: "Intermediate",
    workType: "Remote",
    collaborationType: "Individual",
    budgetBDT: 25000,
    budgetType: "fixed",
    duration: "2 weeks",
    deadline: "2026-12-12",
    postedDate: "2026-11-16",
    deliverables: ["Print-ready vector CMYK PDF files with bleed guides", "Mockups of the labelled tins"],
    acceptanceCriteria: ["Leaves room for EU ingredient and allergen text"],
    applicantCount: 3,
    status: "open"
  },
  {
    id: "proj-9",
    businessId: "user-business-3",
    businessName: "Nirala Superstores",
    businessIndustry: "Retail & Point of Sale",
    title: "PostgreSQL Database Query Optimization for POS Sync",
    category: "Programming",
    description: "Our nightly sync from 14 stores into PostgreSQL takes over three hours. Find the slow queries and fix the indexes.",
    requiredSkills: ["SQL", "PostgreSQL", "Database Optimization", "Backend"],
    experienceLevel: "Expert",
    workType: "Remote",
    collaborationType: "Individual",
    budgetBDT: 50000,
    budgetType: "fixed",
    duration: "2 weeks",
    deadline: "2026-12-14",
    postedDate: "2026-11-14",
    deliverables: ["Optimized schema migration script", "Query performance benchmark report"],
    acceptanceCriteria: ["Nightly sync finishes in under one hour"],
    applicantCount: 4,
    status: "open"
  },
  {
    id: "proj-10",
    businessId: "user-business-1",
    businessName: "Karnaphuli Courier",
    businessIndustry: "Logistics & Supply Chain",
    title: "Video Explainer Animation for New Merchant Portal",
    category: "Video Editing",
    description: "Make a 90-second animated walkthrough of our merchant portal: uploading parcels by CSV and next-day payouts.",
    requiredSkills: ["Video Editing", "Motion Graphics", "After Effects"],
    experienceLevel: "Intermediate",
    workType: "Remote",
    collaborationType: "Individual",
    budgetBDT: 30000,
    budgetType: "fixed",
    duration: "2 weeks",
    deadline: "2026-12-22",
    postedDate: "2026-11-17",
    deliverables: ["1080p full HD MP4 video", "Bangla voiceover with background music"],
    acceptanceCriteria: ["Captions are readable on a phone screen"],
    applicantCount: 2,
    status: "open"
  },
  {
    id: "proj-11",
    businessId: "user-business-2",
    businessName: "Barind Organic Foods",
    businessIndustry: "Agro & Food Processing",
    title: "B2B Wholesale Lead Generation & Outreach Strategy",
    category: "Digital Marketing",
    description: "Identify and qualify 200 retail grocery and supermarket buyers in Chittagong and Sylhet divisions.",
    requiredSkills: ["Digital Marketing", "Lead Generation", "Market Research"],
    experienceLevel: "Entry",
    workType: "Remote",
    collaborationType: "Individual",
    budgetBDT: 18000,
    budgetType: "fixed",
    duration: "2 weeks",
    deadline: "2026-12-08",
    postedDate: "2026-11-20",
    deliverables: ["Google Sheet with buyer name, shop, phone and email, each one checked"],
    acceptanceCriteria: ["Minimum 90% email deliverability rate"],
    applicantCount: 3,
    status: "open"
  },
  {
    id: "proj-12",
    businessId: "user-business-3",
    businessName: "Nirala Superstores",
    businessIndustry: "Retail & Point of Sale",
    title: "Security review of our store API",
    category: "Programming",
    description: "Run a penetration test and security review of our Node.js services, including how we handle JWTs.",
    requiredSkills: ["Cybersecurity", "Node.js", "API Security", "Penetration Testing"],
    experienceLevel: "Expert",
    workType: "Remote",
    collaborationType: "Individual",
    budgetBDT: 60000,
    budgetType: "fixed",
    duration: "3 weeks",
    deadline: "2026-12-30",
    postedDate: "2026-11-13",
    deliverables: ["Findings ranked by severity, with suggested fixes"],
    acceptanceCriteria: ["OWASP Top 10 compliance audit checklist"],
    applicantCount: 2,
    status: "open"
  }
];

export const initialApplications: ProjectApplication[] = [
  {
    id: "app-1",
    projectId: "proj-1",
    projectTitle: "Driver Dispatch & Route Scheduling Web Console Redesign",
    businessId: "user-business-1",
    businessName: "Karnaphuli Courier",
    earnerId: "user-earner-1",
    earnerName: "Sabbir Hossain",
    earnerTitle: "Product Designer & UI/UX Specialist",
    coverMessage: "I have designed ordering and delivery screens before; AgroFresh schedules morning deliveries for restaurants. I would split this into three milestones: flows and wireframes, high-fidelity screens with tokens, then handoff. Three weeks works for me.",
    proposedBudgetBDT: 35000,
    estimatedCompletionTime: "3 weeks",
    portfolioProjectId: "port-2",
    relevantSkills: ["Figma", "UI/UX Design", "Design Systems", "Data Visualization"],
    status: "Accepted",
    appliedDate: "2026-11-19T10:00:00Z"
  },
  {
    id: "app-2",
    projectId: "proj-2",
    projectTitle: "Direct-to-Consumer Organic Honey & Ghee Brand Website",
    businessId: "user-business-2",
    businessName: "Barind Organic Foods",
    earnerId: "user-earner-2",
    earnerName: "Maliha Chowdhury",
    earnerTitle: "Full-Stack Web & Next.js Engineer",
    coverMessage: "I built the BengalStore storefront, which takes bKash payments and loads quickly on 4G. I can build your shop, checkout and a simple order screen for your team in four weeks for ৳48,000.",
    proposedBudgetBDT: 48000,
    estimatedCompletionTime: "4 weeks",
    portfolioProjectId: "port-4",
    relevantSkills: ["React / Next.js", "TypeScript", "Tailwind CSS"],
    status: "Under Review",
    appliedDate: "2026-11-21T14:30:00Z"
  },
  {
    id: "app-3",
    projectId: "proj-3",
    projectTitle: "Store Inventory Barcode Scanner UI for Tablet",
    businessId: "user-business-3",
    businessName: "Nirala Superstores",
    earnerId: "user-earner-1",
    earnerName: "Sabbir Hossain",
    earnerTitle: "Product Designer & UI/UX Specialist",
    coverMessage: "Shop floor staff need big tap targets and as little typing as possible. I designed FinPulse for Mirpur shop owners with the same limits. Two weeks is enough for the scan, lookup and restock flow.",
    proposedBudgetBDT: 22000,
    estimatedCompletionTime: "2 weeks",
    portfolioProjectId: "port-3",
    relevantSkills: ["Figma", "UI/UX Design", "Mobile App UI"],
    status: "Shortlisted",
    appliedDate: "2026-11-18T16:00:00Z"
  }
];

export const initialActiveProjects: ActiveProject[] = [
  {
    id: "act-1",
    projectId: "proj-1",
    projectTitle: "Driver Dispatch & Route Scheduling Web Console Redesign",
    businessId: "user-business-1",
    businessName: "Karnaphuli Courier",
    earnerId: "user-earner-1",
    earnerName: "Sabbir Hossain",
    role: "UI/UX designer",
    deadline: "2026-12-15",
    status: "in_progress",
    totalBudgetBDT: 35000,
    clientFeedback: "Wireframes approved. For the high-fidelity round, please let dispatchers reassign a parcel by drag and drop; they asked for it in review.",
    milestones: [
      {
        id: "ms-1-1",
        title: "Milestone 1: Wireframes and user flows",
        description: "Wireframes for the desktop and tablet dispatch views, with empty, loading and error states.",
        amountBDT: 10000,
        deadline: "2026-11-26",
        status: "approved",
        deliverableUrl: "https://figma.com/file/dispatch-wireframes-sample",
        submissionNotes: "Low-fidelity flows for desktop and tablet. Walked the dispatch manager through them on a call."
      },
      {
        id: "ms-1-2",
        title: "Milestone 2: High-fidelity screens and design tokens",
        description: "Tokens, type scale, rider table and filters.",
        amountBDT: 15000,
        deadline: "2026-12-07",
        status: "submitted",
        deliverableUrl: "https://figma.com/file/dispatch-hifi-prototype",
        submissionNotes: "High-fidelity prototype in Figma, filled with sample parcels from your October export."
      },
      {
        id: "ms-1-3",
        title: "Milestone 3: Developer handoff",
        description: "Specs, SVG icons and notes on interactions for your developers.",
        amountBDT: 10000,
        deadline: "2026-12-15",
        status: "pending"
      }
    ]
  }
];

export const initialTransactions: Transaction[] = [
  {
    id: "tx-1",
    userId: "user-earner-1",
    projectId: "proj-1",
    projectTitle: "Driver Dispatch & Route Scheduling Web Console Redesign",
    type: "earning",
    amountBDT: 10000,
    status: "completed",
    date: "2026-11-26T15:20:00Z",
    reference: "DN-TXN-48217 (milestone 1 released)"
  },
  {
    id: "tx-2",
    userId: "user-earner-1",
    projectId: "proj-1",
    projectTitle: "Driver Dispatch & Route Scheduling Web Console Redesign",
    type: "earning",
    amountBDT: 15000,
    status: "pending",
    date: "2026-12-01T11:40:00Z",
    reference: "DN-TXN-48862 (milestone 2 held in escrow)"
  },
  {
    id: "tx-3",
    userId: "user-business-1",
    projectId: "proj-1",
    projectTitle: "Driver Dispatch & Route Scheduling Web Console Redesign",
    type: "spending",
    amountBDT: 10000,
    status: "completed",
    date: "2026-11-26T15:20:00Z",
    reference: "DN-ESC-31904 (milestone 1 approved)"
  }
];

export const initialReviews: Review[] = [
  {
    id: "rev-1",
    projectId: "proj-1",
    projectTitle: "Driver Dispatch & Route Scheduling Web Console Redesign",
    fromUserId: "user-business-1",
    fromUserName: "Karnaphuli Courier",
    toUserId: "user-earner-1",
    toUserName: "Sabbir Hossain",
    rating: 4,
    comment: "Milestone 1 arrived on time and the flows matched how our dispatchers actually work. We had to ask twice for the tablet layout, but once he had our notes it was right.",
    createdAt: "2026-11-26T16:10:00Z"
  },
  {
    id: "rev-2",
    projectId: "proj-legacy",
    projectTitle: "Farm shop phone ordering app",
    fromUserId: "user-business-2",
    fromUserName: "Barind Organic Foods",
    toUserId: "user-earner-1",
    toUserName: "Sabbir Hossain",
    rating: 4,
    comment: "Sabbir asked good questions about how our customers order by phone, and the screens reflected that. The handoff file needed some cleanup before our developer could use it.",
    createdAt: "2026-10-15T11:00:00Z"
  }
];

export const initialTeams: Team[] = [
  {
    id: "team-1",
    creatorId: "user-earner-1",
    name: "PixelPulse Design & Dev Studio",
    tagline: "Product design and Next.js builds for small businesses in Bangladesh.",
    description: "Three of us: Sabbir designs, Maliha builds in Next.js and Arif writes the copy. We take projects that need all three.",
    skills: ["Figma", "UI/UX Design", "React / Next.js", "Tailwind CSS", "User Research"],
    projectsCompleted: 4,
    members: [
      {
        userId: "user-earner-1",
        name: "Sabbir Hossain",
        role: "Team Leader",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        joinedDate: "2026-09-01"
      },
      {
        userId: "user-earner-2",
        name: "Maliha Chowdhury",
        role: "Developer",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
        joinedDate: "2026-09-14"
      },
      {
        userId: "user-earner-3",
        name: "Arifur Rahman",
        role: "Content Specialist",
        joinedDate: "2026-09-21"
      }
    ]
  }
];

export const initialNotifications: Notification[] = [
  {
    id: "notif-1",
    userId: "user-learner-1",
    title: "Phase completed",
    message: "You completed Phase 1: Foundations of your UI/UX roadmap.",
    type: "roadmap",
    link: "/learner/roadmap",
    read: false,
    createdAt: "2026-11-22T08:00:00Z"
  },
  {
    id: "notif-2",
    userId: "user-learner-1",
    title: "Suggested practice project",
    message: "You finished Auto Layout in Figma. 'Local Artisan E-Commerce Checkout Flow' puts it to use.",
    type: "resource",
    link: "/learner/practice",
    read: false,
    createdAt: "2026-11-21T10:30:00Z"
  },
  {
    id: "notif-3",
    userId: "user-earner-1",
    title: "Application accepted",
    message: "Karnaphuli Courier accepted your application for 'Driver Dispatch & Route Scheduling Web Console Redesign'. The ৳35,000 budget is funded in escrow.",
    type: "application",
    link: "/earner/active-projects",
    read: false,
    createdAt: "2026-11-20T09:30:00Z"
  },
  {
    id: "notif-4",
    userId: "user-earner-1",
    title: "Payment released: ৳10,000",
    message: "Milestone 1 was approved. ৳10,000 is in your demo earnings balance.",
    type: "payment",
    link: "/earner/earnings",
    read: true,
    createdAt: "2026-11-26T15:25:00Z"
  },
  {
    id: "notif-5",
    userId: "user-business-1",
    title: "New application",
    message: "Sabbir Hossain applied to 'Driver Dispatch & Route Scheduling Web Console Redesign'.",
    type: "application",
    link: "/business/applications",
    read: true,
    createdAt: "2026-11-19T10:00:00Z"
  }
];
