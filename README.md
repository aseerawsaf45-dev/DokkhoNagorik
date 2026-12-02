# DokkhoNagorik (দক্ষ নাগরিক)

**Learn with direction. Prove your skills. Earn with confidence.**

DokkhoNagorik is a full-stack **Skill-to-Income** SaaS ecosystem built for Bangladesh's emerging digital workforce and SMEs. It bridges the gap between passive online learning and commercial project delivery by combining structured 5-phase skill roadmaps, verified production portfolios, and milestone-escrow SME contracting.

**Live Production:** [https://dokkhonagorik.vercel.app](https://dokkhonagorik.vercel.app)

---

## Core Architecture & User Segments

DokkhoNagorik serves four distinct, role-based workspaces within a unified application:

| Segment | Workspace Route | Key Capabilities |
| :--- | :--- | :--- |
| **Learner** | `/learner` | Diagnostic skill assessments, 5-phase learning roadmaps, practice project briefs, portfolio builder, and earner readiness track. |
| **Earner** | `/earner` | Verified skill matching, SME project discovery, milestone delivery, team collaboration, earnings vault, and client reviews. |
| **Business / SME** | `/business` | Project brief publishing, vetted earner discovery, application review, and milestone escrow payment management. |
| **Admin** | `/admin` | Platform moderation queue, user directory, and system oversight. |

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, Cache Components, Partial Prefetching)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4, custom design tokens, responsive layouts
- **UI & Icons:** Lucide React, Radix-inspired accessible primitives
- **Interactive Graphics:** WebGL2 instanced `<DotField />` background with cursor lens & sparkle
- **Validation & Forms:** React Hook Form, Zod
- **State & Persistence:** React Context + `localStorage`-backed mock store (ready for Supabase integration)
- **Deployment:** Vercel

---

## Demo Accounts

You can sign in at [`/login`](https://dokkhonagorik.vercel.app/login) or switch roles anytime using the floating **Demo Role Switcher**:

| Role | Name | Email | Password |
| :--- | :--- | :--- | :--- |
| **Learner** | Tanvir Ahmed | `learner@dokkhonagorik.demo` | `demo1234` |
| **Earner** | Sabbir Hossain | `earner@dokkhonagorik.demo` | `demo1234` |
| **Business SME** | Pathao Express / Smart Logistics SME | `business@dokkhonagorik.demo` | `demo1234` |
| **Admin** | DokkhoNagorik Super Admin | `admin@dokkhonagorik.demo` | `demo1234` |

---

## Local Development

```bash
# 1. Clone the repository
git clone https://github.com/aseerawsaf45-dev/DokkhoNagorik.git
cd DokkhoNagorik

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## Project Structure

```text
src/
├── app/                  # Next.js App Router pages (public, learner, earner, business, admin, legal, SEO)
├── components/
│   ├── landing/          # Landing page sections, DotField WebGL2 canvas, ledger & estimator widgets
│   ├── shared/           # PublicNavbar, PublicFooter, DashboardSidebar, CookieConsentBanner, DemoRoleSwitcher
│   └── ui/               # Reusable UI primitives
├── context/              # Global AppContext (auth state, role switching)
├── lib/                  # Seed data, mockStore (localStorage persistence), matching engine, utilities
└── types/                # TypeScript domain models
```

---

## Security & SEO

- **Security Headers:** Configured in `next.config.ts` (`Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
- **Legal & Compliance:** Dedicated `/privacy` and `/terms` pages with a persistent cookie/storage consent banner.
- **SEO:** Dynamic `/opengraph-image`, `/robots.txt`, `/sitemap.xml`, and route-level metadata.
