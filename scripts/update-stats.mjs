// Refreshes public/stats.json with public YouTube channel numbers.
// Runs weekly in the deploy workflow. On any failure it keeps the previous
// values, so a YouTube hiccup never breaks the build or blanks the section.
import { readFile, writeFile } from "node:fs/promises";

const OUT = new URL("../public/stats.json", import.meta.url);
const channels = {
  lorenzo: "UC9Ub4RZSYZ3b4_pTrdYtK3A",
  leonardo: "UCqWpcWZ7HObL7lRMVi-rkXg",
};
const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36";

const toNumber = (s) => {
  if (!s) return null;
  const m = String(s).replace(/,/g, "").match(/([\d.]+)\s*([KMB])?/i);
  if (!m) return null;
  const mult = { K: 1e3, M: 1e6, B: 1e9 }[(m[2] || "").toUpperCase()] || 1;
  return Math.round(parseFloat(m[1]) * mult);
};

async function channelStats(id) {
  const res = await fetch(`https://www.youtube.com/channel/${id}/about`, {
    headers: { "User-Agent": UA, "Accept-Language": "en-US,en;q=0.9", Cookie: "CONSENT=YES+1" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();
  const block = html.match(/"aboutChannelViewModel":\{([\s\S]{0,4000})/)?.[1] ?? "";
  const pick = (k) => block.match(new RegExp(`"${k}":"([^"]*)"`))?.[1];
  const views = toNumber(pick("viewCountText"));
  const subscribers = toNumber(pick("subscriberCountText"));
  const videos = toNumber(pick("videoCountText"));
  if (!views || !subscribers) throw new Error("stats not found in page");
  return { views, subscribers, videos };
}

const tiktokHandles = { lorenzo: "lorenzo__casati", leonardo: "leonardo_casati" };

async function tiktokStats(handle) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(`https://www.tiktok.com/@${handle}`, {
      headers: { "User-Agent": UA, "Accept-Language": "en-US,en;q=0.9" },
    });
    const html = await res.text();
    const raw = html.match(/<script id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>([\s\S]*?)<\/script>/)?.[1];
    const stats = raw && JSON.parse(raw)?.__DEFAULT_SCOPE__?.["webapp.user-detail"]?.userInfo?.stats;
    if (stats?.followerCount) {
      return { followers: stats.followerCount, likes: stats.heartCount ?? stats.heart, videos: stats.videoCount };
    }
    await new Promise((r) => setTimeout(r, 4000 * (attempt + 1)));
  }
  throw new Error("blocked or not found");
}

let previous = {};
try {
  previous = JSON.parse(await readFile(OUT, "utf8"));
} catch {}

const youtube = {};
let changed = false;
for (const [name, id] of Object.entries(channels)) {
  try {
    youtube[name] = await channelStats(id);
    changed = true;
    console.log(name, youtube[name]);
  } catch (e) {
    console.warn(`[stats] ${name}: ${e.message}. Keeping previous values.`);
    youtube[name] = previous.youtube?.[name] ?? null;
  }
}

const tiktok = {};
for (const [name, handle] of Object.entries(tiktokHandles)) {
  try {
    tiktok[name] = await tiktokStats(handle);
    changed = true;
    console.log("tiktok", name, tiktok[name]);
  } catch (e) {
    console.warn(`[stats] tiktok ${name}: ${e.message}. Keeping previous values.`);
    tiktok[name] = previous.tiktok?.[name] ?? null;
  }
}

// Instagram: official Graph API "business discovery". Needs IG_TOKEN (a
// non-expiring System User token) and IG_USER_ID (any Instagram professional
// account linked to a Facebook Page) as GitHub secrets. Without them, or on
// error, previous values are kept.
const instagramHandles = { lorenzo: "lorenzo__casati", leonardo: "casatileonardo" };
const instagram = {};
for (const [name, handle] of Object.entries(instagramHandles)) {
  const { IG_TOKEN, IG_USER_ID } = process.env;
  try {
    if (!IG_TOKEN || !IG_USER_ID) throw new Error("IG_TOKEN / IG_USER_ID not set");
    const fields = `business_discovery.username(${handle}){followers_count,media_count}`;
    const url = `https://graph.facebook.com/v21.0/${IG_USER_ID}?fields=${encodeURIComponent(fields)}&access_token=${IG_TOKEN}`;
    const json = await (await fetch(url)).json();
    const bd = json.business_discovery;
    if (!bd?.followers_count) throw new Error(json.error?.message || "no data");
    instagram[name] = { followers: bd.followers_count, posts: bd.media_count };
    changed = true;
    console.log("instagram", name, instagram[name]);
  } catch (e) {
    console.warn(`[stats] instagram ${name}: ${e.message}. Keeping previous values.`);
    instagram[name] = previous.instagram?.[name] ?? null;
  }
}

if (!changed) {
  console.warn("[stats] nothing refreshed, leaving stats.json untouched");
  process.exit(0);
}

const sum = (obj, key) => Object.values(obj).reduce((a, c) => a + (c?.[key] || 0), 0);
const data = {
  updatedAt: new Date().toISOString(),
  youtube,
  tiktok,
  instagram,
  totals: {
    youtubeViews: sum(youtube, "views"),
    youtubeSubscribers: sum(youtube, "subscribers"),
    videos: sum(youtube, "videos"),
    tiktokFollowers: sum(tiktok, "followers"),
    tiktokLikes: sum(tiktok, "likes"),
    instagramFollowers: sum(instagram, "followers"),
  },
};
data.totals.followers = data.totals.youtubeSubscribers + data.totals.tiktokFollowers + data.totals.instagramFollowers;
await writeFile(OUT, JSON.stringify(data, null, 2) + "\n");
console.log("[stats] written", data.totals);
