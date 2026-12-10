"use client";

import { handleFor } from "@/lib/handle";
import React, { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { PortfolioProject } from "@/types";
import { Briefcase, Plus, ExternalLink, Edit, Trash2, PlayCircle } from "lucide-react";
import { YouTubeEmbed, getYouTubeId } from "@/components/shared/YouTubeEmbed";
import { Slideshow } from "@/components/shared/Slideshow";
import confetti from "canvas-confetti";

const subscribeNoop = () => () => {};

/** Split the gallery textarea into trimmed links, one per line. */
function parseGallery(text: string) {
  return text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
}

export default function PortfolioBuilderPage() {
  const { currentUser, refreshData } = useApp();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const [revision, setRevision] = useState(0);
  const projects = useMemo<PortfolioProject[]>(
    () => (isClient && currentUser && revision >= 0 ? mockStore.getPortfolioProjects(currentUser.id) : []),
    [isClient, currentUser, revision]
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<PortfolioProject | null>(null);

  // Form Fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [problemStatement, setProblemStatement] = useState("");
  const [approach, setApproach] = useState("");
  const [skillsUsed, setSkillsUsed] = useState("Figma, UI/UX Design, Design Systems");
  const [toolsUsed, setToolsUsed] = useState("Figma, FigJam");
  const [imageUrl, setImageUrl] = useState("https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80");
  const [projectUrl, setProjectUrl] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [keyOutcomes, setKeyOutcomes] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [galleryText, setGalleryText] = useState("");
  const [videoError, setVideoError] = useState<string | null>(null);
  const [galleryError, setGalleryError] = useState<string | null>(null);

  const handleOpenCreate = () => {
    setEditingProject(null);
    setTitle("");
    setDescription("");
    setProblemStatement("");
    setApproach("");
    setSkillsUsed("Figma, UI/UX Design, Design Systems");
    setToolsUsed("Figma");
    setImageUrl("https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80");
    setProjectUrl("https://dokkhonagorik.app/preview/case-study");
    setGithubUrl("");
    setKeyOutcomes("Tested with 8 participants in usability sessions, 92% task success rate");
    setVideoUrl("");
    setGalleryText("");
    setVideoError(null);
    setGalleryError(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (p: PortfolioProject) => {
    setEditingProject(p);
    setTitle(p.title);
    setDescription(p.description);
    setProblemStatement(p.problemStatement);
    setApproach(p.approach);
    setSkillsUsed(p.skillsUsed.join(", "));
    setToolsUsed(p.toolsUsed.join(", "));
    setImageUrl(p.imageUrl);
    setProjectUrl(p.projectUrl || "");
    setGithubUrl(p.githubUrl || "");
    setKeyOutcomes(p.keyOutcomes);
    setVideoUrl(p.videoUrl ?? "");
    setGalleryText((p.gallery ?? []).join("\n"));
    setVideoError(null);
    setGalleryError(null);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    const skillsArray = skillsUsed.split(",").map((s) => s.trim()).filter(Boolean);
    const toolsArray = toolsUsed.split(",").map((t) => t.trim()).filter(Boolean);

    const video = videoUrl.trim();
    const vErr = video && !getYouTubeId(video) ? "Paste a YouTube link, for example youtube.com/watch?v=… or youtu.be/…" : null;
    const gallery = parseGallery(galleryText);
    const bad = gallery.find((g) => !/^https:\/\/[^\s/]+\.[^\s]+$/i.test(g));
    const gErr = bad
      ? `“${bad.slice(0, 60)}” is not a full https:// image link`
      : gallery.length > 10
      ? "Add up to 10 images"
      : null;
    setVideoError(vErr);
    setGalleryError(gErr);
    if (vErr || gErr) {
      document.getElementById(vErr ? "cs-video" : "cs-gallery")?.focus();
      return;
    }
    const media = { videoUrl: video || undefined, gallery: gallery.length ? gallery : undefined };

    if (editingProject) {
      mockStore.updatePortfolioProject({
        ...editingProject,
        title,
        description,
        problemStatement,
        approach,
        skillsUsed: skillsArray,
        toolsUsed: toolsArray,
        imageUrl,
        projectUrl,
        githubUrl,
        keyOutcomes,
        ...media
      });
    } else {
      mockStore.addPortfolioProject({
        userId: currentUser.id,
        title,
        description,
        problemStatement,
        approach,
        skillsUsed: skillsArray,
        toolsUsed: toolsArray,
        imageUrl,
        projectUrl,
        githubUrl,
        completionDate: new Date().toISOString().split("T")[0],
        keyOutcomes,
        isPublished: true,
        ...media
      });
    }

    setRevision((r) => r + 1);
    setIsModalOpen(false);
    refreshData();
    confetti({ particleCount: 60, spread: 50, colors: ["#1c6b48", "#f2c14e", "#c9365b"] });
  };

  const handleDelete = (id: string) => {
    if (confirm("Delete this case study? This cannot be undone.")) {
      mockStore.deletePortfolioProject(id);
      setRevision((r) => r + 1);
      refreshData();
    }
  };


  const publicPortfolioUrl = currentUser ? `/u/${handleFor(currentUser)}` : "/u/learner";

  const fieldCls =
    "w-full rounded-[10px] border border-ink/15 bg-white px-3 py-2 text-[14.5px] text-ink placeholder:text-ink-muted focus:border-paddy focus:outline-none";
  const labelCls = "mb-1.5 block text-[14px] font-medium text-ink";

  return (
    <div className="text-ink">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-[14px] font-medium text-paddy">Case studies</p>
          <h1 className="mt-1 font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] leading-[1.05] font-semibold">
            Portfolio
          </h1>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink-soft">
            Businesses judge your applications by these case studies. Lead with the problem, what you did and the
            outcome.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={publicPortfolioUrl}
            target="_blank"
            className="inline-flex h-10 items-center gap-2 rounded-[10px] px-4 text-[14px] font-medium text-ink ring-1 ring-inset ring-ink/20 transition-colors hover:ring-ink/40"
          >
            <ExternalLink className="h-4 w-4 text-ink-muted" strokeWidth={1.5} aria-hidden />
            Public page
          </Link>

          <button
            type="button"
            onClick={handleOpenCreate}
            className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-paddy px-4 text-[14px] font-medium text-white transition-colors hover:bg-paddy-deep"
          >
            <Plus className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            Add case study
          </button>
        </div>
      </div>

      {projects.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-ink/10 bg-white p-12 text-center">
          <Briefcase className="mx-auto h-6 w-6 text-ink-muted" strokeWidth={1.5} aria-hidden />
          <h2 className="mt-3 font-display type-semicondensed text-[20px] font-semibold">No case studies yet</h2>
          <p className="mx-auto mt-1 max-w-sm text-[14.5px] text-ink-soft">
            Finish a practice project from your roadmap, or add a case study by hand.
          </p>
          <button
            type="button"
            onClick={handleOpenCreate}
            className="mt-5 inline-flex h-10 items-center rounded-[10px] bg-paddy px-4 text-[14px] font-medium text-white transition-colors hover:bg-paddy-deep"
          >
            Add your first case study
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((proj) => (
            <article
              key={proj.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-ink/10 bg-white transition-colors hover:border-ink/20"
            >
              <div>
                {proj.gallery?.length ? (
                  <div className="p-3 pb-0">
                    <Slideshow images={[proj.imageUrl, ...proj.gallery]} title={proj.title} />
                  </div>
                ) : (
                  <div className="relative h-44 w-full overflow-hidden bg-field">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={proj.imageUrl} alt={proj.title} className="h-full w-full object-cover" />
                  </div>
                )}

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-display type-semicondensed text-[20px] font-semibold leading-tight">
                      {proj.title}
                    </h2>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[12.5px] font-medium ${
                        proj.isPublished ? "bg-paddy-wash text-paddy-deep" : "bg-field text-ink-soft"
                      }`}
                    >
                      {proj.isPublished ? "Published" : "Draft"}
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-[14.5px] leading-relaxed text-ink-soft">{proj.description}</p>

                  <dl className="mt-4 flex flex-col gap-3 border-t border-ink/10 pt-4 text-[14px]">
                    <div>
                      <dt className="text-[13.5px] text-ink-muted">Problem</dt>
                      <dd className="mt-0.5 line-clamp-2 text-ink-soft">{proj.problemStatement}</dd>
                    </div>
                    <div>
                      <dt className="text-[13.5px] text-ink-muted">Outcome</dt>
                      <dd className="mt-0.5 font-medium text-ink">{proj.keyOutcomes}</dd>
                    </div>
                  </dl>

                  {getYouTubeId(proj.videoUrl) && (
                    <details className="group mt-4 rounded-xl bg-field">
                      <summary className="flex cursor-pointer list-none items-center gap-2 px-3 py-2.5 text-[14px] font-medium text-ink">
                        <PlayCircle className="h-4 w-4 text-paddy" strokeWidth={1.5} aria-hidden />
                        <span className="group-open:hidden">Watch the video walkthrough</span>
                        <span className="hidden group-open:inline">Hide the video</span>
                      </summary>
                      <div className="px-3 pb-3">
                        <YouTubeEmbed url={proj.videoUrl} title={`${proj.title}, video walkthrough`} />
                      </div>
                    </details>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proj.skillsUsed.map((s) => (
                      <span key={s} className="rounded-full bg-field px-2.5 py-0.5 text-[13px] text-ink-soft">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-ink/10 px-5 py-3">
                <div>
                  {proj.projectUrl && (
                    <a
                      href={proj.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[14px] font-medium text-paddy hover:underline"
                    >
                      Live preview
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(proj)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] text-ink-muted transition-colors hover:bg-field hover:text-ink"
                    title="Edit case study"
                    aria-label={`Edit ${proj.title}`}
                  >
                    <Edit className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(proj.id)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] text-ink-muted transition-colors hover:bg-shapla-wash hover:text-shapla"
                    title="Delete case study"
                    aria-label={`Delete ${proj.title}`}
                  >
                    <Trash2 className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-ink/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            className="my-8 w-full max-w-2xl rounded-2xl border border-ink/10 bg-white p-6"
          >
            <h2 id="case-study-title" className="font-display type-semicondensed text-[24px] font-semibold leading-tight">
              {editingProject ? "Edit case study" : "New case study"}
            </h2>
            <p className="mt-1 text-[14.5px] text-ink-soft">
              Be specific about the problem and the outcome so businesses can judge your work.
            </p>

            <form onSubmit={handleSave} className="mt-5 flex flex-col gap-4">
              <div>
                <label htmlFor="cs-title" className={labelCls}>Title</label>
                <input
                  id="cs-title"
                  type="text"
                  required
                  placeholder="For example, LogiTrack freight dispatch dashboard"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={fieldCls}
                />
              </div>

              <div>
                <label htmlFor="cs-desc" className={labelCls}>Summary</label>
                <textarea
                  id="cs-desc"
                  rows={2}
                  required
                  placeholder="What you built, in a sentence or two"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className={fieldCls}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cs-problem" className={labelCls}>Problem</label>
                  <textarea
                    id="cs-problem"
                    rows={3}
                    required
                    placeholder="What was the user or business problem?"
                    value={problemStatement}
                    onChange={(e) => setProblemStatement(e.target.value)}
                    className={fieldCls}
                  />
                </div>
                <div>
                  <label htmlFor="cs-approach" className={labelCls}>Approach</label>
                  <textarea
                    id="cs-approach"
                    rows={3}
                    required
                    placeholder="How did you research, sketch and test it?"
                    value={approach}
                    onChange={(e) => setApproach(e.target.value)}
                    className={fieldCls}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cs-outcome" className={labelCls}>Measurable outcome</label>
                <input
                  id="cs-outcome"
                  type="text"
                  required
                  placeholder="For example, task time down from 4.2 to 1.8 minutes"
                  value={keyOutcomes}
                  onChange={(e) => setKeyOutcomes(e.target.value)}
                  className={fieldCls}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cs-skills" className={labelCls}>Skills, separated by commas</label>
                  <input
                    id="cs-skills"
                    type="text"
                    value={skillsUsed}
                    onChange={(e) => setSkillsUsed(e.target.value)}
                    className={fieldCls}
                  />
                </div>
                <div>
                  <label htmlFor="cs-tools" className={labelCls}>Tools, separated by commas</label>
                  <input
                    id="cs-tools"
                    type="text"
                    value={toolsUsed}
                    onChange={(e) => setToolsUsed(e.target.value)}
                    className={fieldCls}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cs-url" className={labelCls}>Project or prototype link</label>
                  <input
                    id="cs-url"
                    type="url"
                    placeholder="https://figma.com/..."
                    value={projectUrl}
                    onChange={(e) => setProjectUrl(e.target.value)}
                    className={fieldCls}
                  />
                </div>
                <div>
                  <label htmlFor="cs-image" className={labelCls}>Cover image link</label>
                  <input
                    id="cs-image"
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className={fieldCls}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cs-video" className={labelCls}>YouTube walkthrough, optional</label>
                <input
                  id="cs-video"
                  type="url"
                  inputMode="url"
                  value={videoUrl}
                  onChange={(e) => {
                    setVideoUrl(e.target.value);
                    if (videoError) setVideoError(null);
                  }}
                  aria-invalid={videoError ? true : undefined}
                  aria-describedby={`cs-video-help${videoError ? " cs-video-err" : ""}`}
                  className={`${fieldCls} aria-[invalid=true]:border-shapla`}
                />
                <p id="cs-video-help" className="mt-1.5 text-[13.5px] text-ink-muted">
                  A youtube.com, youtu.be or Shorts link. A two-minute screen recording where you explain the work is enough.
                </p>
                {videoError && (
                  <p id="cs-video-err" className="mt-1 text-[13.5px] text-shapla">{videoError}</p>
                )}
                {getYouTubeId(videoUrl) && (
                  <YouTubeEmbed url={videoUrl} title={`${title || "Case study"}, video preview`} className="mt-3" />
                )}
              </div>

              <div>
                <label htmlFor="cs-gallery" className={labelCls}>More images for a slideshow, optional</label>
                <textarea
                  id="cs-gallery"
                  rows={3}
                  value={galleryText}
                  onChange={(e) => {
                    setGalleryText(e.target.value);
                    if (galleryError) setGalleryError(null);
                  }}
                  aria-invalid={galleryError ? true : undefined}
                  aria-describedby={`cs-gallery-help${galleryError ? " cs-gallery-err" : ""}`}
                  className={`${fieldCls} aria-[invalid=true]:border-shapla`}
                />
                <p id="cs-gallery-help" className="mt-1.5 text-[13.5px] text-ink-muted">
                  One https:// image link per line, up to 10. They show after the cover image.
                </p>
                {galleryError && (
                  <p id="cs-gallery-err" className="mt-1 text-[13.5px] text-shapla">{galleryError}</p>
                )}
              </div>

              <div className="mt-2 flex justify-end gap-2 border-t border-ink/10 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="inline-flex h-10 items-center rounded-[10px] px-4 text-[14px] font-medium text-ink-soft transition-colors hover:bg-field"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex h-10 items-center rounded-[10px] bg-paddy px-4 text-[14px] font-medium text-white transition-colors hover:bg-paddy-deep"
                >
                  {editingProject ? "Save changes" : "Publish case study"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
