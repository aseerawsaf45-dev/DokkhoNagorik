// Builds an ATS-friendly CV from what DokkhoNagorik already knows about a person.
// ATS-friendly means: one column, standard section headings, plain text, no tables or icons,
// dates and links written out. The same data renders the page and the plain-text download.

import type { User } from "@/types";
import { commentsFor, entriesBy, votesFor } from "./showcase";
import { mockStore } from "./mockStore";
import { TRACK_LABEL, getBadges, getCertificates, getLevel, getSocial, SOCIAL_LABEL, trackFor } from "./engagement";
import { chosenCareerId, getCareer } from "./careers";
import { verifyPath } from "./certVerify";

export type CvEntry = { title: string; meta?: string; lines: string[] };

export type CvData = {
  name: string;
  headline: string;
  contact: string[];
  summary: string;
  skills: string[];
  experience: CvEntry[];
  projects: CvEntry[];
  certifications: CvEntry[];
  education: CvEntry[];
  achievements: string[];
};

/** Same lookup as the public profile: email name, or name with dashes. */
export function findUserByHandle(handle: string): User | undefined {
  const h = handle.toLowerCase();
  const users = mockStore.getUsers();
  return (
    users.find((u) => u.email.split("@")[0].toLowerCase() === h) ??
    users.find((u) => u.name.toLowerCase().replace(/\s+/g, "-") === h)
  );
}

export const handleFor = (u: User) => u.email.split("@")[0].toLowerCase();

const monthYear = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { month: "short", year: "numeric" });
const monthLabel = (month: string) => {
  const [y, m] = month.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString("en-GB", { month: "short", year: "numeric" });
};

export function buildCv(user: User, origin: string): CvData {
  const earner = mockStore.getEarnerProfile(user.id);
  const learner = mockStore.getLearnerProfile(user.id);
  const career = getCareer(chosenCareerId(learner));
  const track = trackFor(learner?.targetDomain);
  const social = getSocial(user.id);
  const level = getLevel(user.id);

  const headline = earner?.title ?? career?.title ?? `${TRACK_LABEL[track]} learner`;
  const contact = [
    user.email,
    `Dhaka, ${user.country}`,
    `${origin}/u/${handleFor(user)}`,
    ...Object.entries(social)
      .filter(([, url]) => url)
      .map(([k, url]) => `${SOCIAL_LABEL[k as keyof typeof SOCIAL_LABEL]}: ${url}`),
  ];

  const summary =
    earner?.bio ??
    `${learner?.occupation ?? "Learner"} building skills in ${TRACK_LABEL[track].toLowerCase()} on a structured DokkhoNagorik roadmap` +
      `${career ? `, working towards a role as a ${career.title.toLowerCase()}` : ""}. ` +
      `Studies about ${learner?.hoursPerWeek ?? 10} hours a week and turns each stage into a reviewed project.`;

  const skillList = earner?.skills ?? learner?.skills ?? [];
  const skills = skillList.map((s) => `${s.name} (${s.level})`);

  const experience: CvEntry[] = mockStore
    .getActiveProjects()
    .filter((p) => p.earnerId === user.id)
    .map((p) => ({
      title: `${p.role}, ${p.businessName}`,
      meta: `Freelance project · ${p.status === "completed" ? "Completed" : "In progress"} · due ${monthYear(p.deadline)}`,
      lines: [
        `Delivered "${p.projectTitle}" in ${p.milestones.length} milestones paid through DokkhoNagorik escrow.`,
        ...(p.clientFeedback ? [`Client feedback: "${p.clientFeedback}"`] : []),
      ],
    }));
  for (const r of mockStore.getReviews(user.id).filter((r) => r.toUserId === user.id)) {
    if (experience.some((e) => e.lines.join(" ").includes(r.projectTitle))) continue;
    experience.push({
      title: `Freelance project, ${r.fromUserName}`,
      meta: monthYear(r.createdAt),
      lines: [`Delivered "${r.projectTitle}". Client rating ${r.rating}/5: "${r.comment}"`],
    });
  }

  const own = mockStore.getPortfolioProjects(user.id);
  const projects: CvEntry[] = own.map((p) => ({
    title: p.title,
    meta: [monthYear(p.completionDate), p.projectUrl, p.githubUrl].filter(Boolean).join(" · "),
    lines: [p.description, p.keyOutcomes && `Outcome: ${p.keyOutcomes}`, `Tools: ${[...p.skillsUsed, ...p.toolsUsed].join(", ")}`].filter(
      Boolean
    ) as string[],
  }));

  for (const e of entriesBy(user.id).filter((x) => !x.id.startsWith("port:"))) {
    projects.push({
      title: e.title,
      meta: [monthYear(e.createdAt), e.url].filter(Boolean).join(" · "),
      lines: [e.summary, `Showcase: ${votesFor(e)} votes, ${commentsFor(e.id).length} comments`, e.tags.length ? `Tools: ${e.tags.join(", ")}` : ""].filter(Boolean),
    });
  }

  const certifications: CvEntry[] = getCertificates(user.id).map((c) => ({
    title: `${TRACK_LABEL[c.track]} certificate, DokkhoNagorik`,
    meta: `${monthLabel(c.month)} · average ${c.rating}/10`,
    lines: [`Verify: ${origin}${verifyPath({ ...c, name: user.name })}`],
  }));

  const education: CvEntry[] = learner?.educationLevel
    ? [{ title: learner.educationLevel, meta: learner.occupation, lines: [] }]
    : [];

  const achievements = [
    `Level ${level.level} (${level.name}) on DokkhoNagorik, ${level.points.toLocaleString("en-IN")} points`,
    ...getBadges(user.id)
      .filter((b) => b.earned)
      .map((b) => `${b.label}: ${b.description.toLowerCase()}`),
  ];

  return { name: user.name, headline, contact, summary, skills, experience, projects, certifications, education, achievements };
}

/** Plain-text CV: the most ATS-safe format there is. */
export function cvToText(cv: CvData): string {
  const out: string[] = [cv.name.toUpperCase(), cv.headline, cv.contact.join(" | "), ""];
  const section = (title: string, body: string[]) => {
    if (!body.length) return;
    out.push(title.toUpperCase(), ...body, "");
  };
  const entries = (list: CvEntry[]) =>
    list.flatMap((e) => [e.title + (e.meta ? ` (${e.meta})` : ""), ...e.lines.map((l) => `- ${l}`), ""]);
  section("Summary", [cv.summary]);
  section("Skills", [cv.skills.join(", ")]);
  section("Experience", entries(cv.experience));
  section("Projects", entries(cv.projects));
  section("Certifications", entries(cv.certifications));
  section("Education", entries(cv.education));
  section("Achievements", cv.achievements.map((a) => `- ${a}`));
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}
