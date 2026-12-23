// One account, several roles (like Upwork's freelancer and client sides).
// A person can learn, take paid work and hire with the same sign-in, and switch between them.
import type { Role, User } from "@/types";

export type SwitchableRole = Exclude<Role, "admin">;

export const ROLE_INFO: Record<SwitchableRole, { label: string; blurb: string; dashboard: string; setup: string }> = {
  learner: { label: "Learner", blurb: "Learn skills, follow your roadmap", dashboard: "/learner", setup: "/onboarding/learner" },
  earner: { label: "Earner", blurb: "Find paid projects, get hired", dashboard: "/earner", setup: "/onboarding/earner" },
  business: { label: "Business", blurb: "Post projects, hire talent", dashboard: "/business", setup: "/onboarding/business" },
};

export const SWITCHABLE: SwitchableRole[] = ["learner", "earner", "business"];

/** Has this account finished setting up the role? */
export function roleReady(user: User, role: Role): boolean {
  if (role === "learner") return Boolean(user.hasLearnerProfile);
  if (role === "earner") return Boolean(user.hasEarnerProfile);
  if (role === "business") return Boolean(user.hasBusinessProfile);
  return user.role === "admin";
}

/** Where this account should land: its dashboard, or the setup form if the active role isn't set up yet. */
export function homeFor(user: User): string {
  if (user.role === "admin") return "/admin";
  const info = ROLE_INFO[user.role];
  // Demo accounts come with their profiles already made.
  if (!user.cloud) return info.dashboard;
  // Paid work and hiring aren't open yet, so every real account starts on the learning side.
  return roleReady(user, "learner") ? ROLE_INFO.learner.dashboard : ROLE_INFO.learner.setup;
}

/** The dashboard a path belongs to, if any. */
export function roleOfPath(pathname: string): Role | null {
  const first = pathname.split("/")[1];
  return first === "learner" || first === "earner" || first === "business" || first === "admin" ? first : null;
}

/** Only allow redirects to our own pages. */
export function safeNext(next: string | null): string | null {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : null;
}
