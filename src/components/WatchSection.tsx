import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Play, X, ChevronLeft, ChevronRight, Youtube } from "lucide-react";
import { featuredFilm, films, shorts, socials, type Rider } from "@/data/content";

const thumb = (id: string, q: "maxresdefault" | "hqdefault" | "oar2" = "maxresdefault") =>
  `https://i.ytimg.com/vi/${id}/${q}.jpg`;

const riderLabel: Record<Rider, string> = { brothers: "Brothers", lorenzo: "Lorenzo", leonardo: "Leonardo" };
const filters: ("all" | Rider)[] = ["all", "brothers", "lorenzo", "leonardo"];

const Player = ({ id, vertical, onClose }: { id: string; vertical?: boolean; onClose: () => void }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[70] grid place-items-center bg-black/90 backdrop-blur-md p-4"
    >
      <button onClick={onClose} aria-label="Close video" className="absolute top-5 right-5 text-white/80 hover:text-white">
        <X size={32} />
      </button>
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className={vertical ? "h-[85vh] aspect-[9/16] max-w-full" : "w-full max-w-6xl aspect-video"}
      >
        <iframe
          className="h-full w-full rounded-sm"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title="YouTube video"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </motion.div>
    </motion.div>
  );
};

const Thumb = ({ id, alt, className = "" }: { id: string; alt: string; className?: string }) => (
  <img
    src={thumb(id)}
    alt={alt}
    loading="lazy"
    className={className}
    onError={(e) => {
      const img = e.currentTarget;
      if (!img.src.includes("hqdefault")) img.src = thumb(id, "hqdefault");
    }}
  />
);

const WatchSection = () => {
  const [playing, setPlaying] = useState<{ id: string; vertical?: boolean } | null>(null);
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");
  const rail = useRef<HTMLDivElement>(null);
  const list = films.filter((f) => filter === "all" || f.rider === filter);

  const scroll = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section id="watch" className="relative py-24 md:py-36 bg-card overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="eyebrow mb-5">Watch</p>
            <h2 className="font-display text-5xl sm:text-6xl md:text-8xl">
              On the <span className="text-brand">water</span>
            </h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            Finals, vlogs and films straight from Lorenzo and Leonardo's YouTube channels.
          </p>
        </div>

        {/* Featured */}
        <motion.button
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          onClick={() => setPlaying({ id: featuredFilm.id })}
          className="group relative block w-full aspect-[16/10] md:aspect-[21/9] overflow-hidden rounded-sm text-left"
        >
          <Thumb id={featuredFilm.id} alt={featuredFilm.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
          <div className="absolute inset-0 grid place-items-center">
            <span className="relative grid h-20 w-20 md:h-28 md:w-28 place-items-center rounded-full bg-brand text-white glow-brand transition-transform duration-500 group-hover:scale-110">
              <span className="absolute inset-0 rounded-full bg-brand animate-ping opacity-30" />
              <Play size={30} fill="currentColor" className="ml-1" />
            </span>
          </div>
          <div className="absolute bottom-0 inset-x-0 p-6 md:p-10">
            <span className="mb-3 inline-block rounded-full bg-white/15 backdrop-blur px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              Featured · {featuredFilm.tag} · {featuredFilm.duration}
            </span>
            <h3 className="font-display text-2xl sm:text-4xl md:text-5xl text-white max-w-4xl">{featuredFilm.title}</h3>
          </div>
        </motion.button>

        {/* Filters + arrows */}
        <div className="mt-14 mb-6 flex items-center justify-between gap-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`whitespace-nowrap rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                  filter === f ? "bg-foreground text-background" : "border border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {f === "all" ? "All films" : riderLabel[f]}
              </button>
            ))}
          </div>
          <div className="hidden md:flex gap-2">
            {[-1, 1].map((d) => (
              <button
                key={d}
                onClick={() => scroll(d as 1 | -1)}
                aria-label={d < 0 ? "Previous" : "Next"}
                className="grid h-11 w-11 place-items-center rounded-full border border-border hover:border-brand hover:text-brand transition-colors"
              >
                {d < 0 ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
              </button>
            ))}
          </div>
        </div>

        {/* Film rail */}
        <div ref={rail} className="-mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2">
          {list.map((f) => (
            <button
              key={f.id}
              onClick={() => setPlaying({ id: f.id })}
              className="group snap-start shrink-0 w-[78%] sm:w-[46%] lg:w-[31%] text-left"
            >
              <div className="relative aspect-video overflow-hidden rounded-sm bg-muted">
                <Thumb id={f.id} alt={f.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                {f.duration && (
                  <span className="absolute bottom-2 right-2 rounded bg-black/75 px-2 py-0.5 text-[11px] font-semibold text-white">
                    {f.duration}
                  </span>
                )}
                <span className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-brand text-white">
                    <Play size={20} fill="currentColor" className="ml-0.5" />
                  </span>
                </span>
              </div>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
                {riderLabel[f.rider]} · {f.tag}
              </p>
              <p className="mt-1 text-lg font-semibold leading-snug group-hover:text-brand transition-colors">{f.title}</p>
            </button>
          ))}
        </div>

        {/* Shorts */}
        <div className="mt-24">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h3 className="font-display text-3xl md:text-5xl">
              Latest <span className="text-outline-brand">clips</span>
            </h3>
            <div className="flex gap-4 text-xs font-semibold uppercase tracking-[0.18em]">
              <a href={socials.lorenzo.youtube} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-brand">
                <Youtube size={15} /> Lorenzo
              </a>
              <a href={socials.leonardo.youtube} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-brand">
                <Youtube size={15} /> Leonardo
              </a>
            </div>
          </div>
          <div className="-mx-4 px-4 flex gap-3 overflow-x-auto snap-x no-scrollbar">
            {shorts.map((s, i) => (
              <motion.button
                key={s.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: Math.min(i * 0.06, 0.4) }}
                onClick={() => setPlaying({ id: s.id, vertical: true })}
                className="group relative snap-start shrink-0 w-[42%] sm:w-[28%] lg:w-[calc(16.66%-0.6rem)] aspect-[9/16] overflow-hidden rounded-sm bg-muted"
              >
                <img
                  src={thumb(s.id, "oar2")}
                  alt={`${riderLabel[s.rider]} Casati short`}
                  loading="lazy"
                  onError={(e) => {
                    if (!e.currentTarget.src.includes("hqdefault")) e.currentTarget.src = thumb(s.id, "hqdefault");
                  }}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">{riderLabel[s.rider]}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold">
                    <Play size={11} fill="currentColor" /> {s.views}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {playing && <Player id={playing.id} vertical={playing.vertical} onClose={() => setPlaying(null)} />}
      </AnimatePresence>
    </section>
  );
};

export default WatchSection;
