import type { User } from "@/types";

/**
 * Sample accounts are made-up people for looking around the site. Everything that only works with
 * sample data (paid projects, payments, showcase votes, challenges, featured work) is shown to them
 * and to nobody else, so a real visitor never meets an invented person or a button that does nothing.
 */
export const isSample = (user: User | null | undefined): boolean => Boolean(user && !user.cloud && !user.remote);
