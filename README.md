# DokkhoNagorik (দক্ষ নাগরিক)

**Learn with direction. Prove your skills. Earn with confidence.**

DokkhoNagorik is a full-stack **Skill-to-Income** SaaS ecosystem built for Bangladesh's emerging digital workforce and SMEs. Unlike passive course platforms or speculative freelance marketplaces, DokkhoNagorik connects structured skill development directly to verified, escrow-backed commercial project delivery.

- **Live Production:** [https://dokkhonagorik.vercel.app](https://dokkhonagorik.vercel.app)
- **Repository:** [https://github.com/aseerawsaf45-dev/DokkhoNagorik](https://github.com/aseerawsaf45-dev/DokkhoNagorik)

---

## Table of Contents

1. [Product Philosophy & Ecosystem](#product-philosophy--ecosystem)
2. [Role-Based Workspaces & Routes](#role-based-workspaces--routes)
3. [Key Features & Interactive Systems](#key-features--interactive-systems)
4. [Tech Stack](#tech-stack)
5. [Project Structure](#project-structure)
6. [Data Layer & Matching Engine](#data-layer--matching-engine)
7. [Security, Privacy & SEO](#security-privacy--seo)
8. [Demo Accounts](#demo-accounts)
9. [Local Development & Deployment](#local-development--deployment)

---

## Product Philosophy & Ecosystem

1. **Learners** — University students, fresh graduates, and career switchers discover their strengths through diagnostic assessments, follow 5-phase structured roadmaps, complete real-world practice briefs, and build verified portfolio case studies.
2. **Earners** — Vetted individuals and small squads match with pre-funded SME projects based on verified skill rubrics, deliver milestones, collaborate in teams, and receive payouts in BDT via bKash, Nagad, or bank transfer (BEFTN/NPSB).
3. **Business Partners (SMEs)** — Startups, agencies, and local enterprises post scoped project briefs, browse verified earners, review rubric-matched applications, and fund milestone escrow vaults before work begins.
4. **Admins** — Platform operators oversee user directories, moderation queues, and system health.

---

## Role-Based Workspaces & Routes

### Public & Marketing Routes
| Route | Description |
| :--- | :--- |
| `/` | Landing page with WebGL2 `<DotField />` background, interactive project ledger, earnings estimator, and FAQ. |
| `/how-it-works` | Step-by-step walkthrough of the skill-to-income journey. |
| `/explore-skills` | Browse available skill domains and career tracks. |
| `/roadmaps` & `/roadmaps/[slug]` | Public 5-phase learning roadmaps (e.g., `frontend`, `ui-ux`). |
| `/for-businesses` | Value proposition, escrow protection, and squad hiring for SMEs. |
| `/about` | Mission, platform philosophy, and Bangladesh-first focus. |
| `/login` & `/register` | Authentication pages with instant demo role presets. |
| `/onboarding/learner`, `/onboarding/earner`, `/onboarding/business` | Role-specific onboarding flows. |
| `/u/[username]` | Public verifiable portfolio profile page. |
| `/privacy` & `/terms` | Legal Privacy Policy and Terms of Service pages. |

### Learner Workspace (`/learner`)
- `/learner` — Overview dashboard with roadmap progress, assessment readiness, and recommended next steps.
- `/learner/roadmap` & `/learner/plan` — Structured 5-phase syllabi and personalized study plan.
- `/learner/domains` — Domain exploration and skill-gap analysis.
- `/learner/resources` — Curated learning materials.
- `/learner/practice` — Production-grade practice briefs.
- `/learner/portfolio` — Case study builder with live preview links.
- `/learner/assessment` & `/learner/assessments` — Diagnostic skill benchmarking.
- `/learner/certificates/[id]` — Verifiable completion certificates.
- `/learner/ranking` & `/learner/featured` — Leaderboard and featured learner showcase.
- `/learner/become-earner` — Transition flow from Learner to verified Earner.
- `/learner/settings` — Profile and preference management.

### Earner Workspace (`/earner`)
- `/earner` — Earner overview with active contracts, earnings summary, and match score.
- `/earner/find-projects` — Filterable SME project marketplace with escrow status.
- `/earner/recommended` — Projects ranked by the skill-matching engine.
- `/earner/applications` — Track submitted project proposals.
- `/earner/active-projects` — Manage ongoing milestones and deliverables.
- `/earner/earnings` — Track BDT payouts, escrow holds, and settlement history.
- `/earner/reviews` — Client ratings and rubric feedback.
- `/earner/teams` — Multi-disciplinary squad collaboration.
- `/earner/settings` — Payout methods and profile settings.

### Business / SME Workspace (`/business`)
- `/business` — SME dashboard overview.
- `/business/post-project` — Create and publish scoped project briefs with milestone budgets.
- `/business/projects` — Manage active and draft projects.
- `/business/browse-earners` — Discover vetted earners by skill and portfolio proof.
- `/business/applications` — Review incoming earner applications.
- `/business/payments` — Fund and release milestone escrow payments.
- `/business/settings` — Organization profile and billing settings.

### Admin & System Routes
- `/admin` — Platform administration, moderation queue, and user directory.
- `/notifications` — Cross-role notification center.
- `/api/assistant` — AI assistant API endpoint.

---

## Key Features & Interactive Systems

- **WebGL2 `<DotField />` Background:** Custom instanced WebGL2 dot-field shader (`src/components/landing/DotField.jsx`) with cursor lens magnification, glow, rolling wave motion, and sparkle tuned to DokkhoNagorik's paddy-green (`#1C6B48`) and haldi gold (`#F2C14E`) palette.
- **Interactive Earnings Estimator:** Real-time monthly BDT income calculator based on practice domain and weekly hours.
- **Demo Role Switcher:** Floating role switcher (`src/components/shared/DemoRoleSwitcher.tsx`) to jump between Learner, Earner, Business, and Admin workspaces without re-logging in.
- **Local Persistence:** All mutations (project posts, applications, roadmap progress, portfolio updates, cookie consent) persist in `localStorage` via `mockStore.ts`.

---

## Tech Stack

- **Framework:** Next.js 16.4.6 (App Router, Turbopack, `cacheComponents`, `partialPrefetching`)
- **Language:** TypeScript (strict type checking)
- **Styling:** Tailwind CSS v4, custom CSS design tokens (`src/app/globals.css`)
- **Icons & UI:** `lucide-react`, accessible custom UI primitives (`src/components/ui/`)
- **Forms & Validation:** `react-hook-form`, `zod`
- **Graphics:** WebGL2 (`DotField.jsx`)
- **Deployment:** Vercel (`iad1`)

---

## Project Structure

```text
src/
├── app/
│   ├── about/, how-it-works/, explore-skills/, for-businesses/
│   ├── privacy/, terms/, login/, register/, notifications/
│   ├── onboarding/{learner,earner,business}/
│   ├── learner/          # Learner dashboard & sub-routes
│   ├── earner/           # Earner dashboard & sub-routes
│   ├── business/         # Business SME dashboard & sub-routes
│   ├── admin/            # Admin console
│   ├── roadmaps/         # Public roadmap explorer
│   ├── u/[username]/     # Public portfolio profile
│   ├── api/assistant/    # Assistant route handler
│   ├── opengraph-image.tsx, robots.ts, sitemap.ts
│   ├── layout.tsx, page.tsx, globals.css
├── components/
│   ├── landing/          # DotField.jsx, DotField.css, HeroLedger, ProjectsLedger, EarningsEstimator, data.ts
│   ├── shared/           # PublicNavbar, PublicFooter, DashboardSidebar, CookieConsentBanner, DemoRoleSwitcher
│   └── ui/               # badge, button, card
├── context/
│   └── AppContext.tsx    # Global user & role state
├── lib/
│   ├── seedData.ts       # Seeded users, roadmaps, SME projects, portfolios, reviews
│   ├── mockStore.ts      # localStorage-backed CRUD & state persistence
│   ├── matchingEngine.ts # Skill-to-project scoring & recommendations
│   └── utils.ts          # Shared helpers
└── types/
    └── index.ts          # TypeScript interfaces
```

---

## Data Layer & Matching Engine

- **`src/lib/seedData.ts`**: Seeds realistic Bangladeshi SMEs (e.g., Pathao Express, Bengal Organic Foods Ltd, Apex Retail Solutions), learners, earners, 5-phase roadmaps, and escrow-backed projects.
- **`src/lib/mockStore.ts`**: Provides a synchronous/async-ready adapter backed by `localStorage` (`dokkhonagorik_seeded_v1`), designed to be swapped with Supabase Auth + PostgreSQL.
- **`src/lib/matchingEngine.ts`**: Scores earners against SME project requirements using verified skill tags, assessment scores, and portfolio completeness.

---

## Security, Privacy & SEO

- **HTTP Security Headers (`next.config.ts`):**
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: SAMEORIGIN`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- **Image Optimization:** AVIF and WebP formats enabled in `next.config.ts`.
- **Privacy & Consent:** Dedicated `/privacy` and `/terms` pages paired with `CookieConsentBanner.tsx`.
- **SEO:** Dynamic `opengraph-image.tsx` (1200×630), `robots.ts` (`/robots.txt`), `sitemap.ts` (`/sitemap.xml`), and `metadataBase` in `layout.tsx`.

---

## Demo Accounts

Sign in at [`/login`](https://dokkhonagorik.vercel.app/login) or use the floating **Demo Role Switcher**:

| Role | Name | Email | Password |
| :--- | :--- | :--- | :--- |
| **Learner** | Tanvir Ahmed | `learner@dokkhonagorik.demo` | `demo1234` |
| **Earner** | Sabbir Hossain | `earner@dokkhonagorik.demo` | `demo1234` |
| **Business SME** | Pathao Express / Smart Logistics SME | `business@dokkhonagorik.demo` | `demo1234` |
| **Admin** | DokkhoNagorik Super Admin | `admin@dokkhonagorik.demo` | `demo1234` |

---

## Local Development & Deployment

### Prerequisites
- Node.js 20+
- npm 10+

### Setup
```bash
git clone https://github.com/aseerawsaf45-dev/DokkhoNagorik.git
cd DokkhoNagorik
npm install
npm run dev
```

### Environment Variables (Optional)
| Variable | Default | Purpose |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | `https://dokkhonagorik.io` | Base URL for `sitemap.xml`, `robots.txt`, and Open Graph metadata. |
| `GEMINI_API_KEY` | none | Turns on the AI assistant and the AI career adviser. Free key from Google AI Studio. Without it both show a clear "not switched on" message and everything else works. |
| `GEMINI_MODEL` | `gemini-flash-latest` | Optional Gemini model override. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | none | Contact address shown in the footer, privacy and terms. Hidden until set, so the site never shows an inbox nobody reads. |
| `NEXT_PUBLIC_SUPABASE_URL` | none | Turns on real accounts (with the key below). From Supabase: Project Settings > API. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | none | The project's public "anon" (or "publishable") key. Never put the service-role key here. |

Put these in `.env.local` in the project folder. For real accounts, first run `supabase/schema.sql` once in the Supabase SQL Editor and set Authentication > URL Configuration > Site URL to your site address. Then restart the server. `.env.local` is git-ignored.

### Build & Deploy
```bash
npm run build
vercel --prod --yes
```
