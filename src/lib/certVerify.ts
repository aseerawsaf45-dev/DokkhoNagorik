// Certificate validation links.
//
// A certificate's details travel inside its link, with a checksum, so anyone can open the link and
// see whether the details were changed. This is a prototype: the checksum key ships with the site,
// so it shows honest mistakes and casual edits, not forgery. With a backend, the link would carry
// only the certificate ID and the page would look it up in the database.

import type { TrackKey } from "./questionBank";

export type CertPayload = {
  id: string;
  name: string;
  track: TrackKey;
  month: string; // YYYY-MM
  rating: number;
  issuedAt: string;
};

const KEY = "dokkhonagorik-cert-v1";

/** FNV-1a 32-bit, as 8 hex characters. */
function checksum(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}

function toBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(code: string): string {
  const bin = atob(code.replace(/-/g, "+").replace(/_/g, "/"));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}

export function encodeCert(c: CertPayload): string {
  const json = JSON.stringify([c.id, c.name, c.track, c.month, c.rating, c.issuedAt]);
  return `${toBase64Url(json)}.${checksum(KEY + json)}`;
}

export type VerifyResult = { status: "valid"; cert: CertPayload } | { status: "tampered" } | { status: "invalid" };

export function verifyCert(code: string): VerifyResult {
  const [body, sum] = decodeURIComponent(code).split(".");
  if (!body || !sum) return { status: "invalid" };
  try {
    const json = fromBase64Url(body);
    const [id, name, track, month, rating, issuedAt] = JSON.parse(json) as [string, string, TrackKey, string, number, string];
    if (typeof id !== "string" || typeof name !== "string") return { status: "invalid" };
    if (checksum(KEY + json) !== sum) return { status: "tampered" };
    return { status: "valid", cert: { id, name, track, month, rating, issuedAt } };
  } catch {
    return { status: "invalid" };
  }
}

export const verifyPath = (c: CertPayload) => `/verify/${encodeCert(c)}`;
