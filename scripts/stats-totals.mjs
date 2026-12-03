// Shared by update-stats.mjs (GitHub Action) and social-agent.mjs (local Mac agent).
const sum = (obj = {}, key) => Object.values(obj).reduce((a, c) => a + (c?.[key] || 0), 0);

export function computeTotals(d) {
  const t = {
    youtubeViews: sum(d.youtube, "views"),
    youtubeSubscribers: sum(d.youtube, "subscribers"),
    videos: sum(d.youtube, "videos"),
    tiktokFollowers: sum(d.tiktok, "followers"),
    tiktokLikes: sum(d.tiktok, "likes"),
    tiktokRecentViews: sum(d.tiktok, "recentViews"),
    instagramFollowers: sum(d.instagram, "followers"),
    instagramReelViews: sum(d.instagram, "reelViews"),
  };
  t.followers = t.youtubeSubscribers + t.tiktokFollowers + t.instagramFollowers;
  return t;
}
