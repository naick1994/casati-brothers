import { motion } from "framer-motion";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import peak from "@/assets/shop/peak.png";
import ascent from "@/assets/shop/ascent.png";
import lead from "@/assets/shop/lead.png";
import rider from "@/assets/shop/peak-rider.jpg";

const SHOP = "https://shop.lorenzocasati.com/";

const products = [
  { name: "Peak", type: "Kite", img: peak, url: `${SHOP}shop/kites-1/peak-9` },
  { name: "Ascent", type: "Board", img: ascent, url: `${SHOP}shop/boards-3/ascent-15` },
  { name: "Lead", type: "Bar", img: lead, url: `${SHOP}shop/bars-2/lead-bar-11` },
];

const ShopSection = () => (
  <section id="shop" className="relative py-24 md:py-36 overflow-hidden">
    {/* Azzurro glow */}
    <div className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-brand/20 blur-[140px]" />

    <div className="relative container mx-auto px-4">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-end mb-14">
        <div className="lg:col-span-7">
          <p className="eyebrow mb-5">Shop</p>
          <h2 className="font-display text-5xl sm:text-6xl md:text-8xl">
            Ride the
            <br />
            <span className="text-brand">champions'</span> setup
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-muted-foreground text-lg mb-8 max-w-md">
            The exact kite, board and bar Lorenzo and Leonardo ride on the World Tour. Official store, shipped worldwide.
          </p>
          <a
            href={SHOP}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-brand px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white glow-brand transition-transform hover:-translate-y-0.5"
          >
            <ShoppingBag size={17} />
            Visit the shop
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-3">
        {/* Rider card */}
        <motion.a
          href={SHOP}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="group relative md:col-span-4 aspect-[4/5] md:aspect-auto md:min-h-[520px] overflow-hidden rounded-sm"
        >
          <img src={rider} alt="Harlem Peak kite and Harlem board" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[22%_center] transition-transform duration-1000 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
          <div className="absolute bottom-0 p-6 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand mb-2">The brothers' setup</p>
            <p className="font-display text-3xl md:text-4xl text-white">The benchmark</p>
          </div>
        </motion.a>

        {/* Products */}
        <div className="md:col-span-8 grid sm:grid-cols-3 gap-3">
          {products.map((p, i) => (
            <motion.a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.1 }}
              className="group relative flex flex-col overflow-hidden rounded-sm border border-border bg-gradient-to-b from-card to-background p-6 transition-colors hover:border-brand/60"
            >
              <div className="flex items-start justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">{p.type}</span>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-border transition-all group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                  <ArrowUpRight size={15} />
                </span>
              </div>
              <div className="relative flex flex-1 items-center justify-center py-8 min-h-[220px]">
                <div className="absolute h-40 w-40 rounded-full bg-brand/25 blur-3xl transition-opacity opacity-60 group-hover:opacity-100" />
                <img
                  src={p.img}
                  alt={`Harlem ${p.name} ${p.type.toLowerCase()}`}
                  loading="lazy"
                  className="relative max-h-[240px] w-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-transform duration-700 group-hover:-translate-y-2 group-hover:scale-105"
                />
              </div>
              <p className="font-display text-3xl">{p.name}</p>
              <p className="text-sm text-muted-foreground">Harlem Kitesurfing</p>
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ShopSection;
