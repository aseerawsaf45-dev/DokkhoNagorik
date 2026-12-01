# DESIGN.md — DokkhoNagorik Design System

## Point of view
A Bangladeshi skill-to-income platform, so the visual language comes from Bangladesh rather than generic SaaS:
paddy-field green, a celadon field, shapla (water lily) thread and haldi (turmeric) marks. The one signature
device is the **kantha running stitch**: a dashed thread that traces money and progress (hero escrow ledger,
how-it-works steps, roadmap connectors, footer rule). Use it for connection and progress only, never as decoration.

## Colour tokens (Tailwind: `bg-ink`, `text-paddy`, …; defined in `src/app/globals.css`)
| Token | Hex | Role |
|---|---|---|
| ink | `#12261E` | Text, dark sections, section nodes |
| field | `#EEF2EC` | Page background |
| white | `#FFFFFF` | Raised surfaces, tables |
| paddy / paddy-deep | `#1C6B48` / `#134D33` | Primary actions, "done", verified |
| shapla | `#C9365B` | Kantha stitch, focus ring, quote marks |
| haldi | `#F2C14E` | "In progress / awaiting", money highlights on ink |
| line | `rgb(18 38 30 / .14)` | Hairlines |

## Type
- **Display:** Anek Bangla (variable, Latin + Bengali). Use the width axis as voice: `.type-condensed` (wdth 75) for
  hero/large numbers, `.type-semicondensed` (wdth 87) for section headings.
- **Body:** Instrument Sans, 16–19px, line-height ~1.6, max ~65ch.
- Sentence case everywhere. No all-caps eyebrows, no mono micro-labels on marketing pages.
- Bangla appears as real content (`lang="bn"`), not ornament.

## Layout & components
- 1320px shell, 20/32/48px gutters, left-aligned. Lists and tables over card grids (projects ledger, comparison table).
- Pill buttons, 44–52px tall. Primary = paddy, secondary = ink ring.
- Status language (roadmaps, ledgers): not started = white + hairline, in progress = haldi wash, done = paddy fill,
  optional = dashed border, skipped = struck through.

## Motion
One orchestrated moment per page (hero ledger thread sews in). Otherwise motion only responds to the user
(drawer slide, approve-milestone). `prefers-reduced-motion` disables animation globally.

## Key components
- `components/landing/*` — landing sections (HeroLedger, ProjectsLedger, EarningsEstimator).
- `components/roadmap/*` — `RoadmapMap` (spine + branching topics), `TopicDrawer`, `useRoadmapProgress`.
- `lib/roadmaps.ts` — public roadmap content.

## Liquid glass (Apple-style)
Glass is a material for navigation, controls and floating panels; content sits on it, never inside layers of it.
- `.glass` (50% tint), `.glass-strong` (72%, default for panels), `.glass-dark` (over ink). All use
  `backdrop-filter: blur(22px) saturate(170%)`, a gradient specular rim and a soft neutral shadow. No coloured glows.
- Children that must sit above the rim get `relative z-[2]`.
- `AmbientBackdrop` puts two still, soft light fields (paddy, haldi) behind every page so the glass has colour to
  refract. Nothing in it moves. Page roots must not set an opaque background; dashboards keep `bg-field`.
- Fallbacks: opaque surfaces when `backdrop-filter` is unsupported or `prefers-reduced-transparency` is set.
- These classes live in `@layer components`, so Tailwind utilities (`sticky`, `absolute`, `bg-*`) still win.

## Motion (`components/motion/MotionEngine.tsx`)
Motion explains, it doesn't decorate. Attribute-driven, one listener set for the whole site:
- `data-reveal` with `style={{"--i": n}}`: a 16px fade and rise when scrolled into view, 60ms stagger.
- `.mask-line > span`: headline lines rise on page load (short headlines only).
- `data-count`: a number tweens when revealed. `data-spine`: the roadmap progress line fills on scroll.
- Hover is a surface step; press is `.press` (scale 0.97). Pages fade in on navigation.
- Not used, on purpose: parallax, tilt, pointer sheen, grain, drifting blobs, looping pulses, coloured glow shadows.
Everything is disabled by `prefers-reduced-motion`.

## Copy
Plain, specific, sentence case. No "!", no trailing periods on short strings, no hype words. The product isn't live,
so no usage statistics, testimonials or partner logos: use product facts (40-minute skill check, same-day payout after
approval, free withdrawal) and label examples as examples. Demo data uses fictional Bangladeshi businesses.
