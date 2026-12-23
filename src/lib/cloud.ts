"use client";

// Real accounts on Supabase. When NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set,
// people can sign up with email and password, their progress is saved to the database and follows
// them to any device, and their public profile and CV can be opened by anyone. Without the keys the
// site runs exactly as before: demo accounts, saved in this browser.
//
// The pages keep reading the same local store; this module loads a person's data into it when they
// sign in and saves it back whenever it changes (see CloudSync).

import { createClient, type SupabaseClient, type User as AuthUser } from "@supabase/supabase-js";
import type { User } from "@/types";
import {
  exportUserSlices,
  importUserSlices,
  mockStore,
  removeUserSlices,
  type UserSlices,
} from "@/lib/mockStore";
import { exportEngagement, getPoints, importEngagement, topicsDone, type EngagementSlice, type RealLearner } from "@/lib/engagement";
import { fieldOf } from "@/lib/field";
import { exportAi, importAi, removeAi, type AiSlice } from "@/lib/coach";
import { exportShowcase, importShowcase, type ShowcaseSlice } from "@/lib/showcase";

const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY_ = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const cloudEnabled = Boolean(URL_ && KEY_);

let client: SupabaseClient | null = null;
export function cloud(): SupabaseClient | null {
  if (!cloudEnabled || typeof window === "undefined") return null;
  client ??= createClient(URL_!, KEY_!, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: "dn-auth" },
  });
  return client;
}

export const isDemoEmail = (email: string) => email.trim().toLowerCase().endsWith("@dokkhonagorik.demo");

// ---------------------------------------------------------------------------
// Handles
// ---------------------------------------------------------------------------

export function suggestHandle(name: string) {
  const base = name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 32);
  return base.length >= 3 ? base : base ? `${base}-dn` : "";
}

export const HANDLE_RULE = /^[a-z0-9][a-z0-9-]{2,39}$/;

export async function handleIsFree(handle: string): Promise<boolean> {
  const db = cloud();
  if (!db || !HANDLE_RULE.test(handle)) return false;
  const { data, error } = await db.rpc("handle_is_free", { h: handle });
  if (error) throw error;
  return Boolean(data);
}

// ---------------------------------------------------------------------------
// What is saved
// ---------------------------------------------------------------------------

type PrivateState = {
  v: 1;
  slices: UserSlices;
  engagement: EngagementSlice;
  showcase: ShowcaseSlice;
  roadmapProgress: Record<string, string>;
  /** Career coach chat and AI plan. Private: never part of the public bundle. */
  ai?: AiSlice;
};
export type PublicBundle = {
  v: 1;
  slices: UserSlices;
  engagement: EngagementSlice;
  showcase: ShowcaseSlice;
  topicsDone: number;
};

const PROGRESS_PREFIX = "dn-roadmap:";

function readProgress(): Record<string, string> {
  const out: Record<string, string> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k?.startsWith(PROGRESS_PREFIX)) out[k] = localStorage.getItem(k) ?? "{}";
  }
  return out;
}
function writeProgress(p: Record<string, string>) {
  for (const k of Object.keys(readProgress())) localStorage.removeItem(k);
  for (const [k, v] of Object.entries(p)) if (k.startsWith(PROGRESS_PREFIX)) localStorage.setItem(k, v);
  window.dispatchEvent(new Event("dn-roadmap-progress"));
}

function buildPrivate(user: User): PrivateState | null {
  const slices = exportUserSlices(user.id, "private");
  if (!slices) return null;
  return {
    v: 1,
    slices,
    engagement: exportEngagement(user.id, "private"),
    showcase: exportShowcase(user.id, user.name),
    roadmapProgress: readProgress(),
    ai: exportAi(user.id),
  };
}

function buildPublic(user: User): PublicBundle | null {
  const slices = exportUserSlices(user.id, "public");
  if (!slices) return null;
  const sc = exportShowcase(user.id, user.name);
  return {
    v: 1,
    slices,
    engagement: exportEngagement(user.id, "public"),
    showcase: { entries: sc.entries, votes: [], joined: [], comments: {} },
    topicsDone: topicsDone(user.id) - (mockStore.getRoadmap(user.id)?.phases.reduce((c, p) => c + p.tasks.filter((t) => t.completed).length, 0) ?? 0),
  };
}

// ---------------------------------------------------------------------------
// Saving
// ---------------------------------------------------------------------------

export type SaveStatus = "idle" | "saving" | "saved" | "error";
let status: SaveStatus = "idle";
const STATUS_EVENT = "dn-cloud-status";
function setStatus(s: SaveStatus) {
  status = s;
  window.dispatchEvent(new Event(STATUS_EVENT));
}
export const saveStatus = () => status;
export function subscribeSaveStatus(cb: () => void) {
  window.addEventListener(STATUS_EVENT, cb);
  return () => window.removeEventListener(STATUS_EVENT, cb);
}

/** Save the signed-in person's data: the private copy, and the public profile for learners and earners. */
export async function pushNow(): Promise<boolean> {
  const db = cloud();
  const user = mockStore.getCurrentUser();
  if (!db || !user?.cloud) return false;
  const priv = buildPrivate(user);
  if (!priv) return false;
  setStatus("saving");
  try {
    const { error } = await db.from("user_state").upsert({ user_id: user.id, data: priv, updated_at: new Date().toISOString() });
    if (error) throw error;
    if (user.handle && (user.role === "learner" || user.role === "earner")) {
      const pub = buildPublic(user);
      if (pub) {
        const track = fieldOf(mockStore.getLearnerProfile(user.id)).slug;
        const { error: e2 } = await db.from("public_profiles").upsert({
          user_id: user.id,
          handle: user.handle,
          name: user.name.slice(0, 80),
          bundle: pub,
          points: Math.round(getPoints(user.id)),
          track,
          updated_at: new Date().toISOString(),
        });
        if (e2) throw e2;
      }
    }
    setStatus("saved");
    return true;
  } catch (e) {
    console.error("Saving to the database failed", e);
    setStatus("error");
    return false;
  }
}

// ---------------------------------------------------------------------------
// Signing in and out
// ---------------------------------------------------------------------------

function loadPrivate(state: PrivateState) {
  importUserSlices(state.slices);
  importEngagement(state.slices.user.id, state.engagement);
  importShowcase(state.slices.user.id, state.showcase);
  writeProgress(state.roadmapProgress ?? {});
  importAi(state.slices.user.id, state.ai);
}

/** After Supabase says who this is: load their saved data, or start a new account from their sign-up details. */
export async function finishSignIn(auth: AuthUser): Promise<User> {
  const db = cloud()!;
  const { data, error } = await db.from("user_state").select("data").eq("user_id", auth.id).maybeSingle();
  if (error) throw error;

  if (data?.data) {
    const state = data.data as PrivateState;
    const user: User = { ...state.slices.user, id: auth.id, email: auth.email ?? state.slices.user.email, cloud: true };
    loadPrivate({ ...state, slices: { ...state.slices, user } });
    mockStore.setCurrentUser(user);
    return user;
  }

  // First sign-in: build the account from what they entered when signing up.
  const meta = (auth.user_metadata ?? {}) as { name?: string; full_name?: string; role?: User["role"]; country?: string; handle?: string };
  const role: User["role"] = meta.role === "earner" || meta.role === "business" ? meta.role : "learner";
  let handle = meta.handle && HANDLE_RULE.test(meta.handle) ? meta.handle : suggestHandle(meta.name ?? meta.full_name ?? auth.email?.split("@")[0] ?? "");
  if (!(await handleIsFree(handle).catch(() => false))) handle = `${handle.slice(0, 33)}-${Math.floor(1000 + Math.random() * 9000)}`;
  const user: User = {
    id: auth.id,
    name: meta.name?.trim() || meta.full_name?.trim() || auth.email?.split("@")[0] || "New learner",
    email: auth.email ?? "",
    country: meta.country || "Bangladesh",
    role,
    handle,
    cloud: true,
    hasLearnerProfile: false,
    hasEarnerProfile: false,
    createdAt: new Date().toISOString(),
  };
  // Start clean on this device: no progress left from a demo account.
  writeProgress({});
  importUserSlices({ user });
  mockStore.setCurrentUser(user);
  await pushNow();
  return user;
}

export type SignUpInput = { name: string; email: string; password: string; role: User["role"]; country: string; handle: string };

export async function signUp(input: SignUpInput): Promise<{ user: User } | { checkEmail: true }> {
  const db = cloud()!;
  const { data, error } = await db.auth.signUp({
    email: input.email.trim(),
    password: input.password,
    options: {
      data: { name: input.name.trim(), role: input.role, country: input.country, handle: input.handle },
      emailRedirectTo: `${window.location.origin}/login?confirmed=1`,
    },
  });
  if (error) throw error;
  if (data.session && data.user) return { user: await finishSignIn(data.user) };
  return { checkEmail: true };
}

export async function signIn(email: string, password: string): Promise<User> {
  const db = cloud()!;
  const { data, error } = await db.auth.signInWithPassword({ email: email.trim(), password });
  if (error) throw error;
  return finishSignIn(data.user);
}

/** Is Google sign-in switched on in Supabase? Read from its public settings, so no deploy is needed. */
export async function googleReady(): Promise<boolean> {
  if (!cloudEnabled) return false;
  try {
    const res = await fetch(`${URL_}/auth/v1/settings`, { headers: { apikey: KEY_! } });
    return Boolean(((await res.json()) as { external?: { google?: boolean } }).external?.google);
  } catch {
    return false;
  }
}

/** Leaves for Google. It comes back to /login, where CloudSync loads or creates the account. */
export async function signInWithGoogle(next: string | null) {
  const back = new URLSearchParams({ google: "1", ...(next ? { next } : {}) });
  const { error } = await cloud()!.auth.signInWithOAuth({
    provider: "google",
    // Always ask which account: many people here share a computer.
    options: { redirectTo: `${window.location.origin}/login?${back}`, queryParams: { prompt: "select_account" } },
  });
  if (error) throw error;
}

export async function sendPasswordReset(email: string) {
  const db = cloud()!;
  const { error } = await db.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` });
  if (error) throw error;
}

export async function setNewPassword(password: string) {
  const db = cloud()!;
  const { error } = await db.auth.updateUser({ password });
  if (error) throw error;
}

/** Remove a real account's data from this device. */
export function forgetLocally(userId: string) {
  removeUserSlices(userId);
  importEngagement(userId, null);
  importShowcase(userId, null);
  removeAi(userId);
  writeProgress({});
  mockStore.clearCurrentUser();
}

export async function signOut(): Promise<void> {
  const user = mockStore.getCurrentUser();
  if (user?.cloud) {
    await pushNow();
    forgetLocally(user.id);
  }
  await cloud()?.auth.signOut();
}

// ---------------------------------------------------------------------------
// Other people's public profiles and the real ranking
// ---------------------------------------------------------------------------

/** Load someone's public profile into this browser so the profile and CV pages can show it. */
export async function loadPublicProfile(handle: string): Promise<boolean> {
  const db = cloud();
  if (!db || !HANDLE_RULE.test(handle)) return false;
  const { data, error } = await db.from("public_profiles").select("bundle").eq("handle", handle).maybeSingle();
  if (error || !data?.bundle) return false;
  const b = data.bundle as PublicBundle;
  const me = mockStore.getCurrentUser();
  if (me?.id === b.slices.user.id) return true; // it's you: your own data is already here
  const user: User = { ...b.slices.user, remote: true, cloud: false, remoteTopicsDone: Math.max(0, b.topicsDone || 0) };
  importUserSlices({ ...b.slices, user });
  importEngagement(user.id, b.engagement);
  importShowcase(user.id, { entries: b.showcase?.entries ?? [], votes: [], joined: [], comments: {} });
  return true;
}

/** Learners with real accounts, highest points first. City and learning days come from their public bundle. */
export async function realRanking(limit = 100): Promise<RealLearner[]> {
  const db = cloud();
  if (!db) return [];
  const { data, error } = await db
    .from("public_profiles")
    .select("user_id, name, handle, points, track, city:bundle->engagement->details->>city, activity:bundle->engagement->activity")
    .order("points", { ascending: false })
    .limit(limit);
  if (error || !data) return [];
  return data.map((r) => ({
    id: String(r.user_id),
    name: String(r.name),
    handle: String(r.handle),
    points: Number(r.points) || 0,
    field: (r.track as string | null) ?? null,
    city: typeof r.city === "string" ? r.city : "",
    activity: Array.isArray(r.activity) ? (r.activity as unknown[]).filter((d): d is string => typeof d === "string") : [],
  }));
}
