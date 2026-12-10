// Builds an ATS-friendly CV from what DokkhoNagorik already knows about a person.
// ATS-friendly means: one column, standard section headings, plain text, no tables or icons,
// dates and links written out. The same data renders the page and the plain-text download.

import { handleFor } from "@/lib/handle";
import type { User } from "@/types";
import { entriesBy } from "./showcase";
import { mockStore } from "./mockStore";
import { TRACK_LABEL, getBadges, getCertificates, getDetails, getSocial, SOCIAL_LABEL } from "./engagement";
import { fieldOf } from "./field";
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
  languages: string[];
  achievements: string[];
};

/** Same lookup as the public profile: email name, or name with dashes. */
export function findUserByHandle(handle: string): User | undefined {
  const h = handle.toLowerCase();
  const users = mockStore.getUsers();
  return (
    users.find((u) => handleFor(u) === h) ??
    users.find((u) => u.name.toLowerCase().replace(/\s+/g, "-") === h)
  );
}

export { handleFor };

const monthYear = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { month: "short", year: "numeric" });
const monthLabel = (month: string) => {
  const [y, m] = month.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString("en-GB", { month: "short", year: "numeric" });
};

/** A link worth printing: a real web address. */
const isLink = (u?: string) => Boolean(u && /^https?:\/\/[^\s/]+\.[^\s]+/.test(u));
/** Case-insensitive de-duplication that keeps the first spelling. */
const unique = (list: string[]) => {
  const seen = new Set<string>();
  return list.map((x) => x.trim()).filter((x) => x && !seen.has(x.toLowerCase()) && seen.add(x.toLowerCase()));
};
const LEVEL_ORDER: Record<string, number> = { Expert: 0, Advanced: 1, Intermediate: 2, Beginner: 3 };

// Badges an employer would care about. Streaks, levels and points are motivation inside the app,
// not achievements for a CV, so they stay off it.
const CV_BADGES = new Set(["rapid-learner", "perfect", "certified"]);

const ym = (v: string) => {
  const [y, m] = v.split("-").map(Number);
  return y && m ? new Date(y, m - 1, 1).toLocaleDateString("en-GB", { month: "short", year: "numeric" }) : "";
};

/** `viewer` is "owner" on the person's own device; anyone else sees the phone number only if it is shared. */
export function buildCv(user: User, origin: string, viewer: "owner" | "public" = "public"): CvData {
  const earner = mockStore.getEarnerProfile(user.id);
  const learner = mockStore.getLearnerProfile(user.id);
  const career = getCareer(chosenCareerId(learner));
  const field = fieldOf(learner);
  const social = getSocial(user.id);
  const details = getDetails(user.id);

  const headline = details.headline || earner?.title || career?.title || `${field.title} learner`;
  const contact = [
    user.email,
    details.phone && (details.showPhone || viewer === "owner") ? details.phone : "",
    [details.city, user.country].filter(Boolean).join(", "),
    `${origin}/u/${handleFor(user)}`,
    ...Object.entries(social)
      .filter(([, url]) => isLink(url))
      .map(([k, url]) => `${SOCIAL_LABEL[k as keyof typeof SOCIAL_LABEL]}: ${url}`),
  ];

  const summary =
    details.about ||
    earner?.bio?.trim() ||
    `${learner?.occupation?.trim() || "Learner"} building practical skills in ${field.title.replace(/^[A-Z][a-z]/, (m) => m.toLowerCase())}` +
      `${career ? `, working towards a role as ${/^[aeiou]/i.test(career.title) ? "an" : "a"} ${career.title.toLowerCase()}` : ""}.`;

  // Strongest skills first, names only: a level word such as "Beginner" reads poorly on a CV.
  const skillList = [...(earner?.skills ?? learner?.skills ?? [])].sort(
    (a, b) => (LEVEL_ORDER[a.level] ?? 9) - (LEVEL_ORDER[b.level] ?? 9)
  );
  const skills = unique(skillList.map((s) => s.name));

  // Work the person added themselves comes first, newest first.
  const typed: CvEntry[] = [...details.experience]
    .sort((a, b) => (b.end || "9999").localeCompare(a.end || "9999") || b.start.localeCompare(a.start))
    .map((e) => ({
      title: [e.title, e.organisation].filter(Boolean).join(", "),
      meta: [e.kind, [ym(e.start), e.end ? ym(e.end) : e.start ? "Present" : ""].filter(Boolean).join(" to ")].filter(Boolean).join(" · "),
      lines: e.details.split("\n").map((l) => l.replace(/^[-•*]\s*/, "").trim()).filter(Boolean),
    }));
  const experience: CvEntry[] = mockStore
    .getActiveProjects()
    .filter((p) => p.earnerId === user.id)
    .map((p) => ({
      title: `${p.role}, ${p.businessName}`,
      meta: `Freelance · ${p.status === "completed" ? monthYear(p.deadline) : "In progress"}`,
      lines: [
        `${p.status === "completed" ? "Delivered" : "Delivering"} "${p.projectTitle}" across ${p.milestones.length} milestone${p.milestones.length === 1 ? "" : "s"}.`,
        ...(p.clientFeedback ? [`Client feedback: "${p.clientFeedback}"`] : []),
      ],
    }));
  experience.unshift(...typed);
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
    meta: [monthYear(p.completionDate), p.projectUrl, p.githubUrl].filter((x, i) => (i === 0 ? x : isLink(x))).join(" · "),
    lines: [
      p.description,
      p.keyOutcomes && `Outcome: ${p.keyOutcomes}`,
      unique([...p.toolsUsed, ...p.skillsUsed]).length > 0 && `Tools and skills: ${unique([...p.toolsUsed, ...p.skillsUsed]).join(", ")}`,
    ].filter(Boolean) as string[],
  }));

  for (const e of entriesBy(user.id).filter((x) => !x.id.startsWith("port:"))) {
    projects.push({
      title: e.title,
      meta: [monthYear(e.createdAt), isLink(e.url) ? e.url : ""].filter(Boolean).join(" · "),
      lines: [e.summary, e.tags.length ? `Tools and skills: ${unique(e.tags).join(", ")}` : ""].filter(Boolean),
    });
  }

  const certifications: CvEntry[] = getCertificates(user.id).map((c) => ({
    title: `${TRACK_LABEL[c.track]} certificate, DokkhoNagorik`,
    meta: `${monthLabel(c.month)} · assessed score ${c.rating}/10`,
    lines: [`Verify: ${origin}${verifyPath({ ...c, name: user.name })}`],
  }));

  // Survey answers become CV wording. Self-taught has no formal entry, so it stays off.
  const EDUCATION: Record<string, string> = {
    "High School": "SSC / HSC",
    "Bachelor's Student": "Bachelor's degree (in progress)",
    "Fresh Graduate": "Bachelor's degree",
    "Master's / Postgraduate": "Master's degree",
  };
  const degree = EDUCATION[learner?.educationLevel?.trim() ?? ""];
  // What the person typed wins; the survey answer is only a fallback.
  const education: CvEntry[] = details.education.length
    ? [...details.education]
        .sort((a, b) => (b.end || "9999").localeCompare(a.end || "9999"))
        .map((e) => ({
          title: [e.degree, e.field].filter(Boolean).join(", ") || e.institution,
          meta: [
            e.degree || e.field ? e.institution : "",
            e.start || e.end ? `${e.start || "?"} to ${e.end || "present"}` : "",
          ]
            .filter(Boolean)
            .join(" · ") || undefined,
          lines: e.result ? [`Result: ${e.result}`] : [],
        }))
    : degree
      ? [{ title: degree, meta: learner?.occupation?.trim() || undefined, lines: [] }]
      : [];

  const languages = details.languages.map((l) => `${l.name} (${l.level.toLowerCase()})`);

  const achievements = getBadges(user.id)
    .filter((b) => b.earned && CV_BADGES.has(b.id))
    .map((b) => `${b.description} on DokkhoNagorik`);

  return { name: user.name, headline, contact: contact.filter(Boolean), summary, skills, experience, projects, certifications, education, languages, achievements };
}

/** Plain-text CV: the most ATS-safe format there is. */
export function cvToText(cv: CvData): string {
  const out: string[] = [cv.name.toUpperCase(), cv.headline, cv.contact.filter(Boolean).join(" | "), ""];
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
  section("Languages", [cv.languages.join(", ")].filter(Boolean));
  section("Achievements", cv.achievements.map((a) => `- ${a}`));
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}
