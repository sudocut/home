/**
 * The lab's three research tracks (founder decision, 2026-12). The keys index `tracks.*` in
 * messages/ and double as the in-page anchors on /research, so the home page's
 * entry points and the research sections cannot drift apart.
 */
export const TRACKS = ["editing", "motion", "generation"] as const;
export type Track = (typeof TRACKS)[number];

/**
 * One /work entry. Read straight off the message catalogue as data — t() returns
 * strings only — the same way the old pricing table read its tiers.
 */
export type WorkEntry = { track: string; name: string; finding: string };

/** The external surfaces the site points at. Hostnames, not copy. */
export const WEB_ACCOUNT_URL = "https://www.sudo-cut.com/account";
export const API_DOCS_URL = "https://api.sudo-cut.com/docs";
export const API_OPENAPI_URL = "https://api.sudo-cut.com/openapi.json";
