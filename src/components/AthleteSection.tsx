import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Trophy, Plus, Minus, Instagram, Youtube, ArrowUpRight, Quote, Globe } from "lucide-react";
import TikTokIcon from "./TikTokIcon";

interface Achievement {
  title: string;
  icon?: "gold" | "silver" | "bronze";
}

interface AthleteSectionProps {
  id: string;
  index: string;
  firstName: string;
  lastName: string;
  subtitle: string;
  banner: string;
  bannerPosition?: string;
  strip: { src: string; alt: string }[];
  achievements: Achievement[];
  otherAchievements: string[];
  socials: { handle: string; instagram: string; youtube: string; tiktok: string; website?: string };
  facts: { label: string; value: string }[];
  quote: string;
}

const medal = {
  gold: "text-gold",
  silver: "text-zinc-300",
  bronze: "text-amber-600",
};

const AthleteSection = ({
  id,
  index,
  firstName,
  lastName,
  subtitle,
  banner,
  bannerPosition = "center",
  strip,
  achievements,
  otherAchievements,
  socials,
  facts,
  quote,
}: AthleteSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const nameX = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);

  return (
    <section id={id} className="relative">
      {/* Banner */}
      <div ref={ref} className="relative h-[78vh] min-h-[520px] overflow-hidden">
        <motion.img
          src={banner}
          alt={`${firstName} ${lastName}`}
          style={{ y: imgY, objectPosition: bannerPosition }}
          className="absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-transparent" />

        <div className="absolute inset-x-0 bottom-0 container mx-auto px-4 pb-10 md:pb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="eyebrow mb-4"
          >
            {index} / The rider
          </motion.p>
          <motion.h2 style={{ x: nameX }} className="font-display text-[15vw] md:text-[10vw] leading-[0.82]">
            <span className="block text-outline">{firstName}</span>
            <span className="block text-white">{lastName}</span>
          </motion.h2>
          <div className="mt-5 inline-flex items-center gap-3 rounded-full bg-white/10 backdrop-blur-md px-4 py-2 border border-white/15">
            <Trophy size={16} className="text-gold" />
            <span className="text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-white">{subtitle}</span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: facts, quote, socials */}
          <div className="lg:col-span-4">
            <dl className="divide-y divide-border border-y border-border">
              {facts.map((f) => (
                <div key={f.label} className="flex justify-between gap-6 py-4">
                  <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground pt-0.5">{f.label}</dt>
                  <dd className="text-right font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>

            <blockquote className="mt-10 text-2xl font-semibold leading-snug">
              <Quote size={34} className="text-brand mb-3" fill="currentColor" strokeWidth={0} />
              {quote}
            </blockquote>

            <div className="mt-10 flex flex-wrap gap-2">
              <a
                href={socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5"
              >
                <Instagram size={17} />
                {socials.handle}
                <ArrowUpRight size={15} className="opacity-60 group-hover:opacity-100" />
              </a>
              <a
                href={socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="grid h-12 w-12 place-items-center rounded-full border border-border hover:border-brand hover:text-brand transition-colors"
              >
                <Youtube size={19} />
              </a>
              <a
                href={socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="grid h-12 w-12 place-items-center rounded-full border border-border hover:border-brand hover:text-brand transition-colors"
              >
                <TikTokIcon size={18} />
              </a>
              {socials.website && (
                <a
                  href={socials.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold hover:border-brand hover:text-brand transition-colors"
                >
                  <Globe size={17} />
                  {socials.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                  <ArrowUpRight size={15} className="opacity-60 group-hover:opacity-100" />
                </a>
              )}
            </div>
          </div>

          {/* Right: titles */}
          <div className="lg:col-span-8">
            <div className="grid sm:grid-cols-2 gap-3">
              {achievements.map((a, i) => (
                <motion.div
                  key={a.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: i * 0.07 }}
                  className="group relative overflow-hidden rounded-sm border border-border bg-card p-6 transition-colors hover:border-brand/60"
                >
                  <Trophy className={`mb-6 ${medal[a.icon ?? "gold"]}`} size={26} />
                  <p className="font-display text-xl md:text-2xl leading-tight">{a.title}</p>
                  <div className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100" />
                </motion.div>
              ))}
            </div>

            {otherAchievements.length > 0 && (
              <div className="mt-6 border-t border-border">
                <button
                  onClick={() => setOpen(!open)}
                  className="flex w-full items-center justify-between py-5 text-left text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors"
                >
                  All results ({otherAchievements.length})
                  {open ? <Minus size={18} /> : <Plus size={18} />}
                </button>
                <motion.ul
                  initial={false}
                  animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden grid sm:grid-cols-2 gap-x-8"
                >
                  {otherAchievements.map((r) => (
                    <li key={r} className="flex gap-3 border-b border-border/60 py-3 text-sm text-muted-foreground">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      {r}
                    </li>
                  ))}
                </motion.ul>
              </div>
            )}
          </div>
        </div>

        {/* Photo strip */}
        <div className="mt-16 grid grid-cols-3 gap-2 md:gap-3">
          {strip.map((p, i) => (
            <motion.div
              key={p.src}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className={`group overflow-hidden rounded-sm ${i === 1 ? "aspect-[3/4] md:-mt-10" : "aspect-[3/4]"}`}
            >
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AthleteSection;
