// Site-wide contact details. Set NEXT_PUBLIC_CONTACT_EMAIL in .env.local once the team has a working
// inbox; until then no email address is shown, so the site never links to an address nobody reads.

export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null;
