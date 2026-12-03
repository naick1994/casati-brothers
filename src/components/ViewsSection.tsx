import { animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Instagram, Youtube } from "lucide-react";
import TikTokIcon from "./TikTokIcon";
import { socials } from "@/data/content";
import castle from "@/assets/pro/tarifa-castle.jpg";

const STATS_URL = "https://raw.githubusercontent.com/naick1994/casati-brothers/main/public/stats.json";

type Rider = "lorenzo" | "leonardo";
interface Stats {
  updatedAt: string;
  youtube: Record<Rider, { views: number; subscribers: number; videos: number } | null>;
  tiktok?: Record<Rider, { followers: number; likes: number; videos?: number } | null>;
  instagram?: Record<Rider, { followers: number; posts?: number } | null>;
  totals: {
    youtubeViews: number;
    youtubeSubscribers: number;
    tiktokFollowers?: number;
    tiktokLikes?: number;
    instagramFollowers?: number;
    followers?: number;
  };
}

const compact = (n: number) => {
  if (n >= 1e9) return { v: n / 1e9, s: "B", d: 1 };
  if (n >= 1e6) return { v: n / 1e6, s: "M", d: n >= 1e8 ? 0 : 1 };
  if (n >= 1e3) return { v: n / 1e3, s: "K", d: n >= 1e5 ? 0 : 1 };
  return { v: n, s: "", d: 0 };
};

const Counter = ({ value, className = "" }: { value: number; className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { v, s, d } = compact(value);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const c = animate(0, v, { duration: 2.2, ease: [0.16, 1, 0.3, 1], onUpdate: setShown });
    return () => c.stop();
  }, [inView, v]);

  return (
    <span ref={ref} className={className}>
      {shown.toFixed(d)}
      {s}
    </span>
  );
};

interface Row {
  icon: JSX.Element;
  href: string;
  label: string;
  metrics: { value: number; label: string; accent?: boolean }[];
}

const ViewsSection = () => {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    // Fresh numbers from the repo (refreshed weekly by a GitHub Action),
    // falling back to the copy bundled with the build.
    const load = (url: string) => fetch(url, { cache: "no-cache" }).then((r) => (r.ok ? r.json() : Promise.reject()));
    load(STATS_URL)
      .catch(() => load(`${import.meta.env.BASE_URL}stats.json`))
      .then(setStats)
      .catch(() => setStats(null));
  }, []);

  if (!stats) return null;

  const t = stats.totals;
  const updated = new Date(stats.updatedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  const headline = [
    { value: t.youtubeViews, label: "YouTube views" },
    { value: t.followers ?? t.youtubeSubscribers, label: t.instagramFollowers ? "Followers across platforms" : "YouTube + TikTok followers" },
    ...(t.tiktokLikes ? [{ value: t.tiktokLikes, label: "TikTok likes" }] : []),
  ];

  const rowsFor = (key: Rider): Row[] => {
    const yt = stats.youtube[key];
    const tt = stats.tiktok?.[key];
    const ig = stats.instagram?.[key];
    const rows: Row[] = [];
    if (ig)
      rows.push({
        icon: <Instagram size={18} />,
        href: socials[key].instagram,
        label: "Instagram",
        metrics: [{ value: ig.followers, label: "Followers", accent: true }],
      });
    if (tt)
      rows.push({
        icon: <TikTokIcon size={17} />,
        href: socials[key].tiktok,
        label: "TikTok",
        metrics: [
          { value: tt.followers, label: "Followers", accent: true },
          { value: tt.likes, label: "Likes" },
        ],
      });
    if (yt)
      rows.push({
        icon: <Youtube size={18} />,
        href: socials[key].youtube,
        label: "YouTube",
        metrics: [
          { value: yt.subscribers, label: "Subscribers", accent: true },
          { value: yt.views, label: "Views" },
        ],
      });
    return rows;
  };

  return (
    <section id="views" className="relative py-24 md:py-36 overflow-hidden border-y border-border">
      <img src={castle} alt="" aria-hidden loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-50" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background via-background/40 to-background" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--brand)/0.18),transparent_60%)]" />

      <div className="relative container mx-auto px-4">
        <div className="text-center mb-14">
          <p className="eyebrow mb-5">The audience</p>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl">
            By the <span className="text-brand">numbers</span>
          </h2>
        </div>

        <div className={`grid gap-3 max-w-5xl mx-auto ${headline.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {headline.map((h, i) => (
            <motion.div
              key={h.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="rounded-sm border border-border bg-background/60 backdrop-blur-md p-8 text-center"
            >
              <Counter
                value={h.value}
                className="block font-display text-6xl md:text-7xl bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent"
              />
              <p className="mt-3 text-xs uppercase tracking-[0.22em] text-muted-foreground">{h.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-3 grid md:grid-cols-2 gap-3 max-w-5xl mx-auto">
          {(["lorenzo", "leonardo"] as Rider[]).map((key, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 * i }}
              className="rounded-sm border border-border bg-card/90 backdrop-blur-md"
            >
              <div className="px-6 md:px-8 pt-6 pb-4 font-display text-2xl capitalize">{key}</div>
              {rowsFor(key).map((row) => (
                <a
                  key={row.label}
                  href={row.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 border-t border-border px-6 md:px-8 py-5 hover:bg-white/[0.03] transition-colors"
                >
                  <span className="flex w-24 md:w-28 shrink-0 items-center gap-2 text-sm font-semibold text-muted-foreground group-hover:text-brand transition-colors">
                    {row.icon}
                    {row.label}
                  </span>
                  <div className="grid flex-1 grid-cols-2 gap-4">
                    {row.metrics.map((m) => (
                      <div key={m.label}>
                        <Counter value={m.value} className={`font-display text-2xl md:text-4xl ${m.accent ? "text-brand" : ""}`} />
                        <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{m.label}</p>
                      </div>
                    ))}
                  </div>
                </a>
              ))}
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 mr-2 animate-pulse align-middle" />
          Live data, updated weekly · {updated}
        </p>
      </div>
    </section>
  );
};

export default ViewsSection;
