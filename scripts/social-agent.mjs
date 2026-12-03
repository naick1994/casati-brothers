// Weekly social agent. Runs on Nick's Mac (launchd), opens Instagram and TikTok
// in a dedicated Chrome profile that is logged in once, reads followers and the
// view counts shown on the reels / video grids, then publishes stats.json.
//
//   node scripts/social-agent.mjs --login   one-time: log in to Instagram (and TikTok)
//   node scripts/social-agent.mjs           weekly run (headless)
//   node scripts/social-agent.mjs --dry     read numbers, don't commit
import { chromium } from "playwright-core";
import { readFile, writeFile } from "node:fs/promises";
import { execSync } from "node:child_process";
import { homedir } from "node:os";
import { join } from "node:path";
import { computeTotals } from "./stats-totals.mjs";

const REPO = new URL("..", import.meta.url).pathname;
const OUT = join(REPO, "public/stats.json");
const PROFILE = join(homedir(), ".casati-stats-browser");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const REELS_TO_COUNT = 30;
const VIDEOS_TO_COUNT = 30;

const riders = {
  lorenzo: { ig: "lorenzo__casati", tt: "lorenzo__casati" },
  leonardo: { ig: "casatileonardo", tt: "leonardo_casati" },
};

const args = new Set(process.argv.slice(2));
const log = (...a) => console.log(new Date().toISOString(), ...a);

const toNumber = (s) => {
  if (s == null) return null;
  const m = String(s).replace(/,/g, "").match(/([\d.]+)\s*([KMB])?/i);
  if (!m) return null;
  return Math.round(parseFloat(m[1]) * ({ K: 1e3, M: 1e6, B: 1e9 }[(m[2] || "").toUpperCase()] || 1));
};
const pause = (p, ms) => p.waitForTimeout(ms + Math.random() * 1500);

async function launch(headless) {
  return chromium.launchPersistentContext(PROFILE, {
    executablePath: CHROME,
    headless,
    locale: "en-US",
    viewport: { width: 1280, height: 900 },
    args: ["--disable-blink-features=AutomationControlled"],
  });
}

async function login() {
  const ctx = await launch(false);
  const p = ctx.pages()[0] ?? (await ctx.newPage());
  await p.goto("https://www.instagram.com/accounts/login/");
  const t = await ctx.newPage();
  await t.goto("https://www.tiktok.com/login");
  log("Log in to Instagram (and TikTok if you like) in the window that opened, then close it.");
  await new Promise((r) => ctx.on("close", r));
  log("Saved. The weekly run will reuse this session.");
}

async function scrollGrid(p, times = 4) {
  for (let i = 0; i < times; i++) {
    await p.mouse.wheel(0, 1600);
    await pause(p, 1200);
  }
}

async function instagram(ctx, handle) {
  const p = await ctx.newPage();
  await p.goto(`https://www.instagram.com/${handle}/`, { waitUntil: "domcontentloaded" });
  await pause(p, 4000);
  if (p.url().includes("/accounts/login")) throw new Error("not logged in (run with --login)");

  // Exact follower count lives in the title attribute of the followers link.
  const followers =
    toNumber(await p.locator(`a[href="/${handle}/followers/"] span[title]`).first().getAttribute("title").catch(() => null)) ??
    toNumber((await p.locator('meta[property="og:description"]').getAttribute("content").catch(() => ""))?.match(/([\d.,]+[KMB]?) Followers/i)?.[1]);
  const posts = toNumber((await p.locator('meta[property="og:description"]').getAttribute("content").catch(() => ""))?.match(/([\d.,]+[KMB]?) Posts/i)?.[1]);

  // Reels tab shows a play count on every tile.
  await p.goto(`https://www.instagram.com/${handle}/reels/`, { waitUntil: "domcontentloaded" });
  await pause(p, 4000);
  await scrollGrid(p, 3);
  const tiles = await p.$$eval('a[href*="/reel/"]', (as) => as.map((a) => a.innerText.trim()));
  const counts = tiles.map((t) => t.split(/\s+/).map((x) => x).find((x) => /^[\d.,]+[KMB]?$/i.test(x))).filter(Boolean);
  const views = counts.slice(0, REELS_TO_COUNT).map(toNumber).filter((n) => n != null);
  await p.close();

  if (!followers) throw new Error("followers not found");
  return {
    followers,
    posts,
    reelViews: views.reduce((a, c) => a + c, 0),
    reelsCounted: views.length,
  };
}

async function tiktok(ctx, handle) {
  const p = await ctx.newPage();
  await p.goto(`https://www.tiktok.com/@${handle}`, { waitUntil: "domcontentloaded" });
  await pause(p, 6000);
  const text = async (sel) => (await p.locator(sel).first().innerText().catch(() => null))?.trim();
  const followers = toNumber(await text('[data-e2e="followers-count"]'));
  const likes = toNumber(await text('[data-e2e="likes-count"]'));
  await scrollGrid(p, 3);
  const views = (await p.$$eval('[data-e2e="video-views"]', (els) => els.map((e) => e.innerText.trim())))
    .slice(0, VIDEOS_TO_COUNT)
    .map(toNumber)
    .filter((n) => n != null);
  await p.close();
  if (!followers) throw new Error("profile not readable");
  return { followers, likes, recentViews: views.reduce((a, c) => a + c, 0), recentCount: views.length };
}

async function run() {
  const dry = args.has("--dry");
  if (!dry) execSync("git pull -q --rebase origin main", { cwd: REPO, stdio: "inherit" });

  const data = JSON.parse(await readFile(OUT, "utf8"));
  data.instagram ??= {};
  data.tiktok ??= {};

  const ctx = await launch(!args.has("--headed"));
  let changed = false;
  for (const [name, h] of Object.entries(riders)) {
    try {
      data.instagram[name] = { ...data.instagram[name], ...(await instagram(ctx, h.ig)) };
      changed = true;
      log("instagram", name, data.instagram[name]);
    } catch (e) {
      log(`instagram ${name}: ${e.message} (keeping previous)`);
    }
    try {
      data.tiktok[name] = { ...data.tiktok[name], ...(await tiktok(ctx, h.tt)) };
      changed = true;
      log("tiktok", name, data.tiktok[name]);
    } catch (e) {
      log(`tiktok ${name}: ${e.message} (keeping previous)`);
    }
  }
  await ctx.close();
  if (!changed) return log("nothing read, stats.json untouched");

  data.socialUpdatedAt = new Date().toISOString();
  data.totals = computeTotals(data);
  log("totals", data.totals);
  if (dry) return;

  await writeFile(OUT, JSON.stringify(data, null, 2) + "\n");
  execSync(
    'git add public/stats.json && (git diff --cached --quiet || (git commit -q -m "chore: weekly social stats (agent)" && git push -q origin main))',
    { cwd: REPO, stdio: "inherit", shell: "/bin/zsh" },
  );
  log("published");
}

(args.has("--login") ? login() : run()).catch((e) => {
  log("failed:", e.message);
  process.exit(1);
});
