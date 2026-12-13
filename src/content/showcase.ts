import { CHANNELS } from "@/content/channels";
import data from "@/content/showcase.json";

/**
 * The numbers, channels and videos the home page shows off, as a dated snapshot.
 *
 * Every number here was copied by `node tools/snapshot-channels.mjs` from a
 * source we do not control the rounding of — the platforms' own statistics for
 * our channels, and YouTube's public pages for partner channels and videos — on
 * `data.takenAt`. The page prints that date. Re-run the tool to refresh; never
 * hand-edit showcase.json, because a hand-typed number has no source.
 *
 * WHAT IS OURS AND WHAT IS NOT. `own` is channels the lab runs: its totals are
 * our numbers. `partners` are channels our editing line works on: each one's
 * subscribers and views are that channel's, not ours, and the page never adds
 * their views into a figure of ours.
 */
export const SHOWCASE = data;

export type OwnBrand = (typeof data.own.brands)[number];
export type PartnerChannel = (typeof data.partners)[number] & { art?: string };
export type ShowcaseVideo = (typeof data.videos)[number];

/** Partners with the cleared profile art from channels.ts, where there is one. */
export const PARTNERS: PartnerChannel[] = data.partners.map((partner) => {
  const art = CHANNELS.find((channel) => channel.handle === partner.handle)?.art;
  return art ? { ...partner, art } : partner;
});

export const combinedSubscribers = data.partners.reduce((sum, p) => sum + (p.subscribers ?? 0), 0);

export function compact(locale: string, value: number): string {
  const fmt = (digits: number) =>
    new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: digits }).format(
      value,
    );
  // One decimal while the leading figure is small (10.5M, 97.5만); none once it
  // has three or more digits, where a decimal is noise (976K, 1054만).
  const lead = fmt(1).match(/\d+/)?.[0] ?? "";
  return lead.length >= 3 ? fmt(0) : fmt(1);
}
