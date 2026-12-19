"use client";

import { useRemoteProfile } from "@/components/shared/useRemoteProfile";
import { handleFor } from "@/lib/handle";
import { Suspense, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Check,
  FileText,
  Globe,
  Heart,
  Link2,
  MapPin,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";
import { mockStore } from "@/lib/mockStore";
import {
  SOCIAL_LABEL,
  TRACK_LABEL,
  getBadges,
  getCertificates,
  getLevel,
  getProfileCompletion,
  getSocial,
  getVerification,
  useEngagementVersion,
  type SocialKey,
} from "@/lib/engagement";
import { YouTubeEmbed, getYouTubeId } from "@/components/shared/YouTubeEmbed";
import { Slideshow } from "@/components/shared/Slideshow";
import type { PortfolioProject } from "@/types";
import { HireDialog } from "@/components/profile/HireDialog";
import { verifyPath } from "@/lib/certVerify";

const PORTFOLIO_CATEGORIES = ["All", "Design", "Frontend", "Backend", "Data & AI", "Other"] as const;
type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

/** Category from what a case study used: design tools, frontend, backend or data work. */
function categoryOf(p: PortfolioProject): Exclude<PortfolioCategory, "All"> {
  const text = [p.title, ...p.skillsUsed, ...p.toolsUsed].join(" ").toLowerCase();
  if (/python|pandas|data|sql|machine|\bml\b|\bai\b|analytics|dashboard/.test(text)) return "Data & AI";
  if (/node|api|express|postgres|database|backend|server|laravel|redis/.test(text)) return "Backend";
  if (/figma|\bux\b|\bui\b|design|wireframe|prototype|brand/.test(text)) return "Design";
  if (/react|next|html|css|tailwind|javascript|typescript|frontend|web/.test(text)) return "Frontend";
  return "Other";
}

const SOCIAL_ORDER: SocialKey[] = ["linkedin", "github", "behance", "youtube", "facebook", "website"];

const taka = (n: number) => `৳${n.toLocaleString("en-IN")}`;
const monthYear = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "Asia/Dhaka" });

const subscribeNoop = () => () => {};
function useIsClient() {
  return useSyncExternalStore(subscribeNoop, () => true, () => false);
}

function useDhakaTime(enabled: boolean) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const tick = () => setNow(new Date());
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 30_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, [enabled]);
  return now?.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Dhaka" });
}

function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value.toFixed(1)} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          aria-hidden
          className={`h-4 w-4 ${i <= Math.round(value) ? "fill-haldi text-haldi" : "fill-transparent text-ink/20"}`}
        />
      ))}
    </span>
  );
}

function ProfileView() {
  const params = useParams();
  const username = (params?.username as string | undefined)?.toLowerCase() ?? "";
  const isClient = useIsClient();
  const [tab, setTab] = useState<"completed" | "active">("completed");
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [openCase, setOpenCase] = useState<PortfolioProject | null>(null);
  const [hireOpen, setHireOpen] = useState(false);
  const [category, setCategory] = useState<PortfolioCategory>("All");
  const localTime = useDhakaTime(isClient);
  const engagementVersion = useEngagementVersion();
  const remote = useRemoteProfile(username, isClient);

  const data = useMemo(() => {
    if (!isClient || remote !== "ready") return null;
    const users = mockStore.getUsers();
    const user =
      users.find((u) => handleFor(u) === username) ??
      users.find((u) => u.name.toLowerCase().replace(/\s+/g, "-") === username);
    if (!user) return null;
    const profile = mockStore.getEarnerProfile(user.id);
    const ownPortfolio = mockStore.getPortfolioProjects(user.id);
    const portfolio = ownPortfolio;
    const reviews = mockStore.getReviews(user.id).filter((r) => r.toUserId === user.id);
    const earnings = mockStore
      .getTransactions(user.id)
      .filter((t) => t.type === "earning" && t.status === "completed");
    const earned = earnings.reduce((s, t) => s + t.amountBDT, 0);
    const earnedByProject = earnings.reduce<Record<string, number>>((m, t) => {
      m[t.projectId] = (m[t.projectId] ?? 0) + t.amountBDT;
      return m;
    }, {});
    const active = mockStore.getActiveProjects().filter((p) => p.earnerId === user.id && p.status === "in_progress");
    return { user, profile, portfolio, reviews, earned, earnedByProject, active };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isClient, username, remote, engagementVersion]);

  if (remote === "missing" || (remote === "ready" && !data)) {
    return (
      <div className="mx-auto max-w-xl py-24 text-center">
        <h1 className="font-display type-semicondensed text-[34px] font-semibold">No profile here</h1>
        <p className="mt-3 text-[16px] text-ink-soft">
          Nobody uses the link <span className="font-medium text-ink">/u/{username}</span>. Check the spelling, or
          browse the project showcase.
        </p>
        <Link href="/showcase" className="press mt-6 inline-flex h-11 items-center rounded-full bg-paddy px-5 text-[15px] font-semibold text-white hover:bg-paddy-deep">
          Open the showcase
        </Link>
      </div>
    );
  }
  if (!data) {
    return <div className="min-h-[70vh]" aria-busy="true" />;
  }

  const { user, profile, portfolio, reviews, earned, earnedByProject, active } = data;
  const verification = getVerification(user.id);
  const isVerified = verification?.status === "verified";
  const social = getSocial(user.id);
  const links = SOCIAL_ORDER.filter((k) => social[k]).map((k) => ({ key: k, href: social[k]! }));
  const completion = getProfileCompletion(user.id);
  const badges = getBadges(user.id).filter((b) => b.earned);
  const level = getLevel(user.id);
  const certificates = getCertificates(user.id);
  const handle = handleFor(user);
  const categories = PORTFOLIO_CATEGORIES.filter((c) => c === "All" || portfolio.some((p) => categoryOf(p) === c));
  const shownPortfolio = category === "All" ? portfolio : portfolio.filter((p) => categoryOf(p) === category);
  const firstName = user.name.split(" ")[0];
  const title = profile?.title ?? "Learner on DokkhoNagorik";
  const bio =
    profile?.bio ??
    `${firstName} is working through a DokkhoNagorik roadmap and building verified case studies.`;
  const avgRating = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : profile?.rating ?? 0;
  const readiness = profile?.readinessScore ?? 0;
  const skills = profile?.skills ?? [];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  };

  return (
    <>
      <div data-reveal className="glass-strong rounded-[28px] overflow-hidden">
        {/* Identity header */}
        <header className="relative z-[2] flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-6 sm:p-8 border-b border-ink/10">
          <div className="flex items-center gap-5">
            <div className="relative shrink-0">
              {user.avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.avatar}
                  alt=""
                  className="h-20 w-20 sm:h-24 sm:w-24 rounded-full object-cover ring-1 ring-line"
                />
              ) : (
                <div className="grid h-20 w-20 sm:h-24 sm:w-24 place-items-center rounded-full bg-paddy-wash font-display text-[34px] font-semibold text-paddy-deep">
                  {user.name.charAt(0)}
                </div>
              )}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display type-semicondensed text-[30px] sm:text-[36px] leading-none font-semibold">
                  {user.name}
                </h1>
                {isVerified && (
                  <BadgeCheck className="h-6 w-6 text-paddy" role="img" aria-label="Identity verified" />
                )}
              </div>
              <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-ink-soft">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-ink-muted" aria-hidden />
                  Dhaka, {user.country}
                </span>
                {localTime && <span className="text-ink-muted">{localTime} local time</span>}
              </p>
              {(
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-[13px] font-semibold text-haldi">
                    Level {level.level} · {level.name}
                  </span>
                  {isVerified && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-paddy-wash px-3 py-1 text-[13px] font-semibold text-paddy-deep">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
                      Verified
                    </span>
                  )}
                  {completion.percent === 100 && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-haldi/30 px-3 py-1 text-[13px] font-semibold text-ink">
                      <Award className="h-3.5 w-3.5" aria-hidden />
                      Complete profile
                    </span>
                  )}
                  {profile && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-field px-3 py-1 text-[13px] font-medium text-ink-soft">
                      {readiness}% readiness score
                    </span>
                  )}
                </div>
              )}
              {links.length > 0 && (
                <ul aria-label={`${firstName}'s profiles elsewhere`} className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                  {links.map((l) => (
                    <li key={l.key}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[14.5px] font-semibold text-paddy underline-offset-4 hover:underline"
                      >
                        {l.key === "website" || l.key === "behance" ? (
                          <Globe className="h-4 w-4" aria-hidden />
                        ) : null}
                        {SOCIAL_LABEL[l.key]}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSaved((s) => !s)}
              aria-pressed={saved}
              aria-label={saved ? "Remove from saved talent" : "Save to your talent list"}
              className="glass glass-button grid h-11 w-11 place-items-center rounded-full cursor-pointer"
            >
              <Heart className={`h-5 w-5 ${saved ? "fill-shapla text-shapla" : "text-ink-soft"}`} aria-hidden />
            </button>
            <button
              type="button"
              onClick={copyLink}
              className="glass glass-button inline-flex h-11 items-center gap-2 rounded-full px-4 text-[14.5px] font-semibold cursor-pointer"
            >
              {copied ? <Check className="h-4 w-4 text-paddy" aria-hidden /> : <Link2 className="h-4 w-4" aria-hidden />}
              <span role="status">{copied ? "Link copied" : "Copy link"}</span>
            </button>
            <Link
              href={`/u/${handle}/cv`}
              className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14.5px] font-semibold text-paddy ring-1 ring-inset ring-paddy hover:bg-paddy-wash"
            >
              <FileText className="h-4 w-4" aria-hidden />
              CV
            </Link>
            <button
              type="button"
              onClick={() => setHireOpen(true)}
              aria-haspopup="dialog"
              className="press inline-flex h-11 items-center rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep cursor-pointer"
            >
              Hire or contact
            </button>
          </div>
        </header>

        <div className="relative z-[2] grid grid-cols-1 lg:grid-cols-[320px_1fr]">
          {/* Left rail */}
          <aside className="order-2 lg:order-1 border-t lg:border-t-0 lg:border-r border-ink/10 p-6 sm:p-8 space-y-9">
            <dl className="grid grid-cols-3 gap-4">
              {[
                [earned ? taka(earned) : "৳0", "Total earned"],
                [String(reviews.length + active.length), "Projects"],
                [avgRating ? avgRating.toFixed(1) : "New", "Rating"],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display text-[22px] leading-none font-semibold tabular-nums">{v}</dd>
                  <dd className="text-[13px] text-ink-muted mt-1.5">{l}</dd>
                </div>
              ))}
            </dl>

            {profile && (
              <section aria-labelledby="readiness-h">
                <div className="flex items-baseline justify-between">
                  <h2 id="readiness-h" className="text-[15px] font-semibold">
                    Readiness score
                  </h2>
                  <span className="font-display text-[20px] font-semibold tabular-nums">{readiness}%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-field overflow-hidden" aria-hidden>
                  <div className="h-full rounded-full bg-paddy" style={{ width: `${readiness}%` }} />
                </div>
                <ul className="mt-4 space-y-2.5">
                  {profile.readinessFeedback.map((f) => (
                    <li key={f} className="flex gap-2.5 text-[14px] leading-snug text-ink-soft">
                      <Check className="h-4 w-4 shrink-0 mt-0.5 text-paddy" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section aria-labelledby="avail-h">
              <h2 id="avail-h" className="text-[15px] font-semibold">
                Availability
              </h2>
              <p className="mt-2 text-[14.5px] text-ink-soft">{profile?.availability ?? "Learning, not yet taking work"}</p>
              {profile && (
                <p className="mt-1 text-[14.5px] text-ink-soft">
                  {profile.workPreference === "Both"
                    ? "Works solo or in a team"
                    : profile.workPreference === "Team"
                    ? "Prefers team projects"
                    : "Prefers solo projects"}
                </p>
              )}
            </section>

            <section aria-labelledby="verif-h">
              <h2 id="verif-h" className="text-[15px] font-semibold">
                Verification
              </h2>
              {isVerified && verification ? (
                <p className="mt-2 flex items-center gap-2.5 text-[14.5px] text-ink-soft">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-paddy" aria-hidden />
                  Identity checked with a {verification.method === "nid" ? "national ID card" : "student ID card"}
                </p>
              ) : (
                <p className="mt-2 text-[14.5px] text-ink-muted">Identity not verified yet</p>
              )}
              <Link href="/about#verification" className="mt-1.5 inline-block text-[13.5px] font-medium text-paddy underline-offset-4 hover:underline">
                How verification works
              </Link>
            </section>

            <section aria-labelledby="level-h">
              <div className="flex items-baseline justify-between">
                <h2 id="level-h" className="text-[15px] font-semibold">
                  Level {level.level} <span className="font-normal text-ink-muted">· {level.name}</span>
                </h2>
                <span lang="bn" className="font-display text-[14px] text-paddy">
                  {level.bn}
                </span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-field overflow-hidden" aria-hidden>
                <div className="h-full rounded-full bg-haldi" style={{ width: `${Math.round(level.progress * 100)}%` }} />
              </div>
              <p className="mt-1.5 text-[13px] text-ink-muted tabular-nums">
                {level.points.toLocaleString("en-IN")} points
                {level.nextAt ? ` · ${(level.nextAt - level.points).toLocaleString("en-IN")} to level ${level.level + 1}` : " · top level"}
              </p>
            </section>

            {badges.length > 0 && (
              <section aria-labelledby="badges-h">
                <h2 id="badges-h" className="text-[15px] font-semibold">
                  Badges
                </h2>
                <ul className="mt-3 space-y-3">
                  {badges.map((b) => (
                    <li key={b.id} className="flex gap-2.5">
                      <Award className="h-4 w-4 shrink-0 mt-0.5 text-paddy" aria-hidden />
                      <div>
                        <p className="text-[14.5px] font-semibold leading-snug">{b.label}</p>
                        <p className="text-[13.5px] leading-snug text-ink-muted">{b.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <p className="text-[13.5px] text-ink-muted">Member since {monthYear(user.createdAt)}</p>
          </aside>

          {/* Main column */}
          <div className="order-1 lg:order-2 min-w-0">
            <section className="p-6 sm:p-8 border-b border-ink/10">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <h2 className="font-display type-semicondensed text-[26px] sm:text-[30px] leading-tight font-semibold text-balance">
                  {title}
                </h2>
                {profile?.hourlyRateBDT && (
                  <p className="shrink-0 font-display text-[24px] font-semibold tabular-nums">
                    {taka(profile.hourlyRateBDT)}
                    <span className="text-[15px] font-normal text-ink-muted">/hr</span>
                  </p>
                )}
              </div>
              <p className={`mt-4 text-[16.5px] leading-[1.7] text-ink-soft max-w-[68ch] ${expanded ? "" : "line-clamp-3"}`}>
                {bio} Typical projects start at {taka(profile?.expectedProjectBudgetBDT ?? 15000)} and run through
                DokkhoNagorik milestone escrow, so every payment is tied to approved work.
                {profile && ` Most interested in ${profile.preferredProjectTypes.join(", ").toLowerCase()}.`}
              </p>
              <button
                type="button"
                onClick={() => setExpanded((e) => !e)}
                aria-expanded={expanded}
                className="mt-2 text-[14.5px] font-semibold text-paddy underline underline-offset-4 cursor-pointer"
              >
                {expanded ? "Show less" : "Show more"}
              </button>
            </section>

            {/* Work history */}
            <section aria-labelledby="history-h" className="p-6 sm:p-8 border-b border-ink/10">
              <h2 id="history-h" className="font-display text-[24px] font-semibold">
                Work history
              </h2>
              <div role="tablist" aria-label="Work history" className="mt-4 flex gap-6 border-b border-ink/10">
                {(
                  [
                    ["completed", `Completed (${reviews.length})`],
                    ["active", `In progress (${active.length})`],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    role="tab"
                    type="button"
                    aria-selected={tab === key}
                    aria-controls={`panel-${key}`}
                    id={`tab-${key}`}
                    onClick={() => setTab(key)}
                    className={`-mb-px border-b-2 pb-3 text-[15px] font-semibold cursor-pointer ${
                      tab === key ? "border-paddy text-ink" : "border-transparent text-ink-muted hover:text-ink"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
                {tab === "completed" ? (
                  reviews.length ? (
                    <ul className="divide-y divide-ink/10">
                      {reviews.map((r) => (
                        <li key={r.id} className="py-6">
                          <h3 className="text-[17px] font-semibold text-paddy">{r.projectTitle}</h3>
                          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-ink-muted">
                            <Stars value={r.rating} />
                            <span className="font-semibold text-ink tabular-nums">{r.rating.toFixed(1)}</span>
                            <span>{monthYear(r.createdAt)}</span>
                          </div>
                          <blockquote className="mt-3 text-[16px] leading-relaxed text-ink-soft italic max-w-[70ch]">
                            &ldquo;{r.comment}&rdquo;
                          </blockquote>
                          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[14px]">
                            <span className="text-ink-muted">{r.fromUserName}</span>
                            {earnedByProject[r.projectId] && (
                              <span className="font-semibold tabular-nums">
                                {taka(earnedByProject[r.projectId])} paid through escrow
                              </span>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="py-8 text-[15px] text-ink-muted">
                      No completed projects yet. {firstName}&apos;s verified case studies are below.
                    </p>
                  )
                ) : active.length ? (
                  <ul className="divide-y divide-ink/10">
                    {active.map((p) => {
                      const approved = p.milestones.filter((m) => m.status === "approved").length;
                      return (
                        <li key={p.id} className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <h3 className="text-[17px] font-semibold">{p.projectTitle}</h3>
                            <p className="text-[14px] text-ink-muted mt-1">
                              {p.businessName}. {approved} of {p.milestones.length} milestones approved.
                            </p>
                          </div>
                          <p className="font-display text-[20px] font-semibold tabular-nums">{taka(p.totalBudgetBDT)}</p>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="py-8 text-[15px] text-ink-muted">Nothing in progress right now. {firstName} is open to invites.</p>
                )}
              </div>
            </section>

            {/* Portfolio */}
            <section aria-labelledby="portfolio-h" className="p-6 sm:p-8 border-b border-ink/10">
              <div className="flex items-baseline justify-between gap-4">
                <h2 id="portfolio-h" className="font-display text-[24px] font-semibold">
                  Case studies
                </h2>
                <span className="text-[14px] text-ink-muted">Problem, approach, result and links</span>
              </div>
              {categories.length > 2 && (
                <div role="group" aria-label="Filter case studies by category" className="mt-4 flex flex-wrap gap-2">
                  {categories.map((c) => (
                    <button
                      key={c}
                      type="button"
                      aria-pressed={category === c}
                      onClick={() => setCategory(c)}
                      className={`h-9 rounded-full px-4 text-[13.5px] font-medium cursor-pointer ${
                        category === c ? "bg-ink text-field" : "bg-field text-ink-soft hover:text-ink"
                      }`}
                    >
                      {c}
                      {c !== "All" && <span className="ml-1.5 tabular-nums opacity-70">{portfolio.filter((p) => categoryOf(p) === c).length}</span>}
                    </button>
                  ))}
                </div>
              )}
              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {shownPortfolio.map((p) => (
                  <li key={p.id} data-reveal>
                    <button
                      type="button"
                      onClick={() => setOpenCase(p)}
                      aria-haspopup="dialog"
                      className="group w-full text-left cursor-pointer"
                    >
                      <div className="aspect-[4/3] overflow-hidden rounded-xl bg-field ring-1 ring-line">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        {p.imageUrl && <img
                          src={p.imageUrl}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />}
                      </div>
                      <p className="mt-3 text-[12.5px] font-medium text-ink-muted">{categoryOf(p)}</p>
                      <p className="mt-0.5 text-[15.5px] font-semibold leading-snug text-paddy group-hover:underline underline-offset-4">
                        {p.title}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            </section>

            {/* Certificates */}
            {certificates.length > 0 && (
              <section aria-labelledby="certs-h" className="p-6 sm:p-8 border-b border-ink/10">
                <h2 id="certs-h" className="font-display text-[24px] font-semibold">
                  Certificates
                </h2>
                <ul className="mt-4 space-y-3">
                  {certificates.map((c) => (
                    <li key={c.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-field px-5 py-4">
                      <div className="flex items-start gap-3">
                        <Award className="mt-0.5 h-5 w-5 shrink-0 text-paddy" aria-hidden />
                        <div>
                          <p className="text-[15.5px] font-semibold">{TRACK_LABEL[c.track]}</p>
                          <p className="text-[13.5px] text-ink-muted">
                            {monthYear(`${c.month}-15T00:00:00Z`)} · average {c.rating}/10
                          </p>
                        </div>
                      </div>
                      <Link
                        href={verifyPath({ ...c, name: user.name })}
                        className="inline-flex items-center gap-1 text-[14px] font-semibold text-paddy underline-offset-4 hover:underline"
                      >
                        <BadgeCheck className="h-4 w-4" aria-hidden /> Validate certificate
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Skills */}
            {skills.length > 0 && (
              <section aria-labelledby="skills-h" className="p-6 sm:p-8">
                <h2 id="skills-h" className="font-display text-[24px] font-semibold">
                  Skills
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {skills.map((s) => (
                    <li
                      key={s.name}
                      className="rounded-full bg-field px-4 py-2 text-[14.5px] font-medium text-ink"
                    >
                      {s.name}
                      <span className="text-ink-muted font-normal">, {s.level.toLowerCase()}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>

      {openCase && <CaseStudyDialog project={openCase} onClose={() => setOpenCase(null)} />}
      {hireOpen && <HireDialog talent={user} onClose={() => setHireOpen(false)} />}
    </>
  );
}

function CaseStudyDialog({ project, onClose }: { project: PortfolioProject; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      opener?.focus?.();
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <div className="absolute inset-0 bg-ink/30 backdrop-blur-[3px] settle-in" onClick={onClose} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        className="glass-strong relative w-full max-w-[860px] max-h-[90vh] overflow-y-auto rounded-[28px] settle-in"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 ring-1 ring-line cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
        {project.gallery?.length ? (
          <div className="px-4 pt-16 sm:px-6">
            <Slideshow images={[project.imageUrl, ...project.gallery].filter(Boolean)} title={project.title} />
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          project.imageUrl ? <img src={project.imageUrl} alt="" className="aspect-[16/7] w-full object-cover" /> : <div aria-hidden className="h-16" />
        )}
        <div className="p-6 sm:p-10">
          <h2 id="case-title" className="font-display type-semicondensed text-[30px] sm:text-[38px] leading-[1.05] font-semibold text-balance">
            {project.title}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-soft max-w-[64ch]">{project.description}</p>
          {getYouTubeId(project.videoUrl) && (
            <section aria-label="Video walkthrough" className="mt-8">
              <h3 className="text-[15px] font-semibold">Video walkthrough</h3>
              <YouTubeEmbed url={project.videoUrl} title={`${project.title}, video walkthrough`} className="mt-3" />
            </section>
          )}
          <dl className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-ink/10 pt-8">
            {[
              ["The problem", project.problemStatement],
              ["The approach", project.approach],
              ["The outcome", project.keyOutcomes],
            ].map(([t, d]) => (
              <div key={t}>
                <dt className="text-[15px] font-semibold">{t}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-ink-soft">{d}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-6">
            <ul className="flex flex-wrap gap-2">
              {project.skillsUsed.map((s) => (
                <li key={s} className="rounded-full bg-field px-3 py-1.5 text-[13.5px] font-medium">
                  {s}
                </li>
              ))}
            </ul>
            {project.projectUrl && (
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[14.5px] font-semibold text-field"
              >
                View the live project
                <ArrowUpRight className="h-4 w-4" aria-hidden />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PublicProfilePage() {
  return (
    <div className="min-h-screen text-ink">
      <PublicNavbar />
      <main id="main" className="mx-auto w-full max-w-[1200px] px-4 sm:px-8 pt-24 lg:pt-28 pb-24">
        <Suspense fallback={<div className="min-h-[70vh]" aria-busy="true" />}>
          <ProfileView />
        </Suspense>
      </main>
      <PublicFooter />
    </div>
  );
}
