# DokkhoNagorik — handoff for any Claude session or account

Read this first. Keep it current: after every commit, merge, decision or setup step, update the
"Live state", "Decisions" and "Next" sections and add a line to the log at the bottom.

## Mission

DokkhoNagorik (দক্ষ নাগরিক, "skilled citizen") helps students, graduates and career switchers in
Bangladesh learn in-demand digital skills with a clear direction, prove them, and build a career.
Skill development is the main product; paid projects from small businesses (SME) are a bonus.
Entered in the Little Hope AI competition (final stage, about 2 weeks left as of 2026-12-10).
The founders want it to look like a national-level launch and be a **real prototype: nothing fake
that doesn't work** (demo/test users are fine if clearly labelled).

Team (all KUET, Khulna University of Engineering & Technology), as given by Rohan on 2026-12-10:
- K.I. Rohan — Founder, CEO, third year (department not given)
- Aseer Awsaf — Co-Founder, CTO, Textile Engineering, final year
- A.K.M Rakin Rayeesh (called Druto) — Co-Founder, COO, Urban and Regional Planning, third year
CEO/CTO/COO posts and responsibility lists were proposed by Claude at Rohan's request (edit in
`src/components/landing/founders.ts`). Bios, "aura" and "fire" are NOT written yet — never invent them.

## Where things are

- Repo: `D:\Claude\DokkhoNagorik`, remote github.com/aseerawsaf45-dev/DokkhoNagorik
- Work branch: `feature/skills-first-front-page` — on GitHub as PR #2. Ask the founders before each push or merge.
- Live site: https://dokkho-nagorik.kirohan96.workers.dev (Cloudflare). Older version, from main: dokkhonagorik.vercel.app (Vercel)
- Stack: Next.js 16.4 (App Router, Turbopack, `cacheComponents: true`), React 19, TypeScript, Tailwind v4
- Run: `npm install`, `npm run dev` (the Claude preview config calls it `dokkho-web` on port 3010;
  production check `dokkho-prod` = `npm run start -p 3011` after `npx next build`)
- Secrets: `.env.local` (git-ignored). Never commit it, never paste keys into chat.

## Live state (2026-12-19)

| Area | State |
|---|---|
| Front page, learner journey, profile, earner side, polish | Done (rounds of the original 5-step plan) |
| Round 1 – honesty | Done: real counts, demo-account activity, no invented stories/reviews/claims, simulated payments labelled |
| Round 2 – AI | Live since 2026-12-20 (Gemini on the organisers' Vertex project, budget to 10 January): assistant, career adviser, coach, career plan, quizzes, lesson explanations, writing checks |
| Launch polish | Done: founders page hides unfilled fields, contact email hidden until set, privacy/terms honest |
| Round 3 – real accounts | Working. Publishable key in `.env.local`. Founder signed up (handle `kirohan`), confirmed saved in `public_profiles` |
| Upwork-style project feed | Done on `/earner/find-projects` |
| One account, three roles (Upwork-style) | Done: avatar menu (`AccountMenu`) in the top bar and sidebar switches Learner / Earner / Business on one sign-in; unset roles open their setup form. Dashboards need sign-in (`RoleGate`); visitors start signed out |
| Survey + opportunities | Done: blank form for new learners, new "Opportunities" step, results page `/learner/opportunities` |
| Skills and roadmaps | 42 original roadmaps (4 role, 38 skill), each listing the software it teaches; Skills page `/explore-skills`; no roadmap.sh content |
| Custom roadmaps | A goal we don't list gets its own AI-made roadmap (`src/lib/customRoadmap.ts`, `src/lib/roadmaps/custom.ts`) |
| Client messages | `/client-messages`, signed-in earners only: AI drafts proposals and client emails from true facts (`src/lib/clientMessages.ts`, `/api/client-message`) |
| Careers | 41 careers with cited pay (`src/lib/careers.ts`); unsourced figures say so |
| Profile and CV | Editor at `/learner/profile` and `/earner/profile` feeds `/u/<handle>/cv` |
| Ranking | Sample learners plus every real account from `public_profiles` (name links to their profile) |
| Hosting | Live on Cloudflare Workers: https://dokkho-nagorik.kirohan96.workers.dev (`npm run cf:deploy`) |

Commits on the branch (newest first): see `git log --oneline`. Key ones: `1c6612e` project feed,
`3d41ac3` real accounts, `484e1a9` launch polish, `84dbd2c` AI adviser, `4d6b373` honesty pass.

## How it works (architecture)

- Every page reads a browser store: `src/lib/mockStore.ts` (users, profiles, portfolio, projects…),
  `src/lib/engagement.ts` (quizzes, exams, certificates, badges, streaks), `src/lib/showcase.ts`
  (showcase + challenges), roadmap progress in `localStorage` keys `dn-roadmap:<track>`.
- **Demo accounts** (`*@dokkhonagorik.demo`, password demo1234) live only in the browser. Seed data:
  `src/lib/seedData.ts`. The role switcher pill switches between them.
- **Real accounts** (`src/lib/cloud.ts`, `src/components/shared/CloudSync.tsx`): Supabase email +
  password auth. On sign-in the person's data is loaded into the browser store; any change is saved
  back ~1.5 s later. Tables (see `supabase/schema.sql`):
  - `user_state` — one private JSON per user (owner-only row-level security)
  - `public_profiles` — handle + public bundle (anyone reads, owner writes). Used by `/u/<handle>` and
    `/u/<handle>/cv` on other devices (`useRemoteProfile`). Never contains email or ID documents.
- Profile links: `handleFor(user)` in `src/lib/handle.ts` (real accounts: chosen handle; demo: email name).
- AI: `src/lib/gemini.ts`, `/api/assistant` (streaming chat), `/api/career-advice` (JSON advice).
  Default model `gemini-3-flash-preview`. Assistant facts in `src/lib/assistantPrompt.ts` must only
  describe features that really exist.

## Supabase (set up 2026-12-10)

- Organization **Creative Academy** (free plan) — the founders will put more projects in it (e.g. English Fear).
- Project **dokkhonagorik**, ref `rtitnfjuejymzzesdkuw`, URL `https://rtitnfjuejymzzesdkuw.supabase.co`,
  region Northeast Asia (Seoul, ap-northeast-2). The dashboard's region list wouldn't scroll to Singapore,
  so "Asia-Pacific" picked Seoul; fine for the prototype (moving means a new project).
- Created with "grant API access automatically" OFF and Data API ON, so `schema.sql` grants table access explicitly.
- `supabase/schema.sql` run 2026-12-10: Success. Checked: both tables RLS on, 4 policies each, anon can read
  public_profiles but not user_state. Demo handles reserved in the policies too.
- Auth > URL Configuration: Site URL `http://localhost:3010`, redirect `http://localhost:3010/**`.
  Add the live URL (e.g. `https://dokkhonagorik.vercel.app` and `/**`) when deploying.
- Email confirmation: Supabase default (on). Built-in email sends only a few per hour.
- Known limit: users write their own `points` in public_profiles, so a determined user could fake their
  ranking. Fine for the prototype; move points to a server-side function before real rankings matter.
- The database password was generated by Supabase and not stored; reset it in Project Settings > Database if ever needed.

## Environment variables (`.env.local`)

| Name | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Real accounts. Anon/publishable key only — never the service_role key |
| `GEMINI_API_KEY` (+ optional `GEMINI_MODEL`) | AI assistant and career adviser |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact address in footer/privacy/terms (hidden until set) |
| `NEXT_PUBLIC_SITE_URL` | Base URL for sitemap/robots/OG |

Restart the dev server after changing it.

## Decisions (keep to these)

- Honesty first: no invented numbers, users, testimonials, partners, review times or "first in
  Bangladesh" claims. Anything simulated (payments, escrow, ID review, demo peers) is labelled.
- Never write founder bios, Aura/Fire lines or the founding story — the founders supply them in
  `src/components/landing/founders.ts`; `[FILL IN…]` fields stay hidden on the page.
- Career vs skill (founder, 2026-12-23): a career is every skill the work needs (craft, extras, clients, growing a business); a skill is one roadmap, useful alone. Wording: a career "prepares you to earn", never "you will surely earn".
- roadmap.sh terms forbid reusing or adapting its content: write our own. Upwork/Fiverr figures only from a published page we actually read, with the source linked.
- Career ranking is a transparent scoring formula (`src/lib/careers.ts`); the AI explains it.
- Dark mode: `html.dark` overrides tokens; `bg-ink` bands are re-scoped so they stay dark;
  `.theme-light` forces light. Glass blur is opt-in via `.glass-blur`.
- No `Date.now()` during client render (hydration); use `useSyncExternalStore` patterns already in the code.
- Commit messages end with the co-author line the session gives. Push only with the founders' OK.
- A learner's stated goal is never swapped for a listed neighbour (Rohan, 2026-12-23: wildlife photography had become product photography). Listed career, one skill, or a roadmap made for them. Custom roadmaps are labelled AI-made and never carry AI-invented links.
- Client messages is for signed-in earners only (Rohan, 2026-12-23). A real account is an earner once its earner profile (`/onboarding/earner`) is filled in; the rest of the earner area stays sample-only.

## Waiting on the founders

- **PENDING (Rohan, 2026-12-23: got stuck on the setup, will return to it). Before the AI Battle: switch on Google sign-in** (quick fallback: Supabase > Email provider > turn off Confirm email; Rohan chose it 2026-12-23; the button is built and shows by itself once Google is on in Supabase). Steps:
  1. Supabase > Authentication > URL Configuration: Site URL `https://dokkho-nagorik.kirohan96.workers.dev`; Redirect URLs add `https://dokkho-nagorik.kirohan96.workers.dev/**`, `http://localhost:3010/**`, `http://localhost:3011/**`.
  2. Google Cloud > Google Auth Platform: External, publish the app (in Testing only listed testers can sign in), create a Web client with redirect URI `https://rtitnfjuejymzzesdkuw.supabase.co/auth/v1/callback`.
  3. Supabase > Authentication > Sign In / Providers > Google: paste the client ID and secret, enable. Never put the secret in the repo or chat.
  Email sign-up still needs confirmation and the built-in sender only sends a few per hour.
- Founder details: full names, role text, background, Aura word, Fire line, optional photos; founding
  story (3–4 sentences); team name; real contact email; whether dokkhonagorik.io is theirs.
- Decision: push the branch / merge to main; hosting (Vercel now; Cloudflare considered 2026-12-10).

## Next

1. Test sign-out/in and the public profile from another browser with the founder's real account.
2. Add the workers.dev URL to Supabase Auth Site URL / Redirect URLs (founder, in the Supabase dashboard) if not done.
3. Quizzes and exams exist only for Frontend, UI/UX, Backend and Data and AI; the other 23 skills need question banks.
4. PR #2 waits on Aseer's review; merging to main is the founders' call.
5. Optional ideas from Upwork: profile title + hourly rate + availability on public profile,
   proposal tracking states, client "payment verified" history.

## Speed

- `npm run dev` builds each page the first time it's opened: 20–40 s per page on this PC, then ~0.2 s.
  That's the "slow website". The live site (Vercel) and `npm run fast` (build + start on port 3010,
  Claude preview config `dokkho-fast`) are production builds and load instantly.

## Testing notes

- Use a background browser tab for checks; the founders watch the main preview tab.
- Background tabs throttle animations: screenshots can catch logos/heroes mid-animation.
- `npx tsc --noEmit`, `npx eslint <files>`, `npx next build` must pass before committing.
- Supabase SQL editor: typing/pasting large text can fail in automation; setting the Monaco model
  value (`monaco.editor.getModels()[0].setValue(...)`) works (learned on English Hater).

## Log

- 2026-12-10 Rounds 1–3 built; Upwork-style feed; this handoff file created.
- 2026-12-10 Supabase org "Creative Academy" + project dokkhonagorik created, schema run, auth URLs set, URL in .env.local. Hosting: recommended staying on Vercel for the competition (Cloudflare needs the OpenNext adapter for Next.js server features).
- 2026-12-10 Founder asked: speed, better survey, roadmap.sh ideas, Upwork-style account switching. Built: AccountMenu + RoleGate + business profiles (one account, three roles), visitors start signed out, honest earner/business setup (no invented ratings or sample text), survey opportunities step + `/learner/opportunities`, role/skill roadmap shelves + related roadmaps, `npm run fast`.
- 2026-12-10 11 skill roadmaps added (`src/lib/roadmaps/skills/`, 106 topics, every link checked live; British Council, facebook.com/business, Upwork/Fiverr/Adobe pages failed checks and were left out). Survey: one-tap software skills (Office, Canva, CapCut, After Effects, AutoCAD, Revit…). Tested on the production build: visitor signed out, dashboards redirect to sign-in and back, roadmaps/topic panel/opportunities work; production pages load in under 0.04 s.
- 2026-12-10 Founders and About pages show the real team (KUET, titles, posts, responsibilities). Scroll-reveal now marks elements with `data-in` instead of the `is-in` class (fixes the hydration warning on every page). Added `dokkho-fast` preview config (production build on 3010).
- 2026-12-10 Quality pass:
  - Checked all 445 external links: 424 live. The rest were made-up demo links, now removed, and old saved copies are scrubbed once per browser (`scrubDeadLinks` in mockStore).
  - Added 64 roadmap.sh roadmaps as outbound links only (`src/lib/roadmaps/external.ts`; each checked to return 200, with rel=noopener noreferrer and no referrer); their content is copyrighted, so nothing is copied.
  - Dashboards no longer mix demo data into other accounts (removed `|| id === "user-business-1"` style fallbacks).
  - `/admin` is gated: real accounts need the admin role.
  - CV is ATS-clean: no streaks, levels, points or votes; no dead links; skills de-duplicated; real education wording.
  - Anek Bangla is self-hosted in 3 parts (`src/app/fonts`, OFL): homepage download went from 1,169 KB to 690 KB.
  - Nav button reads "Dashboard".
  - Every page (60 routes, 4 roles) loads with no console errors in the production build.
  - Lint still flags 20 `set-state-in-effect` patterns (extra render, not a bug).
- 2026-12-10 Pushed `feature/skills-first-front-page` to GitHub (Rohan approved). Not merged to main; Vercel builds a preview for the branch. Before it goes live: add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel, and add the Vercel address to Supabase Auth Site URL / Redirect URLs.
- 2026-12-10 Cloudflare Workers test on local branch `try/cloudflare-workers` (not pushed). Uses @opennextjs/cloudflare 1.20.20 + wrangler 4 (`open-next.config.ts`, `wrangler.jsonc`, scripts `cf:build`, `cf:preview`, `cf:deploy`). Cache Components and partial prefetching are switched off only for the Cloudflare build (adapter can't run them yet; the app doesn't use `use cache`). Locally on workerd: every page 200, no console errors, 404s correct, API answers. Worker is ~2.7 MB gzip (free plan limit 3 MB). To deploy: Rohan runs `npx wrangler login` himself, then `npm run cf:deploy`; then add the workers.dev address to Supabase Auth URLs and set GEMINI_API_KEY with `npx wrangler secret put GEMINI_API_KEY` when there is one. The adapter warns it is not fully supported on Windows (WSL recommended); it worked here.
- 2026-12-10 Live on Cloudflare (Rohan's account): https://dokkho-nagorik.kirohan96.workers.dev (Worker `dokkho-nagorik`; wrangler.jsonc now uses that name). The leftover `www` Worker was deleted 2026-12-10 at Rohan's request. Account subdomain change to `dokkhonagorik` did not take; domain work paused at Rohan's request.
- 2026-12-10 Phone pass (375 px, all 60 routes): dashboards no longer grow wider than the screen (`min-w-0` on the layout's main column; Ranking, Timeline, Earnings and Payments were 403–652 px wide). Roadmap topic panel renders in a portal with a solid background (it sat under the top bar and was see-through). Touch screens get a "Tap a topic" hint instead of right-click/shift-click. Homepage "Top skills": all 8 link to real roadmaps (Video editing, Digital marketing, Graphic design, AI tools at work were "Roadmap coming"). Work is on branch `try/cloudflare-workers`, which includes everything from `feature/skills-first-front-page`.
- 2026-12-10 Pull request #2 (feature/skills-first-front-page -> main, 20 commits) opened by Rohan; review requested from Aseer. https://github.com/aseerawsaf45-dev/DokkhoNagorik/pull/2
- 2026-12-10 'Demo' labels replaced by one clear note (footer, About, FAQ: prototype, some profiles and projects are samples, payments simulated). Live Cloudflare site updated (version 426ff060). Pushed to PR #2.
- 2026-12-10 "Corrections" round (Rohan's handwritten note):
  - 27 roadmaps in 10 categories (`ROADMAP_GROUPS` in `src/lib/roadmaps/types.ts`). 12 new skills, all no-degree: motion graphics, AI video, mobile photography, photo editing, voice-over, social media management, SEO, e-commerce, virtual assistant, translation and subtitles, WordPress, AutoCAD drafting. Original content; every link checked (Adobe/Autodesk pages block bots, so a few were confirmed by search instead).
  - Software is no longer a "skill": each roadmap lists the software it teaches, start, grow and pro (`software` field, shown by `SoftwareLadder`). The survey asks for a main skill from all roadmaps and saves `Field: <slug>`; `src/lib/field.ts` resolves it everywhere. Quizzes still exist only for Frontend, UI/UX, Backend and Data and AI.
  - roadmap.sh removed entirely (its content is copyrighted, so nothing copied). Desktop diagram now branches core topics left, extras right.
  - Careers: 33 (was 4), with pay from Twine, Arc.dev, EFA and levels.fyi, each cited with "checked December 2026". Upwork, Fiverr, PayScale, Glassdoor and bdjobs block automated reading. Careers with no reliable figure say so. Unsourced taka ranges removed (Skills page, Domains page, plan).
  - Profile and CV editor (`/learner/profile`, `/earner/profile`): headline, summary, phone (hidden from public CV unless ticked), city, education, experience, languages; feeds `/u/<handle>/cv`.
  - Skills page lists all 27 skills by category, searchable by software or career. "Domains" became "Skills to add".
  - Real accounts' "My roadmap" now shows their chosen skill's roadmap.
  - Committed 36908e9, pushed to PR #2, live on Cloudflare (version 9f4cc4f0).
- 2026-12-19 Ranking shows real accounts from `public_profiles` next to the sample learners (`realRanking()` in cloud.ts reads points, field, city and learning days; names shortened, linked to `/u/<handle>`). Live state and Next refreshed.
- 2026-12-19 "Listen" button on every roadmap topic (`ListenButton`, route `/api/listen`): ElevenLabs reads the topic (only our own topic text, rate-limited, cached at Cloudflare's edge and in the browser). Without `ELEVENLABS_API_KEY` it uses the device's built-in voice. Set the key with `npx wrangler secret put ELEVENLABS_API_KEY` and in `.env.local`; optional `ELEVENLABS_VOICE_ID`, `ELEVENLABS_MODEL` (default eleven_flash_v2_5).
- 2026-12-19 Gemini switched to Vertex AI mode (`vertexai: true` in `src/lib/gemini.ts`, default model gemini-2.5-flash) for the organisers' Google Cloud project ai-battle-team115 (budget ~$10/month to 10 January, data not used for training). Blocked: the team account lacks `iam.serviceAccountApiKeyBindings.create`, so no key can be made until the organisers grant it. Untested until then.
- 2026-12-19 Phone pass 2 (25 pages at 375 px): no horizontal overflow anywhere. Fixed: dashboard task checkboxes get a 44 px touch area; the sample-account pill is a compact dot + arrow on phones (full label for screen readers); 11 px labels on the Skills page raised to 12 px. Added scripts/set-elevenlabs-key.ps1 (clipboard to .env.local and Cloudflare secret, never printed); ElevenLabs works locally.
- 2026-12-19 Fixed blank homepage on some phones: scroll-reveal content was hidden until the IntersectionObserver fired. Now content is visible by default; MotionEngine adds html.motion only after the observer's first report, marking on-screen elements first.
- 2026-12-20 Gemini live: organisers granted the permission; created Vertex key 'DokkhoNagorik website' bound to team115-gemini (Agent Platform API only), saved to .env.local + Cloudflare secret. Project's region (asia-southeast1) has no gemini-2.5-flash, so default model is now gemini-3-flash-preview (tested OK). set-*-key.ps1 now prompt hidden and write .env.local without BOM.
- 2026-12-20 AI survey: step 2 of /onboarding/learner has 'Not sure? Tell the AI about yourself' (AiFieldFinder + /api/field-match). Learner writes in Bangla/English; Gemini picks up to 3 roadmaps from our catalogue only (schema enum + server check), replies in the learner's language, and may read level/goal/hours which fill in only on 'Use these'. Learner always chooses. Raised maxOutputTokens (Gemini 3 thinking counts toward it; Bangla was cut off at 1024). Next AI ideas from founder: AI roadmap, career plan, assessment, lesson, quiz.
- 2026-12-20 AI practice quiz (AiQuiz + /api/ai-quiz) on /learner/assessments for every roadmap: pick a stage + English/Bangla; Gemini writes 7 MCQs grounded only in that stage's topics, a second blind call answers them and any disagreement is dropped; 5 shown with explanations. Practice only: logs an active day, no points/certificates (graded exams stay for the 4 tracks). Tested video-editing stage 1 in English and Bangla (7/7 passed check).
- 2026-12-21 AI career plan (AiCareerPlan + /api/career-plan) on /learner/plan: next 4 weeks day by day. Weeks/topics come from buildTimeline (same as Timeline page) starting at the learner's current week (from 'Started:' date); Gemini writes Sat–Thu sessions fitted to hours/device/level/goal, a weekly 'show by Friday' proof, a tip and one step toward their goal. Saved in localStorage per user (dn-ai-plan-<id>); stale if roadmap or hours change. Test: phone-only video-editing learner at 8 h/week got exactly 480 min/week.
- 2026-12-21 AI lesson explainer (ExplainTopic + GET /api/explain) in every catalogue topic drawer: 'In English' / 'বাংলায় বুঝিয়ে দাও' gives a simple explanation, a Bangladesh everyday example, key terms, a common mistake and a 10-minute exercise, from the topic's own text only. Cached at the Cloudflare edge per topic+language+text hash (written about once). Not shown on sample accounts' demo roadmap (its topics aren't catalogue topics).
- 2026-12-21 Explanation audio: 'Listen' in the AI explanation reads it all, or 'Listen to selection' reads only highlighted text (POST /api/listen). Server only speaks text found in that topic's stored explanation or topic text (headings skipped, 403 otherwise). Bangla uses ElevenLabs eleven_v3: flash_v2_5 and multilingual_v2 mispronounce Bangla (checked by transcribing back with scribe_v1; v3 matched word for word). Explanations now no-store for browsers (edge keeps a week) so the copy shown = copy checked; client URL has &v=2 to drop old browser copies. Shared helpers in src/lib/explainCache.ts.
- 2026-12-21 Topic drawer audio moved into 'Explain it simply': 'Listen to full lesson' (topic text; plus the explanation once loaded, in its language) and 'Listen to explanation' / 'Listen to selection'. Header Listen removed for catalogue topics (kept only for sample accounts' demo roadmap). Spoken text cap 3000 chars.
- 2026-12-23 AI career coach (/learner/coach; menu, Overview button): the learner chats in Bangla or English about who they are, situation, knowledge, abilities, strengths, weak points, time, device, limits, goal and scope (POST /api/coach). Every noted fact must quote the learner's own words or the server drops it. "Make my plan" (POST /api/coach/plan) picks a career from our 33, lays out its real roadmap with buildTimeline, and Gemini writes checkpoints, stage notes, first-week steps, strengths/limits and examples (study day, first project, message). Pay comes from careers.ts only. The server, not the AI, decides plan language (languageOf). "Use this plan" writes Career/Field/Scope/Level/Device/hours to the profile. Chat and plan (and the 4-week AI plan) are saved in localStorage and in private user_state.data.ai, removed on sign-out. Gemini uses thinkingLevel LOW: default thinking took 18-27 s and could cut the JSON off. Correction: only set-gemini-key.ps1 asks for the key at a prompt; set-elevenlabs-key.ps1 still reads the clipboard.
- 2026-12-23 Coach plans tightened after live check: no assumed skills or strengths (strengths may be empty), and the example message must say the learner is learning/new. Known small miss: the coach sometimes skips a fact (e.g. "class 12") when it shares a sentence with a phone number, and may ask again.
- 2026-12-23 Career and Skill paths: /careers (17 career paths, src/lib/paths.ts) and /careers/[id]: craft, offer more, find work and grow, each part an existing skill roadmap, so progress is shared between careers. Demand from Upwork In-Demand Skills 2026 (read on the Yahoo Finance copy of the release); 'getting harder' notes from LightCastle Aug 2026 or marked as our advice. /roadmaps is now 'Skills' (34, flat). Seven new roadmaps: scripting-filming, presentation-design, sales-outreach, project-management, software-testing, ai-automation, running-agency; five new careers without pay figures (none found: Upwork cost pages return 403). PathStrip shows the path on learner Roadmap and Careers. Coach: an example message that doesn't say the learner is learning/new is retried, then left out. Next ideas agreed in chat: spoken English practice with AI, trending skills/opportunities feed from real sources; gaps: mobile apps, cyber security, 3D, illustration, medical VA.
- 2026-12-23 Site audit. Live site was failing about 1 page load in 3 with 4 visitors at once (Cloudflare 1102, CPU limit): pages were rebuilt on every visit. Fixed in open-next.config.ts with the static-assets page store plus cache interception; that store is read-only, so never use `revalidate`. All 452 topics checked: every stage now has a project (31 added), 5 weak or dead lesson links replaced. Sites that block scripts (Canva, Cambridge in Colour, bKash, Fiverr, TypingClub, Cloudflare, Contact Form 7) return 403 to link checks; only the Canva ones were confirmed in a browser. Homepage, footer and 404 now point to Careers and Skills. Known: about 30 lint errors in old business/earner/admin pages (setState in effect, `any`), no visible effect.
- 2026-12-23 Real-product pass (Rohan: "like a real working MVP, nothing like a competition prototype"). Everything that only works with sample data is now shown to sample accounts only: /showcase, /challenges, /for-businesses, featured, become-earner (`SampleOnly` layouts), and the earner and business areas for real accounts (`RoleGate` notOpen). Rule in `src/lib/sample.ts`. To open a section for everyone once it really works, delete its `SampleOnly` layout, take it out of SAMPLE_ONLY in DashboardSidebar, and for earner/business remove `notOpen` in RoleGate plus the learner-only lines in `account.ts` and `register`. Sample accounts live at /demo (linked from sign-in and the footer). Removed: invented talents and trending on the homepage, invented peers in real rankings, fake skill check (/learner/assessment redirects), ID upload nobody reviewed, hire button on real profiles, prototype wording. About, How it works, Terms, Privacy and assistant facts rewritten. Live load after the 1102 fix: 280 of 280 page loads OK, up to 10 at once. Not tested: earner/business gate with a genuine sign-in.
- 2026-12-23 Writing practice (/learner/writing). Rohan's decision: formal written English comes before spoken English, because clients are won by email, proposals and messages; spoken practice comes later. 15 tasks in 4 stages plus "check my own message" (`src/lib/writing.ts`), AI check in `/api/writing`: corrections must quote the learner's real words, the verdict is computed in code, and a second AI pass turns anything the learner didn't say into a [blank] in the rewrite (it had invented deposits and exclusions). If that pass fails or adds numbers, no rewrite is shown. Work is saved privately with the account (AiSlice.writing). English for work roadmap reordered: writing before listening and speaking, with new topics ew-proposals, ew-clients, ew-letters; topics link to their tasks.
- 2026-12-23 Writing check split in two requests sent together (`/api/writing`, `rewrite: true` for the better version), so corrections show without waiting for the rewrite. On the production build: corrections 3.6 s, better version about 1 s later (corrections took 3 to 20 s when 10 requests ran at once). Rewrite fix: when the learner's price or date differed from the task, the AI swapped it ("Sunday" became "Wednesday") or blanked it. `lostFacts` now rejects a rewrite that drops the learner's numbers, weekdays or months (not March or May, which are also ordinary words), retries once, then shows corrections only. Invented numbers become blanks. Five samples (English, Bangla feedback, mixed, own message, trick message) pass; the retry path itself did not come up in testing. Pushed to PR #2 (dfa1f34) and live on Cloudflare (version 97f5d9ad; roll back to e8c1b4f3 with `npx wrangler rollback e8c1b4f3-8a8a-4291-a5a8-9cba7dcdcebf`). Live test: 30 of 30 page loads OK. Open: 2 of 5 corrections took 30 and 36 s, probably long AI thinking as seen earlier with rewrites; one rewrite had needless blanks. The live Worker has no ELEVENLABS_API_KEY secret, so Listen there falls back to the device voice.
- 2026-12-23 Writing check tuned: minimal thinking for corrections (2 to 5 s in 25 test runs; before, some took 30 s or more). Corrections that would change the learner's own price or date are dropped in code. The second pass over the rewrite now only lists what was added, and the code blanks those exact words. Known: when a learner's price contradicts the task, the better version is sometimes left out. Not deployed yet.
- 2026-12-23 Talk to clients (/learner/speaking, `src/lib/speaking.ts`, `/api/speaking`). Rohan's decision: marketplace communication English, not IELTS or exam speaking, and no accent score. 9 client situations in 3 groups; the learner records up to 90 s and sees what was heard, which points were met, fixes in Bangla or English, hard-to-hear words and pace if too fast. English first: no reliable figures found for demand in other languages, so none is claimed. The microphone was blocked site-wide in next.config.ts; now allowed for our own pages only. Recordings go to Gemini and aren't stored by us (privacy page updated); words and feedback are saved privately (AiSlice.speaking). Important: Gemini invented whole sentences for silent and noisy clips. So the transcription prompt gives no hints, the server transcribes twice and needs 60% agreement, broken JSON counts as no speech, and the page stops quiet recordings before sending. Keep these. `src/lib/facts.ts` now shares the "don't change the learner's price or date" check. Tested with a computer voice (webm and mp4), silence, noise and a trick message; not yet with a real Bangladeshi voice, a real microphone or an iPhone. Not pushed or deployed.
- 2026-12-23 Guided journey from Rohan's note (talk, opportunities, choose, roadmap, plan, learn, quiz, task, skilled): `src/lib/journey.ts` works out each step from real data and `JourneyCard` shows it on the Overview with one next step. The fake "practice project in progress" and the fixed practice list are gone. /learner/practice is now Real tasks: each roadmap stage's own project, pasted text or up to 3 pictures, reviewed by `/api/task-review`. A part counts only with a real quote or a picture, the pass is decided in code, and words are counted in code because the AI miscounted. Stage quiz passes at 4 of 5; quiz plus task makes a stage "proven" (saved privately, AiSlice.journey). Not a certificate: results sit with the learner's own data, so store quizzes and reviews on the server before certifying anyone. Live AI search for resources is held back: links must be checked before they are shown.
- 2026-12-23 AI first (Rohan: the competition is an AI Battle; any visitor can chat, sign-in is for the output). /talk is the coach for everyone, the homepage opens with a chat box (`HeroTalk`), and the menu says Talk to AI. "Make my plan" asks visitors to sign in; the chat (`src/lib/guestTalk.ts`, this browser only, deleted after a day unused) moves into the account and the plan is made on /talk, so the talk replaces the survey. An existing saved chat is never replaced without asking. The sign-in rule is in the page, not in `/api/coach/plan`. Limits per address in 10 minutes: 200 chat messages, 30 plans. Tested with a sample account; not yet with a brand-new real sign-up.
- 2026-12-23 Google sign-in built (`GoogleSignIn`, `signInWithGoogle`, `googleReady` in cloud.ts): on sign-in and sign-up, shown only when Supabase's public settings say Google is on. Returns to /login?google=1, where CloudSync loads or creates the account and goes to a waiting plan. Not tested against Google yet: it needs the founder's setup above.
- 2026-12-23 Deployed cb6b402 (Cloudflare version 6443e827; the one before was 97f5d9ad). Checked as a visitor: pages, open chat and task review work.
- 2026-12-23 Custom plans + software skills (Rohan's feedback). `/api/coach/plan` first decides `fit`: career, skill or custom. Custom makes a second AI call that writes 3 to 4 stages; code attaches our checked lessons to matching topics and adds a labelled YouTube search link. Stored per learner in `dn-custom-<id>` (newest 3, saved to the account) under a `my-` slug; `getPublicRoadmap` finds it in the browser only, so API calls send it as `custom` and the server cleans it (`cleanCustom`). A plan without a listed career has `careerId: ""` and `goal`. 8 new skills in `skills/software.ts` (After Effects, Premiere Pro, CapCut, DaVinci Resolve, UGC and AI marketing videos, vibe coding, Photoshop, Illustrator; 88 links checked) and 3 careers (colourist, UGC and AI ad creator, AI app builder; no pay figure yet). The coach still remembers the chat; the restart button now says "Start a new chat".
- 2026-12-23 Client messages (Rohan's idea). The earner pastes a job post or client message and a line in their own words; the AI lists what the client wants, questions to ask, warning signs (must quote the client), and a draft. A second pass finds claims the earner never made; `src/lib/messageGuard.ts` (shared with the writing check) turns them into [blanks]. Clear scams get warnings and no draft. Shorter / Friendlier / More formal, and a Bangla explanation on request. Also "Draft with AI" on the sample earner's proposal form. The earner-only rule is checked on the page, not in the API, because sample accounts have no server session.
- 2026-12-23 Fixed: a sample account's built-in roadmap no longer hides a career, skill or custom roadmap chosen later (`choseField`).
- 2026-12-23 Pushed and deployed 2dd3052 (Cloudflare version 7cb47a9a; roll back to 6443e827). Checked live: 16 pages, chat, a custom wildlife plan (32 s) and client messages. Not tested: a real account as an earner. Next: client message drafts still leave some awkward [blanks] in the middle of sentences.
- 2026-12-23 Client message drafts improved: the second pass now rewrites a sentence without the unsupported claim, or drops it, instead of blanking words. Only the blanks in `BLANKS` may remain. A client asking for more experience than the earner has no longer blocks the draft. Stalled AI calls are retried after 12 s. On the same 12 cases run twice: odd blanks 20 before, 0 after; drafts written 22 of 24 before, 24 of 24 after.
- 2026-12-24 Pushed and deployed 697e0d4 (Cloudflare version 6dc9c887; roll back to 7cb47a9a). Client message drafts checked live. For a short time after a deploy, some requests can still get the old version, so repeat a check that looks old.
- 2026-12-24 Seen live just after that release: for a few minutes Gemini stalled or answered 429 (busy) on some client message requests, while the same requests worked before and after. Likely the shared Vertex capacity or quota; check the quota in the Google Cloud project before the AI Battle.
- 2026-12-24 ElevenLabs voice widened. (1) AI-made custom roadmaps: the server signs the lesson text and explanations it writes (`lib/voiceProof.ts`) and `/api/listen` reads only signed text, so credits stay protected. Custom roadmaps made before this have no signature: their lesson uses the device voice, their explanations use ElevenLabs. (2) Talk to clients: 18 recorded lines in `public/audio/talk`, varied accents, no credits per play; run `scripts/talk-voices.mjs` after editing those lines. (3) Bangla explanations are fetched in pieces: first sound about 3 to 4 s, was about 8 s. To do: the ElevenLabs key is not in the Cloudflare secrets list (probably comes from `.env.local` at build), so deploying from another computer may lose the voice.
- 2026-12-24 Pushed and deployed 53ef729 (Cloudflare version 3e3d76fb; roll back to 6dc9c887). Live checks passed: 7 pages, 18 recordings, custom roadmap voice in English and Bangla, 7 misuse attempts refused.
- 2026-12-24 AI backups: `geminiClient()` now tries GEMINI_MODEL, then gemini-3.5-flash, then gemini-3.5-flash-lite (`lib/aiFallback.ts`; override with GEMINI_BACKUP_MODELS). Busy, broken or withdrawn model: switch at once. Slow model: a backup is asked as well and the first answer wins. Tested with 15 faked failures, every main feature on the backups alone, and 40 requests at once (all answered). Bangla explanations must be in Bangla script or they are not saved. Per-address limits were raised two to three times, because everyone at an event shares one address.
