"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { MarketplaceProject, PortfolioProject } from "@/types";
import { calculateMatchScore } from "@/lib/matchingEngine";
import { BadgeCheck, CheckCircle2, Heart, MapPin, Search } from "lucide-react";
import confetti from "canvas-confetti";
import { askForMessage, earnerFacts } from "@/lib/clientMessages";

const taka = (n: number) => `৳${n.toLocaleString("en-IN")}`;

type Feed = "best" | "recent" | "saved";

function postedAgo(date: string, now: number) {
  const days = Math.max(0, Math.floor((now - new Date(date).getTime()) / 86_400_000));
  if (days === 0) return "Posted today";
  if (days === 1) return "Posted yesterday";
  if (days < 7) return `Posted ${days} days ago`;
  if (days < 30) return `Posted ${Math.floor(days / 7)} week${days < 14 ? "" : "s"} ago`;
  return `Posted ${Math.floor(days / 30)} month${days < 60 ? "" : "s"} ago`;
}

/** Proposal counts shown as bands, like most job boards, so early applicants aren't put off. */
function proposalBand(n: number) {
  if (n < 5) return "Fewer than 5";
  if (n < 10) return "5 to 10";
  if (n < 15) return "10 to 15";
  if (n < 20) return "15 to 20";
  if (n < 50) return "20 to 50";
  return "50+";
}

const inputClass =
  "w-full rounded-[10px] border border-ink/15 bg-white px-3 py-2.5 text-[15px] text-ink focus:border-paddy focus:outline-none";

export default function FindProjectsPage() {
  const { currentUser, refreshData } = useApp();
  const [projects, setProjects] = useState<MarketplaceProject[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");

  // Application Modal
  const [activeApplyProject, setActiveApplyProject] = useState<MarketplaceProject | null>(null);
  const [coverMessage, setCoverMessage] = useState("");
  const [proposedBudget, setProposedBudget] = useState(0);
  const [estimatedDuration, setEstimatedDuration] = useState("2 weeks");
  const [selectedPortfolioId, setSelectedPortfolioId] = useState("");
  const [earnerPortfolios, setEarnerPortfolios] = useState<PortfolioProject[]>([]);
  const [applySuccess, setApplySuccess] = useState(false);
  const [drafting, setDrafting] = useState(false);
  const [draftNote, setDraftNote] = useState("");
  const [feed, setFeed] = useState<Feed>("best");
  const [saved, setSaved] = useState<string[]>([]);
  const [applied, setApplied] = useState<string[]>([]);
  const [now, setNow] = useState(0);

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- reads the browser store after mount */
    setProjects(mockStore.getMarketplaceProjects().filter((p) => p.status === "open"));
    setNow(Date.now());
    if (currentUser) {
      setEarnerPortfolios(mockStore.getPortfolioProjects(currentUser.id));
      setSaved(mockStore.getSavedProjects(currentUser.id));
      setApplied(mockStore.getApplications().filter((a) => a.earnerId === currentUser.id).map((a) => a.projectId));
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [currentUser]);

  const earnerProfile = currentUser ? mockStore.getEarnerProfile(currentUser.id) : null;
  const scoreOf = (p: MarketplaceProject) =>
    earnerProfile ? calculateMatchScore(earnerProfile, p, earnerPortfolios).overallScore : 0;

  const toggleSave = (id: string) => {
    if (!currentUser) return;
    mockStore.toggleSavedProject(currentUser.id, id);
    setSaved(mockStore.getSavedProjects(currentUser.id));
  };

  const categories = [
    "All",
    "UI/UX Design",
    "Web Development",
    "Programming",
    "Data Analytics",
    "Graphic Design",
    "Content Writing"
  ];

  const handleOpenApply = (p: MarketplaceProject) => {
    setActiveApplyProject(p);
    setProposedBudget(p.budgetBDT);
    setEstimatedDuration(p.duration);
    setCoverMessage("");
    setSelectedPortfolioId(earnerPortfolios[0]?.id ?? "none");
    setApplySuccess(false);
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (/\[[^\]]+\]/.test(coverMessage)) return setDraftNote("Fill in or delete the [blanks] first.");
    if (!activeApplyProject || !currentUser) return;

    mockStore.submitApplication({
      projectId: activeApplyProject.id,
      projectTitle: activeApplyProject.title,
      businessId: activeApplyProject.businessId,
      businessName: activeApplyProject.businessName,
      earnerId: currentUser.id,
      earnerName: currentUser.name,
      earnerTitle: earnerProfile?.title || "Freelancer",
      coverMessage,
      proposedBudgetBDT: proposedBudget,
      estimatedCompletionTime: estimatedDuration,
      portfolioProjectId: selectedPortfolioId,
      relevantSkills: activeApplyProject.requiredSkills
    });

    setApplySuccess(true);
    setApplied((a) => [...a, activeApplyProject.id]);
    refreshData();
    confetti({ particleCount: 70, spread: 60 });
    setTimeout(() => {
      setActiveApplyProject(null);
    }, 1500);
  };

  const filtered = projects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.requiredSkills.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCat = selectedCategory === "All" || p.category === selectedCategory;
    const matchesDiff = selectedDifficulty === "All" || p.experienceLevel === selectedDifficulty;
    return matchesSearch && matchesCat && matchesDiff && (feed !== "saved" || saved.includes(p.id));
  });
  const ordered = [...filtered].sort((a, b) =>
    feed === "best" ? scoreOf(b) - scoreOf(a) : b.postedDate.localeCompare(a.postedDate)
  );
  const feeds: { id: Feed; label: string }[] = [
    { id: "best", label: "Best matches" },
    { id: "recent", label: "Most recent" },
    { id: "saved", label: `Saved${saved.length ? ` (${saved.length})` : ""}` },
  ];


  const draftCover = async () => {
    const p = activeApplyProject;
    if (!p || !currentUser || drafting) return;
    setDrafting(true);
    setDraftNote("");
    try {
      const help = await askForMessage({
        kind: "proposal",
        incoming: `${p.title}\n${p.description}\nSkills needed: ${p.requiredSkills.join(", ")}\nClient: ${p.businessName}`,
        note: coverMessage,
        facts: earnerFacts(currentUser.id, currentUser.name),
      });
      if (help.message) setCoverMessage(help.message);
      setDraftNote(help.message.includes("[") ? "Fill in the [blanks] and make it yours before you send it." : "Read it and make it yours before you send it.");
    } catch (e) {
      setDraftNote((e as Error).message);
    } finally {
      setDrafting(false);
    }
  };

  return (
    <div className="text-ink space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="max-w-[680px]">
          <h1 className="font-display type-semicondensed text-[clamp(32px,4vw,44px)] leading-[1.04] font-semibold">
            Find projects
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
            Open projects from local businesses, in taka. The client funds each milestone into escrow before work
            starts. Example projects and amounts.
          </p>
        </div>

        <Link
          href="/earner/recommended"
          className="inline-flex h-11 shrink-0 items-center self-start sm:self-auto rounded-full px-5 text-[14.5px] font-semibold ring-1 ring-inset ring-ink/25 hover:ring-ink transition-shadow"
        >
          Recommended for you
        </Link>
      </div>

      <div role="tablist" aria-label="Project feed" className="flex gap-6 border-b border-ink/10">
        {feeds.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={feed === f.id}
            onClick={() => setFeed(f.id)}
            className={`-mb-px cursor-pointer border-b-2 pb-3 text-[15px] font-semibold transition-colors ${
              feed === f.id ? "border-paddy text-ink" : "border-transparent text-ink-muted hover:text-ink"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      {feed === "best" && (
        <p className="-mt-4 text-[14px] text-ink-muted">
          Ranked by how well your skills, case studies and budget fit each project.
        </p>
      )}

      {/* Filters */}
      <div className="rounded-2xl bg-white border border-ink/10 p-4 space-y-4">
        <div className="relative">
          <Search className="h-4 w-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden />
          <input
            type="text"
            aria-label="Search projects"
            placeholder="Search by keyword, business or skill, such as Figma, Next.js or SQL"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`${inputClass} pl-10`}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-ink/10">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedCategory(c)}
                aria-pressed={selectedCategory === c}
                className={`h-9 rounded-full px-3.5 text-[14px] font-medium transition-colors cursor-pointer ${
                  selectedCategory === c
                    ? "bg-ink text-white"
                    : "bg-field text-ink-soft hover:bg-paddy-wash hover:text-ink"
                }`}
              >
                {c === "All" ? "All categories" : c}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 text-[14px] text-ink-muted">
            Experience
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="h-9 rounded-[10px] border border-ink/15 bg-white px-2.5 text-[14px] text-ink focus:border-paddy focus:outline-none"
            >
              <option value="All">Any level</option>
              <option value="Entry">Entry (new graduates)</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Expert">Expert</option>
            </select>
          </label>
        </div>
      </div>

      {/* Project listings */}
      <div className="space-y-4">
        {ordered.length === 0 && (
          <p className="rounded-2xl bg-white border border-ink/10 p-8 text-center text-[15px] text-ink-soft">
            {feed === "saved" ? "Nothing saved yet. Use the heart on a project to keep it for later." : "No projects match these filters"}
          </p>
        )}
        {ordered.map((proj) => (
          <article
            key={proj.id}
            className="rounded-2xl bg-white border border-ink/10 p-6 hover:border-ink/25 transition-colors flex flex-col md:flex-row md:items-start justify-between gap-6"
          >
            <div className="flex-1 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <p className="flex flex-wrap items-center gap-2 text-[13px]">
                  {now > 0 && now - new Date(proj.postedDate).getTime() < 3 * 86_400_000 && (
                    <span className="rounded-full bg-paddy-wash px-2.5 py-0.5 font-semibold text-paddy-deep">New</span>
                  )}
                  <span className="rounded-full bg-field px-2.5 py-0.5 text-ink-soft">
                    {now ? postedAgo(proj.postedDate, now) : "Posted"} · Proposals: {proposalBand(proj.applicantCount)}
                  </span>
                  {feed === "best" && earnerProfile && (
                    <span className="rounded-full bg-haldi/30 px-2.5 py-0.5 font-semibold text-ink">{scoreOf(proj)}% match</span>
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => toggleSave(proj.id)}
                  aria-pressed={saved.includes(proj.id)}
                  aria-label={saved.includes(proj.id) ? `Remove ${proj.title} from saved` : `Save ${proj.title} for later`}
                  className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full ring-1 ring-inset ring-ink/15 hover:ring-shapla"
                >
                  <Heart className={`h-4 w-4 ${saved.includes(proj.id) ? "fill-shapla text-shapla" : "text-ink-muted"}`} aria-hidden />
                </button>
              </div>

              <h2 className="font-display type-semicondensed text-[21px] leading-snug font-semibold">{proj.title}</h2>
              <p className="text-[14px] text-ink-muted">
                {proj.budgetType === "range" && proj.budgetMaxBDT ? "Budget range" : "Fixed price"} · {proj.experienceLevel} ·
                Est. time: {proj.duration} · {proj.collaborationType === "Team" ? "Team" : "Individual or team"}
              </p>
              <p className="text-[15px] leading-relaxed text-ink-soft max-w-3xl line-clamp-3">{proj.description}</p>

              <ul className="flex flex-wrap gap-1.5 pt-1" aria-label="Required skills">
                {proj.requiredSkills.map((s) => (
                  <li key={s} className="rounded-full bg-field px-2.5 py-0.5 text-[13px] text-ink-soft">
                    {s}
                  </li>
                ))}
              </ul>

              <div className="pt-1 text-[14px] text-ink-soft">
                <p className="font-medium text-ink">Main deliverables</p>
                <ul className="mt-1 list-disc pl-5 space-y-0.5">
                  {proj.deliverables.slice(0, 2).map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>

              <p className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-[13.5px] text-ink-muted">
                <span className="inline-flex items-center gap-1">
                  <BadgeCheck className="h-4 w-4 text-paddy" aria-hidden /> Escrow funded (example)
                </span>
                <span>
                  {proj.businessName} · {proj.businessIndustry}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" aria-hidden /> {proj.workType}
                </span>
              </p>
            </div>

            <div className="shrink-0 flex flex-col justify-between items-start md:items-end gap-4 border-t md:border-t-0 md:border-l border-ink/10 pt-4 md:pt-0 md:pl-6 min-w-[200px]">
              <div className="text-left md:text-right">
                <p className="text-[14px] text-ink-muted">Budget</p>
                <p className="mt-1 font-display type-semicondensed text-[26px] leading-none font-semibold tabular-nums">
                  {taka(proj.budgetBDT)}
                  {proj.budgetType === "range" && proj.budgetMaxBDT ? `–${taka(proj.budgetMaxBDT).slice(1)}` : ""}
                </p>
                <p className="mt-2 text-[13.5px] text-ink-muted">
                  {proj.duration}, {proj.workType}
                </p>
              </div>

              <div className="w-full space-y-2">
                {applied.includes(proj.id) ? (
                  <Link
                    href="/earner/applications"
                    className="w-full inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-paddy-wash px-4 text-[14px] font-semibold text-paddy-deep"
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden /> Applied
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleOpenApply(proj)}
                    className="w-full inline-flex h-10 items-center justify-center rounded-full bg-paddy px-4 text-[14px] font-semibold text-white hover:bg-paddy-deep transition-colors cursor-pointer"
                  >
                    Send a proposal
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Application modal */}
      {activeApplyProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-ink/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="apply-title"
            className="my-8 w-full max-w-xl rounded-[20px] bg-white p-6 text-ink shadow-lg"
          >
            {applySuccess ? (
              <div className="py-8 text-center space-y-3" role="status">
                <CheckCircle2 className="mx-auto h-8 w-8 text-paddy" aria-hidden />
                <h3 id="apply-title" className="font-display type-semicondensed text-[22px] font-semibold">
                  Proposal sent
                </h3>
                <p className="text-[15px] text-ink-soft">
                  {activeApplyProject.businessName} will review it alongside your case study
                </p>
              </div>
            ) : (
              <>
                <div className="pb-4 mb-5 border-b border-ink/10">
                  <p className="text-[14px] font-medium text-paddy">Send a proposal</p>
                  <h3
                    id="apply-title"
                    className="mt-1 font-display type-semicondensed text-[22px] leading-snug font-semibold"
                  >
                    {activeApplyProject.title}
                  </h3>
                  <p className="mt-1 text-[14px] text-ink-muted">
                    {activeApplyProject.businessName}, budget{" "}
                    <span className="tabular-nums">{taka(activeApplyProject.budgetBDT)}</span>
                  </p>
                </div>

                <form onSubmit={handleSubmitApplication} className="space-y-4">
                  <div>
                    <label htmlFor="apply-cover" className="mb-1.5 block text-[14px] font-medium">
                      Cover note
                    </label>
                    <textarea
                      id="apply-cover"
                      rows={5}
                      required
                      minLength={50}
                      value={coverMessage}
                      onChange={(e) => setCoverMessage(e.target.value)}
                      className={inputClass}
                      disabled={drafting}
                      placeholder="Introduce yourself, say how your past work fits this project, and how you'd approach it"
                    />
                    <p className="mt-1.5 text-[13px] text-ink-muted tabular-nums">
                      {coverMessage.trim().length < 50 ? `At least 50 characters (${coverMessage.trim().length} so far)` : /\[[^\]]+\]/.test(coverMessage) ? "Fill in the [blanks] before you send it" : "Looks good"}
                    </p>
                    <button
                      type="button"
                      onClick={() => void draftCover()}
                      disabled={drafting}
                      className="press mt-2 inline-flex h-11 items-center rounded-full px-4 text-[14px] font-semibold text-paddy ring-1 ring-inset ring-paddy/40 hover:ring-paddy disabled:opacity-60 cursor-pointer"
                    >
                      {drafting ? "Writing…" : coverMessage.trim() ? "Improve with AI" : "Draft with AI"}
                    </button>
                    <p aria-live="polite" className="mt-1.5 text-[13px] text-ink-muted">{draftNote}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="apply-price" className="mb-1.5 block text-[14px] font-medium">
                        Your price (৳)
                      </label>
                      <input
                        id="apply-price"
                        type="number"
                        required
                        value={proposedBudget}
                        onChange={(e) => setProposedBudget(Number(e.target.value))}
                        className={`${inputClass} tabular-nums`}
                      />
                    </div>
                    <div>
                      <label htmlFor="apply-time" className="mb-1.5 block text-[14px] font-medium">
                        Delivery time
                      </label>
                      <input
                        id="apply-time"
                        type="text"
                        required
                        value={estimatedDuration}
                        onChange={(e) => setEstimatedDuration(e.target.value)}
                        className={inputClass}
                        placeholder="For example, 2 weeks"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="apply-portfolio" className="mb-1.5 block text-[14px] font-medium">
                      Case study to attach
                    </label>
                    <select
                      id="apply-portfolio"
                      value={selectedPortfolioId}
                      onChange={(e) => setSelectedPortfolioId(e.target.value)}
                      className={inputClass}
                    >
                      {earnerPortfolios.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title}
                        </option>
                      ))}
                      <option value="none">Link my profile instead</option>
                    </select>
                    <p className="mt-1.5 text-[13.5px] text-ink-muted">
                      A reviewed case study shows the client work like theirs
                    </p>
                  </div>

                  <div className="flex justify-end gap-2 pt-4 border-t border-ink/10">
                    <button
                      type="button"
                      onClick={() => setActiveApplyProject(null)}
                      className="inline-flex h-10 items-center rounded-full px-4 text-[14px] font-semibold ring-1 ring-inset ring-ink/25 hover:ring-ink transition-shadow cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex h-10 items-center rounded-full bg-paddy px-5 text-[14px] font-semibold text-white hover:bg-paddy-deep transition-colors cursor-pointer"
                    >
                      Send proposal
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
