// Adds new long films from both YouTube channels to src/data/films.json and refreshes the clips.
// Heats and live days are left out, and so are the ids in "hidden". Existing films are never touched, so titles can be edited by hand.
import { readFile, writeFile } from "node:fs/promises";

const FILE = new URL("../src/data/films.json", import.meta.url);
const CONTENT = new URL("../src/data/content.ts", import.meta.url);
const channels = { lorenzo: "9Ub4RZSYZ3b4_pTrdYtK3A", leonardo: "qWpcWZ7HObL7lRMVi-rkXg" };
const SKIP = /\b(round|heat|semi|day \d|video entry|live)\b/i;
const NAMES = /^(lorenzo|leonardo|leo|casati|brothers|and|&|\/|\\|,|\s)+$/i;
const PROPER = Object.fromEntries(
  "Red Bull King Air GKA Cape Town Africa Cold Hawaii Megaloop Lorenzo Leonardo Casati Capital.com Harlem Tarifa Tenerife Mauritius Brazil Atlantic I"
    .split(" ").map((w) => [w.toLowerCase(), w]),
);

const get = async (url) => {
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0", Cookie: "SOCS=CAI" } });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  return res.text();
};
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const pick = (s, re) => s.match(re)?.[1] ?? "";

const feed = async (prefix, id) =>
  [...(await get(`https://www.youtube.com/feeds/videos.xml?playlist_id=${prefix}${id}`)).matchAll(/<entry>[\s\S]*?<\/entry>/g)].map(([e]) => ({
    id: pick(e, /<yt:videoId>(.*?)</),
    date: pick(e, /<published>(.{10})/),
    title: decode(pick(e, /<title>(.*?)<\/title>/)),
    views: Number(pick(e, /views="(\d+)"/)),
  }));

const tidy = (raw) => {
  const parts = raw.split(/\s[-–—|]\s?|\s?[-–—|]\s/).map((p) => p.replace(/\s+/g, " ").replace(/^[ .!-]+|[ .!-]+$/g, ""));
  let t = parts.find((p) => p && !NAMES.test(p) && !/W\.?O\.?L|v ?log/i.test(p)) ?? raw;
  if ((t.match(/[A-Z]/g) ?? []).length > (t.match(/[a-z]/g) ?? []).length)
    t = t.split(" ").map((w) => PROPER[w.toLowerCase()] ?? w.toLowerCase()).join(" ");
  return t[0].toUpperCase() + t.slice(1);
};
const duration = async (id) => {
  const s = Number(pick(await get(`https://www.youtube.com/watch?v=${id}`).catch(() => ""), /"lengthSeconds":"(\d+)"/));
  return s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` : "";
};
const short = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${Math.round(n / 1e3)}K` : String(n));

const data = JSON.parse(await readFile(FILE, "utf8").catch(() => '{"hidden":[],"films":[],"shorts":[]}'));
const listed = (await readFile(CONTENT, "utf8")) + JSON.stringify(data);
// Results and press have one home, lorenzocasati.com: copy them so the two sites always say the same.
for (const [from, to] of [["results", "lorenzo-results"], ["press", "press"]]) {
  const text = await get(`https://raw.githubusercontent.com/naick1994/lorenzo-casati/main/src/${from}.json`);
  if (Object.keys(JSON.parse(text)).length) await writeFile(new URL(`../src/data/${to}.json`, import.meta.url), text);
}

const clips = {};
for (const [rider, id] of Object.entries(channels)) {
  for (const v of await feed("UULF", id)) {
    if (listed.includes(v.id) || SKIP.test(v.title)) continue;
    const both = /brothers|lorenzo[\s\S]*leonardo|leonardo[\s\S]*lorenzo/i.test(v.title);
    const film = { id: v.id, date: v.date, title: tidy(v.title), tag: v.date.slice(0, 4), rider: both ? "brothers" : rider, duration: await duration(v.id) };
    data.films.push(film);
    console.log("+", film.date, film.rider, film.title, film.duration);
  }
  clips[rider] = (await feed("UUSH", id)).sort((a, b) => b.views - a.views).slice(0, 4).map((v) => ({ id: v.id, rider, views: short(v.views) }));
}
data.films.sort((a, b) => b.date.localeCompare(a.date));
if (clips.lorenzo.length === 4 && clips.leonardo.length === 4) data.shorts = clips.leonardo.flatMap((c, i) => [c, clips.lorenzo[i]]);
await writeFile(FILE, JSON.stringify(data, null, 2) + "\n");
