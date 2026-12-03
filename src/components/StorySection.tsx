import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import helmets from "@/assets/pro/brothers-helmets-bw.jpg";
import interview from "@/assets/pro/brothers-kota-interview.jpg";
import { headlineStats } from "@/data/content";

const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
};

const StorySection = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yBig = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const ySmall = useTransform(scrollYProgress, [0, 1], ["30%", "-30%"]);

  return (
    <section ref={ref} id="story" className="relative py-24 md:py-40 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
          {/* Photo collage */}
          <div className="relative lg:col-span-6 order-2 lg:order-1">
            <motion.div style={{ y: yBig }} className="relative aspect-[4/5] w-[82%] overflow-hidden rounded-sm">
              <img src={helmets} alt="Lorenzo and Leonardo Casati" className="h-full w-full object-cover" loading="lazy" />
            </motion.div>
            <motion.div
              style={{ y: ySmall }}
              className="absolute -bottom-6 right-0 w-[55%] aspect-[4/3] overflow-hidden rounded-sm border-4 border-background shadow-2xl"
            >
              <img src={interview} alt="The brothers at Red Bull King of the Air" className="h-full w-full object-cover" loading="lazy" />
            </motion.div>
            <span className="absolute -top-8 -left-2 font-display text-[7rem] md:text-[9rem] leading-none text-outline select-none pointer-events-none">
              01
            </span>
          </div>

          {/* Text */}
          <div className="lg:col-span-6 lg:pl-10 order-1 lg:order-2">
            <motion.p {...reveal} className="eyebrow mb-6">The story</motion.p>
            <motion.h2 {...reveal} className="font-display text-5xl sm:text-6xl md:text-7xl mb-8">
              Rooted in
              <br />
              <span className="text-brand">family</span>
            </motion.h2>
            <motion.div {...reveal} className="space-y-5 text-muted-foreground text-lg leading-relaxed max-w-xl">
              <p>
                Born in Como, raised on the Atlantic. When their father Renato saw what the ocean did to his
                sons, he moved the family to the Canary Islands and became their full time coach.
              </p>
              <p>
                Thousands of hours on the water and two kids who never wanted to come back
                to shore. Lorenzo won the GKA Big Air world title in 2025. A year later, Leonardo did the same.
              </p>
              <p className="text-foreground text-2xl md:text-3xl font-semibold leading-snug pt-3">
                "Embrace the elements, follow your passions, unleash your full power."
              </p>
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-28 md:mt-40 grid grid-cols-2 lg:grid-cols-4 border-t border-border">
          {headlineStats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className={`py-10 pr-6 ${i > 0 ? "lg:border-l lg:pl-8" : ""} ${i % 2 === 1 ? "border-l pl-6 lg:pl-8" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""}`}
            >
              <div className="font-display text-5xl md:text-7xl text-foreground">{s.value}</div>
              <div className="mt-3 text-sm uppercase tracking-[0.18em] text-muted-foreground max-w-[14rem]">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StorySection;
