import { motion } from "framer-motion";
import { useState } from "react";
import { results } from "@/data/content";
import podium from "@/assets/pro/kota-podium-brothers.jpg";

type Who = "all" | "lorenzo" | "leonardo";

const placeStyle: Record<string, string> = {
  "1": "bg-gold text-black",
  "2": "bg-zinc-300 text-black",
  "3": "bg-amber-700 text-white",
  "★": "bg-brand text-white",
};

const ResultsSection = () => {
  const [who, setWho] = useState<Who>("all");

  return (
    <section id="results" className="relative py-24 md:py-36 overflow-hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 -z-0">
        <img src={podium} alt="" aria-hidden className="h-full w-full object-cover opacity-[0.12] grayscale" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      <div className="relative container mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow mb-5">Palmarès</p>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl mb-6">
              Built on <br />
              <span className="text-brand">podiums</span>
            </h2>
            <p className="text-muted-foreground max-w-sm mb-8">
              Big Air, Megaloop, Strapless, Wave, Hydrofoil. A decade of results across every discipline on the GKA
              World Tour and every Red Bull stage that matters.
            </p>
            <div className="inline-flex rounded-full border border-border p-1">
              {(["all", "lorenzo", "leonardo"] as Who[]).map((w) => (
                <button
                  key={w}
                  onClick={() => setWho(w)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                    who === w ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {w === "all" ? "Both" : w}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            {results.map((block) => {
              const items = block.items.filter((r) => who === "all" || r.rider === who);
              if (!items.length) return null;
              return (
                <motion.div
                  key={block.year}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6 }}
                  className="grid grid-cols-[5.5rem_1fr] md:grid-cols-[9rem_1fr] gap-4 border-t border-border py-8"
                >
                  <div className="font-display text-3xl md:text-5xl text-outline">{block.year}</div>
                  <ul className="space-y-3">
                    {items.map((r) => (
                      <motion.li layout key={r.rider + r.title} className="flex items-center gap-4">
                        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold ${placeStyle[r.place]}`}>
                          {r.place}
                        </span>
                        <span className="flex-1 text-base md:text-lg font-medium leading-snug">{r.title}</span>
                        <span
                          className={`hidden sm:inline-block rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${
                            r.rider === "lorenzo" ? "border-brand/50 text-brand" : "border-white/30 text-white/80"
                          }`}
                        >
                          {r.rider}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
