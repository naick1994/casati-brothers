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

if (!changed) {
  console.warn("[stats] nothing refreshed, leaving stats.json untouched");
  process.exit(0);
}

const all = Object.values(youtube).filter(Boolean);
const data = {
  updatedAt: new Date().toISOString(),
  youtube,
  totals: {
    youtubeViews: all.reduce((a, c) => a + c.views, 0),
    youtubeSubscribers: all.reduce((a, c) => a + c.subscribers, 0),
    videos: all.reduce((a, c) => a + (c.videos || 0), 0),
  },
};
await writeFile(OUT, JSON.stringify(data, null, 2) + "\n");
console.log("[stats] written", data.totals);
