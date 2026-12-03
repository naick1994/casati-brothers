import { motion } from "framer-motion";
import { Instagram, Youtube, ArrowUpRight } from "lucide-react";
import TikTokIcon from "./TikTokIcon";
import { instagramPosts, socials } from "@/data/content";

import lorenzoCover from "@/assets/pro/lorenzo-goggles.jpg";
import l1 from "@/assets/pro/lorenzo-flip-clouds.jpg";
import l2 from "@/assets/pro/lorenzo-kota-mask.jpg";
import l3 from "@/assets/pro/lorenzo-megaloop-champagne.jpg";
import l4 from "@/assets/lorenzo-tarifa-2.jpg";
import l5 from "@/assets/pro/lorenzo-scream.jpg";
import l6 from "@/assets/lorenzo-trick.jpg";

import leoCover from "@/assets/pro/leo-kota-bw.jpg";
import e1 from "@/assets/pro/leo-bigair-clouds.jpg";
import e2 from "@/assets/pro/leo-wave-spray.jpg";
import e3 from "@/assets/mykonos-2026-champion.jpg";
import e4 from "@/assets/pro/leo-yellow.jpg";
import e5 from "@/assets/leonardo-bigair-2.jpg";
import e6 from "@/assets/pro/leo-kota-crowd.jpg";

const riders = [
  { key: "lorenzo" as const, name: "Lorenzo", cover: lorenzoCover, wall: [l1, l2, l3, l4, l5, l6] },
  { key: "leonardo" as const, name: "Leonardo", cover: leoCover, wall: [e1, e2, e3, e4, e5, e6] },
];

const SocialSection = () => (
  <section id="social" className="py-24 md:py-36 bg-card">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
        <div>
          <p className="eyebrow mb-5">Social</p>
          <h2 className="font-display text-5xl sm:text-6xl md:text-8xl">
            Follow <span className="text-brand">the ride</span>
          </h2>
        </div>
        <p className="max-w-sm text-muted-foreground">
          Daily sessions, competitions and life on the road, on Instagram, TikTok and YouTube.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {riders.map((r, ri) => {
          const s = socials[r.key];
          const posts = instagramPosts[r.key];
          return (
            <motion.div
              key={r.key}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: ri * 0.12 }}
              className="overflow-hidden rounded-sm border border-border bg-background"
            >
              {/* Profile header */}
              <div className="flex items-center gap-4 p-5 md:p-6">
                <div className="rounded-full p-[2px] bg-[conic-gradient(from_180deg,#f58529,#dd2a7b,#8134af,#515bd4,#f58529)]">
                  <img src={r.cover} alt={r.name} className="h-14 w-14 rounded-full border-2 border-background object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-xl">{r.name} Casati</p>
                  <p className="text-sm text-muted-foreground truncate">{s.handle}</p>
                </div>
                <a
                  href={s.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5"
                >
                  Follow
                </a>
              </div>

              {/* Posts: real embeds when configured, otherwise a photo wall */}
              {posts.length > 0 ? (
                <div className="grid sm:grid-cols-2 gap-3 px-3 pb-3">
                  {posts.slice(0, 4).map((code) => (
                    <iframe
                      key={code}
                      src={`https://www.instagram.com/p/${code}/embed/`}
                      className="h-[520px] w-full rounded-sm bg-white"
                      loading="lazy"
                      title={`Instagram post by ${s.handle}`}
                    />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-[2px]">
                  {r.wall.map((src, i) => (
                    <a
                      key={i}
                      href={s.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative aspect-square overflow-hidden"
                    >
                      <img src={src} alt={`${r.name} Casati on Instagram`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <span className="absolute inset-0 grid place-items-center bg-black/0 text-white opacity-0 transition-all group-hover:bg-black/40 group-hover:opacity-100">
                        <Instagram size={26} />
                      </span>
                    </a>
                  ))}
                </div>
              )}

              {/* Other channels */}
              <div className="grid grid-cols-3 divide-x divide-border border-t border-border text-sm font-semibold">
                {[
                  { href: s.instagram, label: "Instagram", icon: <Instagram size={16} /> },
                  { href: s.tiktok, label: "TikTok", icon: <TikTokIcon size={15} /> },
                  { href: s.youtube, label: "YouTube", icon: <Youtube size={16} /> },
                ].map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-center gap-2 py-4 text-muted-foreground hover:text-brand transition-colors"
                  >
                    {c.icon}
                    <span className="hidden sm:inline">{c.label}</span>
                    <ArrowUpRight size={13} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default SocialSection;
