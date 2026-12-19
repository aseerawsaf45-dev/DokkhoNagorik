import type { User } from "@/types";

/** Public profile handle: the chosen handle for real accounts, the email name for demo accounts. */
export const handleFor = (u: Pick<User, "email" | "handle">) => (u.handle ?? u.email.split("@")[0]).toLowerCase();
