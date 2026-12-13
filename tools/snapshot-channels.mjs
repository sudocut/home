#!/usr/bin/env node
/**
 * snapshot-channels.mjs — refresh the numbers, avatars and video thumbnails the
 * home page shows.
 *
 *   node tools/snapshot-channels.mjs --showcase <url of the showcase data.json>
 *
 * WHY A SNAPSHOT AND NOT A LIVE FETCH
 * The site is statically prerendered and promises (Privacy Policy §1) that it
 * runs no third-party trackers. Fetching YouTube images or a stats endpoint from
 * the visitor's browser would send every visitor's IP to those hosts. So the
 * numbers are copied into src/content/showcase.json with the date they were
 * taken, and the pictures into public/showcase/, and the page says "as of".
 * Re-run this and commit to update them.
 *
 * The showcase URL is an argument, not a constant: it is a private dashboard
 * host and this repository is public.
 *
 * SOURCES
 *   - Our own channels: the showcase's data.json — the platforms' own
 *     statistics, collected hourly.
 *   - Partner channels: each channel's public YouTube "about" page (subscriber
 *     count as YouTube rounds it, total views, video count).
 *   - Videos: each featured channel's public YouTube RSS feed (latest 15 uploads
 *     with their view counts); the most-viewed of those are featured.
 *
 * Partner profile pictures are NOT fetched here. They go through the clearance
 * pipeline in tools/build-channel-art.mjs; a channel without cleared art shows a
 * monogram.
 */
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const ROOT = process.cwd();
const OUT_JSON = join(ROOT, "src/content/showcase.json");
const BRAND_DIR = join(ROOT, "public/showcase/brands");
const VIDEO_DIR = join(ROOT, "public/showcase/videos");
const UA = { "User-Agent": "Mozilla/5.0", "Accept-Language": "en-US,en;q=0.9" };

/** Channels whose recent uploads are featured, and how many from each. */
const VIDEO_CHANNELS = [
  { handle: "egg100sekai", take: 4 },
  { handle: "opegg-egg", take: 4 },
  { handle: "sudoremove", take: 3 },
];

const LANG = { 日本語: "ja", 한국어: "ko", English: "en" };

function arg(name) {
  const i = process.argv.indexOf(`--${name}`);
  return i === -1 ? undefined : process.argv[i + 1];
}

async function get(url, as = "text") {
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return as === "bytes" ? Buffer.from(await res.arrayBuffer()) : res.text();
}

function find(node, key, out = []) {
  if (Array.isArray(node)) for (const v of node) find(v, key, out);
  else if (node && typeof node === "object") {
    if (key in node) out.push(node[key]);
    for (const v of Object.values(node)) find(v, key, out);
  }
  return out;
}

/** "771K subscribers" → 771000, as YouTube rounds it. */
function parseCount(text) {
  const m = /([\d.,]+)\s*([KMB]?)/i.exec(text ?? "");
  if (!m) return null;
  const n = Number.parseFloat(m[1].replaceAll(",", ""));
  const mult = { "": 1, K: 1e3, M: 1e6, B: 1e9 }[m[2].toUpperCase()];
  return Math.round(n * mult);
}

const unescape = (s) =>
  s
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");

async function youtubeChannel(handle) {
  const html = await get(`https://www.youtube.com/@${encodeURIComponent(handle)}/about`);
  const json = /var ytInitialData = (\{.*?\});<\/script>/s.exec(html)?.[1];
  if (!json) throw new Error(`no channel data for @${handle}`);
  const data = JSON.parse(json);
  const meta = data.metadata?.channelMetadataRenderer ?? {};
  const about = find(data, "aboutChannelViewModel")[0] ?? {};
  return {
    handle,
    id: meta.externalId,
    name: meta.title,
    subscribers: parseCount(about.subscriberCountText),
    views: parseCount(about.viewCountText),
    videos: parseCount(about.videoCountText),
  };
}

async function recentVideos(channel) {
  const xml = await get(`https://www.youtube.com/feeds/videos.xml?channel_id=${channel.id}`);
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
    id: /<yt:videoId>([^<]+)/.exec(e)[1],
    title: unescape(/<title>([^<]*)/.exec(e)[1]),
    published: /<published>([^<]+)/.exec(e)[1].slice(0, 10),
    views: Number(/<media:statistics views="(\d+)"/.exec(e)?.[1] ?? 0),
    channel: channel.handle,
  }));
}

async function thumbnail(id) {
  for (const name of ["maxresdefault", "sddefault", "hqdefault"]) {
    try {
      const bytes = await get(`https://i.ytimg.com/vi/${id}/${name}.jpg`, "bytes");
      // sd/hq carry letterbox bars; cover-crop to 16:9 removes them.
      return await sharp(bytes)
        .resize(560, 315, { fit: "cover" })
        .webp({ quality: 80, effort: 6 })
        .toBuffer();
    } catch {}
  }
  throw new Error(`no thumbnail for ${id}`);
}

async function clean(dir) {
  await mkdir(dir, { recursive: true });
  for (const f of await readdir(dir)) await rm(join(dir, f));
}

export async function main() {
  const showcaseUrl = arg("showcase");
  if (!showcaseUrl) throw new Error("Usage: node tools/snapshot-channels.mjs --showcase <data.json url>");
  const base = new URL(".", showcaseUrl);
  const sc = JSON.parse(await get(showcaseUrl));

  await clean(BRAND_DIR);
  const brands = [];
  for (const b of sc.brands) {
    const accounts = b.accounts.map((a) => ({
      platform: a.platform,
      handle: a.handle,
      url: a.url,
      followers: a.followers ?? 0,
      views30: (a.vseries ?? []).reduce((s, v) => s + (v ?? 0), 0),
    }));
    const avatar = await sharp(await get(new URL(b.avatar, base).href, "bytes"))
      .resize(256, 256, { fit: "cover" })
      .webp({ quality: 85, effort: 6 })
      .toBuffer();
    await writeFile(join(BRAND_DIR, `${b.slug}.webp`), avatar);
    const main = [...accounts].sort((x, y) => y.followers - x.followers)[0];
    brands.push({
      slug: b.slug,
      name: b.name,
      lang: LANG[b.lang] ?? b.lang,
      url: main.url,
      platform: main.platform,
      platforms: [...new Set(accounts.map((a) => a.platform))],
      followers: accounts.reduce((s, a) => s + a.followers, 0),
      views30: accounts.reduce((s, a) => s + a.views30, 0),
    });
  }
  brands.sort((x, y) => y.views30 - x.views30);

  const views = sc.views_daily.map((v) => v ?? 0);
  const best = views.indexOf(Math.max(...views));
  const own = {
    asOf: sc.generated,
    tz: sc.tz,
    viewsFrom: sc.view_dates[0],
    viewsTo: sc.view_dates.at(-1),
    views30: views.reduce((s, v) => s + v, 0),
    bestDay: { date: sc.view_dates[best], views: views[best] },
    followersFrom: { date: sc.days[0], followers: sc.followers_total[0] },
    followersTo: { date: sc.days.at(-1), followers: sc.followers_total.at(-1) },
    channelCount: sc.channel_count,
    brandCount: brands.length,
    languages: [...new Set(brands.map((b) => b.lang))],
    brands,
  };

  const { CHANNELS } = await import(pathToFileURL(join(ROOT, "src/content/channels.ts")).href);
  const partners = [];
  for (const c of CHANNELS) partners.push(await youtubeChannel(c.handle));

  await clean(VIDEO_DIR);
  const videos = [];
  for (const { handle, take } of VIDEO_CHANNELS) {
    const channel = partners.find((p) => p.handle === handle) ?? (await youtubeChannel(handle));
    const top = (await recentVideos(channel)).sort((a, b) => b.views - a.views).slice(0, take);
    for (const v of top) {
      await writeFile(join(VIDEO_DIR, `${v.id}.webp`), await thumbnail(v.id));
      videos.push({ ...v, channelName: channel.name });
    }
  }
  videos.sort((a, b) => b.views - a.views);

  const takenAt = new Date().toISOString().slice(0, 10);
  await writeFile(OUT_JSON, `${JSON.stringify({ takenAt, own, partners, videos }, null, 2)}\n`);
  console.log(
    `own: ${own.brandCount} brands, ${own.views30} views · partners: ${partners.length} · videos: ${videos.length}`,
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((e) => {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
  });
}
