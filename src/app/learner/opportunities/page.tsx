"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, Award, BookOpen, Briefcase, ExternalLink, FolderGit2, Map, Sparkles, Trophy } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { countTopics, studyHours, type PublicRoadmap } from "@/lib/roadmaps";
import { opportunitiesFor } from "@/lib/opportunities";
import { isSample } from "@/lib/sample";
import { getChallenges, challengeStatus } from "@/lib/showcase";

const subscribeNoop = () => () => {};
// Read the clock once per page load; a snapshot that changes on every call would re-render forever.
let pageNow = 0;
const nowSnapshot = () => (pageNow ||= Date.now());

function Section({ icon: Icon, title, note, children }: { icon: typeof Map; title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3">
        <h2 className="flex items-center gap-2 font-display type-semicondensed text-[24px] font-semibold">
          <Icon className="h-5 w-5 text-paddy" strokeWidth={1.75} aria-hidden />
          {title}
        </h2>
        {note && <p className="text-[13.5px] text-ink-muted">{note}</p>}
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function RoadmapCard({ r, label }: { r: PublicRoadmap; label?: string }) {
  const hours = studyHours(r.sections);
  return (
    <Link
      href={`/roadmaps/${r.slug}`}
      className="group flex flex-col rounded-[18px] bg-white p-5 ring-1 ring-ink/10 transition-shadow hover:shadow-[0_12px_30px_-12px_rgb(18_38_30/0.3)]"
    >
      <span className="flex items-center justify-between gap-2 text-[12.5px] text-ink-muted">
        <span>{label ?? (r.kind === "skill" ? "Skill" : "In-depth skill")}</span>
        <span lang="bn" className="font-display text-paddy">
          {r.bangla}
        </span>
      </span>
      <span className="mt-2 text-[17px] font-semibold text-ink group-hover:text-paddy">{r.title}</span>
      <span className="mt-1 line-clamp-2 text-[13.5px] leading-relaxed text-ink-soft">{r.summary}</span>
      <span className="mt-4 flex items-center gap-3 text-[13px] text-ink-muted tabular-nums">
        <span>{countTopics(r.sections)} topics</span>
        <span aria-hidden>·</span>
        <span>about {hours} hours</span>
        <ArrowRight className="ml-auto h-4 w-4 text-paddy transition-transform group-hover:translate-x-0.5" aria-hidden />
      </span>
    </Link>
  );
}

export default function OpportunitiesPage() {
  const { currentUser } = useApp();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const now = useSyncExternalStore(subscribeNoop, nowSnapshot, () => 0);

  if (!isClient || !currentUser) {
    return <div className="h-96 max-w-5xl rounded-[20px] bg-ink/5" aria-busy="true" aria-label="Loading opportunities" />;
  }

  const profile = mockStore.getLearnerProfile(currentUser.id);
  if (!profile) {
    return (
      <div className="max-w-2xl text-ink">
        <h1 className="font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] font-semibold">Your learning opportunities</h1>
        <p className="mt-4 text-[15px] text-ink-soft">Answer the short survey first, so we can find what fits you.</p>
        <Link
          href="/onboarding/learner"
          className="press mt-5 inline-flex h-11 items-center rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep"
        >
          Take the survey
        </Link>
      </div>
    );
  }

  const o = opportunitiesFor(profile);
  const want = (w: (typeof o.wants)[number]) => o.wants.includes(w);
  const practice = mockStore.getPracticeProjects().slice(0, 4);
  const openBriefs = mockStore.getMarketplaceProjects().filter((p) => p.status === "open").length;
  const sample = isSample(currentUser);
  const challenges = now && sample ? getChallenges(now).filter((c) => challengeStatus(c, now) !== "ended").slice(0, 3) : [];
  const resources = o.resources.slice(0, 12);
  const total =
    (o.main ? 1 : 0) + o.skills.length + o.moreRoles.length + resources.length + o.projects.length + practice.length + challenges.length;

  return (
    <div className="max-w-5xl text-ink">
      <p className="inline-flex items-center gap-1.5 text-[14px] font-medium text-paddy">
        <Sparkles className="h-4 w-4" aria-hidden /> From your survey answers
      </p>
      <h1 className="mt-2 font-display type-semicondensed text-[clamp(30px,3.6vw,40px)] font-semibold">
        Your learning opportunities
      </h1>
      <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-ink-soft">
        {total} ways to learn that fit what you told us: your main roadmap, extra skills, free courses and projects to
        build. All free.{" "}
        <Link href="/onboarding/learner" className="font-medium text-paddy underline-offset-4 hover:underline">
          Change your answers
        </Link>
      </p>

      {o.main && (
        <Section icon={Map} title="Your main roadmap">
          <div className="grid gap-4 sm:grid-cols-2">
            <RoadmapCard r={o.main} label="Main roadmap" />
            <div className="flex flex-col justify-between rounded-[18px] bg-paddy-wash p-5 ring-1 ring-paddy/20">
              <p className="text-[14.5px] leading-relaxed text-ink-soft">
                Your personal plan follows this roadmap at {profile.hoursPerWeek} hours a week. See which careers it leads to and
                what they pay.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href="/learner/roadmap" className="press inline-flex h-10 items-center rounded-full bg-paddy px-4 text-[14px] font-semibold text-white hover:bg-paddy-deep">
                  Open my roadmap
                </Link>
                <Link href="/learner/careers" className="inline-flex h-10 items-center rounded-full px-4 text-[14px] font-semibold text-paddy ring-1 ring-inset ring-paddy/40 hover:bg-white">
                  Matched careers
                </Link>
              </div>
            </div>
          </div>
        </Section>
      )}

      {o.skills.length > 0 && (
        <Section icon={Sparkles} title="Skills to add" note={`${o.skills.length} short roadmaps from your interests`}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {o.skills.map((r) => (
              <RoadmapCard key={r.slug} r={r} />
            ))}
          </div>
        </Section>
      )}

      {o.moreRoles.length > 0 && (
        <Section icon={Map} title="Other in-depth skills you might like">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {o.moreRoles.map((r) => (
              <RoadmapCard key={r.slug} r={r} />
            ))}
          </div>
        </Section>
      )}

      {resources.length > 0 && (
        <Section
          icon={BookOpen}
          title="Free courses and guides"
          note={want("bangla") ? "Bangla lessons first where there are any" : "Picked from your roadmaps"}
        >
          <ul className="grid gap-x-6 sm:grid-cols-2">
            {resources.map((r) => (
              <li key={r.url} className="border-b border-ink/10">
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3 py-3">
                  <span className="mt-0.5 shrink-0 rounded-md bg-field px-1.5 py-0.5 text-[11.5px] font-semibold text-ink-soft">{r.kind}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14.5px] font-medium text-ink group-hover:text-paddy">
                      {r.title}
                      {r.bangla && (
                        <span lang="bn" className="ml-2 text-[12.5px] font-semibold text-paddy">
                          বাংলা
                        </span>
                      )}
                    </span>
                    <span className="block text-[12.5px] text-ink-muted">From the {r.roadmap} roadmap</span>
                  </span>
                  <ExternalLink className="mt-1 h-3.5 w-3.5 shrink-0 text-ink-muted" aria-label="Opens in a new tab" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[13px] text-ink-muted">
            These are other organisations&apos; free materials. Every topic in a roadmap lists more.
          </p>
        </Section>
      )}

      {want("projects") && (o.projects.length > 0 || practice.length > 0) && (
        <Section icon={FolderGit2} title="Projects to build" note="Finished work goes in your portfolio">
          <div className="grid gap-4 sm:grid-cols-2">
            {o.projects.slice(0, 4).map((p) => (
              <Link key={`${p.slug}-${p.title}`} href={`/roadmaps/${p.slug}`} className="rounded-[18px] bg-white p-5 ring-1 ring-ink/10 hover:ring-paddy/40">
                <span className="text-[12.5px] text-ink-muted">
                  {p.roadmap} · {p.duration}
                </span>
                <span className="mt-1 block text-[16px] font-semibold">{p.title}</span>
                <span className="mt-1 line-clamp-2 block text-[13.5px] leading-relaxed text-ink-soft">{p.brief}</span>
              </Link>
            ))}
            {practice.map((p) => (
              <Link key={p.id} href="/learner/practice" className="rounded-[18px] bg-white p-5 ring-1 ring-ink/10 hover:ring-paddy/40">
                <span className="text-[12.5px] text-ink-muted">
                  Practice brief · {p.difficulty} · {p.estimatedTime}
                </span>
                <span className="mt-1 block text-[16px] font-semibold">{p.title}</span>
                <span className="mt-1 line-clamp-2 block text-[13.5px] leading-relaxed text-ink-soft">{p.description}</span>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {want("certificates") && (
          <Link href="/learner/assessments" className="rounded-[18px] bg-white p-5 ring-1 ring-ink/10 hover:ring-paddy/40">
            <Award className="h-5 w-5 text-paddy" aria-hidden />
            <span className="mt-3 block text-[16px] font-semibold">Skill checks and certificates</span>
            <span className="mt-1 block text-[13.5px] leading-relaxed text-ink-soft">
              Pass a scheduled exam for a certificate with a link anyone can verify.
            </span>
          </Link>
        )}
        {sample && want("challenges") && (
          <Link href="/challenges" className="rounded-[18px] bg-white p-5 ring-1 ring-ink/10 hover:ring-paddy/40">
            <Trophy className="h-5 w-5 text-paddy" aria-hidden />
            <span className="mt-3 block text-[16px] font-semibold">Challenges and showcase</span>
            <span className="mt-1 block text-[13.5px] leading-relaxed text-ink-soft">
              {challenges.length
                ? `Open now: ${challenges.map((c) => c.title).join(", ")}.`
                : "Enter a challenge, post your work and get votes and comments."}
            </span>
          </Link>
        )}
        {sample && want("paid") && (
          <Link href="/learner/become-earner" className="rounded-[18px] bg-white p-5 ring-1 ring-ink/10 hover:ring-paddy/40">
            <Briefcase className="h-5 w-5 text-paddy" aria-hidden />
            <span className="mt-3 block text-[16px] font-semibold">Paid projects when you&apos;re ready</span>
            <span className="mt-1 block text-[13.5px] leading-relaxed text-ink-soft">
              {openBriefs} open brief{openBriefs === 1 ? "" : "s"} from small businesses. See what you need before you apply.
            </span>
          </Link>
        )}
      </div>
    </div>
  );
}
