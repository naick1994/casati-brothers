import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { sponsors } from "@/data/content";

const Logo = ({ s }: { s: (typeof sponsors)[number] }) => {
  const Tag = s.url ? "a" : "div";
  const link = s.url ? { href: s.url, target: "_blank", rel: "noopener noreferrer" } : {};
  return (
  <Tag
    {...link}
    aria-label={s.name}
    className="group grid h-28 md:h-36 place-items-center px-6 md:px-10"
  >
    <img
      src={s.logo}
      alt={s.name}
      className={`max-h-9 md:max-h-12 w-auto max-w-[140px] md:max-w-[170px] object-contain opacity-60 transition-opacity duration-300 group-hover:opacity-100 ${
        s.invert ? "brightness-0 invert" : ""
      }`}
    />
  </Tag>
  );
};

const SponsorsSection = () => (
  <section id="sponsors" className="py-24 md:py-32">
    <div className="container mx-auto px-4">
      <div className="text-center mb-14">
        <p className="eyebrow mb-5">Partners</p>
        <h2 className="font-display text-5xl sm:text-6xl md:text-7xl">
          In good <span className="text-brand">company</span>
        </h2>
      </div>
    </div>

    {/* Desktop: static row. Mobile: marquee. */}
    <div className="hidden md:flex justify-center border-y border-border divide-x divide-border">
      {sponsors.map((s, i) => (
        <motion.div
          key={s.name}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.08 }}
          className="flex-1 max-w-[280px]"
        >
          <Logo s={s} />
        </motion.div>
      ))}
    </div>
    <div className="md:hidden overflow-hidden border-y border-border">
      <div className="marquee" style={{ ["--marquee-speed" as string]: "22s" }}>
        {[...sponsors, ...sponsors].map((s, i) => (
          <Logo key={i} s={s} />
        ))}
      </div>
    </div>

    <div className="container mx-auto px-4 mt-14 text-center">
      <button
        onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
        className="group inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-foreground hover:text-brand transition-colors"
      >
        Become a partner
        <span className="grid h-10 w-10 place-items-center rounded-full border border-border transition-all group-hover:border-brand group-hover:translate-x-1">
          <ArrowRight size={16} />
        </span>
      </button>
    </div>
  </section>
);

export default SponsorsSection;
