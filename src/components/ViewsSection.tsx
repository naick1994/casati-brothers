import { animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Youtube } from "lucide-react";
import { socials } from "@/data/content";
import castle from "@/assets/pro/tarifa-castle.jpg";

const STATS_URL = "https://raw.githubusercontent.com/naick1994/casati-brothers/main/public/stats.json";

interface ChannelStats {
  views: number;
  subscribers: number;
  videos: number;
}
interface Stats {
  updatedAt: string;
  youtube: { lorenzo: ChannelStats | null; leonardo: ChannelStats | null };
  totals: { youtubeViews: number; youtubeSubscribers: number; videos: number };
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

  const updated = new Date(stats.updatedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const riders = [
    { key: "lorenzo" as const, name: "Lorenzo", data: stats.youtube.lorenzo },
    { key: "leonardo" as const, name: "Leonardo", data: stats.youtube.leonardo },
  ].filter((r) => r.data);

  return (
    <section id="views" className="relative py-24 md:py-36 overflow-hidden border-y border-border">
      <img src={castle} alt="" aria-hidden loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-50" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background via-background/40 to-background" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--brand)/0.18),transparent_60%)]" />

      <div className="relative container mx-auto px-4">
        <div className="text-center">
          <p className="eyebrow mb-6">The audience</p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <Counter
              value={stats.totals.youtubeViews}
              className="block font-display text-[26vw] md:text-[16vw] leading-[0.8] bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent"
            />
          </motion.div>
          <p className="mt-6 text-lg md:text-2xl font-semibold">views on YouTube</p>
          <p className="mt-2 text-sm text-muted-foreground">
            {stats.totals.youtubeSubscribers.toLocaleString("en-US")} subscribers ·{" "}
            {stats.totals.videos.toLocaleString("en-US")} videos
          </p>
        </div>

        <div className="mt-16 md:mt-20 grid md:grid-cols-2 gap-3 max-w-4xl mx-auto">
          {riders.map((r, i) => (
            <motion.a
              key={r.key}
              href={socials[r.key].youtube}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 * i }}
              className="group rounded-sm border border-border bg-card p-6 md:p-8 transition-colors hover:border-brand/60"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-display text-2xl">{r.name}</span>
                <Youtube className="text-muted-foreground group-hover:text-[#ff0033] transition-colors" size={22} />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Counter value={r.data!.views} className="font-display text-4xl md:text-5xl" />
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">Views</p>
                </div>
                <div>
                  <Counter value={r.data!.subscribers} className="font-display text-4xl md:text-5xl text-brand" />
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">Subscribers</p>
                </div>
              </div>
            </motion.a>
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
