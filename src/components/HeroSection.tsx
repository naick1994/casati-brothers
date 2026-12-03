import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Play, ArrowDown } from "lucide-react";
import { tickerItems } from "@/data/content";

const v = (f: string) => `${import.meta.env.BASE_URL}video/${f}`;
const clips = [
  { src: v("hero-wave.mp4"), poster: v("hero-wave.jpg") },
  { src: v("hero-sunset.mp4"), poster: v("hero-sunset.jpg") },
  { src: v("hero-kiteloop.mp4"), poster: v("hero-kiteloop.jpg") },
];

const Clip = ({ src, poster, className = "" }: { src: string; poster: string; className?: string }) => (
  <video
    className={`h-full w-full object-cover ${className}`}
    src={src}
    poster={poster}
    autoPlay
    muted
    loop
    playsInline
    preload="auto"
    aria-hidden
  />
);

const HeroSection = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const go = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-background">
      {/* Video wall */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        {/* Mobile: one vertical clip fills the screen */}
        <div className="h-full md:hidden">
          <Clip {...clips[1]} />
        </div>
        {/* Desktop: vertical triptych */}
        <div className="hidden h-full md:grid md:grid-cols-3 md:gap-[3px]">
          {clips.map((c, i) => (
            <motion.div
              key={c.src}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] }}
              className="h-full overflow-hidden"
            >
              <Clip {...c} className="scale-[1.02]" />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Scrims */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/55 via-black/20 to-background pointer-events-none" />
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.55)_100%)] pointer-events-none" />

      {/* Copy */}
      <motion.div
        style={{ opacity: fade }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="eyebrow mb-6 !text-white/85 before:!bg-white/60"
        >
          Lorenzo &amp; Leonardo Casati
        </motion.p>

        <h1 className="font-display text-white text-[13.5vw] md:text-[11.5vw] leading-[0.82] drop-shadow-[0_6px_60px_rgba(0,0,0,0.55)]">
          {["CASATI", "BROTHERS"].map((word, i) => (
            <span key={word} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.35 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-6 max-w-xl text-base sm:text-lg md:text-xl text-white/85"
        >
          Two brothers. Two Big Air world titles. One family that bet everything on the wind.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-9 flex flex-col sm:flex-row gap-3"
        >
          <button
            onClick={() => go("#watch")}
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-white glow-brand transition-transform hover:-translate-y-0.5"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-white/20">
              <Play size={13} fill="currentColor" />
            </span>
            Watch the films
          </button>
          <button
            onClick={() => go("#contact")}
            className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-black"
          >
            Partner with us
          </button>
        </motion.div>
      </motion.div>

      {/* Bottom ticker */}
      <div className="absolute bottom-0 inset-x-0 z-10 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="overflow-hidden py-3">
          <div className="marquee" style={{ ["--marquee-speed" as string]: "45s" }}>
            {[...tickerItems, ...tickerItems].map((t, i) => (
              <span key={i} className="flex items-center whitespace-nowrap text-xs md:text-sm font-semibold uppercase tracking-[0.25em] text-white/80">
                <span className="px-6">{t}</span>
                <span className="text-brand">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <motion.button
        onClick={() => go("#story")}
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.6 }, y: { duration: 1.6, repeat: Infinity } }}
        className="absolute bottom-16 left-1/2 z-10 -translate-x-1/2 text-white/70 hidden md:block"
      >
        <ArrowDown size={22} />
      </motion.button>
    </section>
  );
};

export default HeroSection;
