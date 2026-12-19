import type { Metadata } from "next";
import { PublicNavbar } from "@/components/shared/PublicNavbar";
import { PublicFooter } from "@/components/shared/PublicFooter";
import { ROADMAP_GROUPS, publicRoadmaps, studyHours } from "@/lib/roadmaps";
import { CAREERS, payLine } from "@/lib/careers";
import { SkillCatalogue, type CatalogueSkill } from "@/components/skills/SkillCatalogue";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Every skill on DokkhoNagorik: video editing, motion graphics, AI video, photography, voice-over, design, writing, translation, marketing, office work, web, data, CAD and more. Each with the software you'll learn and the careers it leads to.",
};

const shell = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12";

// Built on the server so the page ships a short list, not every roadmap's topics.
const skills: CatalogueSkill[] = publicRoadmaps.map((r) => ({
  slug: r.slug,
  title: r.title,
  bangla: r.bangla,
  group: r.group ?? "Career skills",
  summary: r.summary,
  hours: studyHours(r.sections),
  phoneFriendly: (r.software ?? []).some((x) => x.stage === "start" && x.phone),
  software: (r.software ?? []).map((x) => ({ name: x.name, stage: x.stage, free: Boolean(x.free) })),
  careers: CAREERS.filter((c) => c.roadmap === r.slug).map((c) => ({ title: c.title, pay: payLine(c.pay) })),
}));

const groups = ROADMAP_GROUPS.filter((g) => skills.some((s) => s.group === g));

export default function ExploreSkillsPage() {
  return (
    <div className="relative min-h-screen flex flex-col text-ink">
      <PublicNavbar />
      <main id="main" className="flex-1 pt-28 lg:pt-36 pb-20 lg:pb-28">
        <div className={shell}>
          <div className="max-w-[760px]">
            <h1
              data-reveal
              className="font-display type-condensed text-[clamp(48px,7vw,96px)] leading-[0.92] font-semibold tracking-[-0.01em] text-balance"
            >
              Explore skills
            </h1>
            <p data-reveal className="mt-6 text-[18px] leading-relaxed text-ink-soft max-w-[60ch] text-pretty">
              {skills.length} skills in {groups.length} areas, each with a free step-by-step roadmap. Most need no degree,
              and many start on a phone. Each one shows the software you&apos;ll learn, from basic to professional, and the
              careers it leads to.
            </p>
          </div>
          <SkillCatalogue skills={skills} groups={groups} />
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
