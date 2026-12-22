import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView } from "framer-motion";
import { ArrowDown, ArrowRight, Check, Loader2, Mail, MessageCircle, Minus, Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { sponsors } from "@/data/content";
import stats from "../../public/stats.json";
import casatiLogo from "@/assets/casati-logo-brand.png";
import heroImg from "@/assets/pro/kota-2026-podium.jpg";
import heroLeoChamp from "@/assets/mykonos-2026-champion.jpg";
import heroInterview from "@/assets/pro/brothers-kota-interview.jpg";
import heroLoMask from "@/assets/pro/lorenzo-kota-mask.jpg";
import heroLeoWave from "@/assets/pro/leo-wave-spray.jpg";
import helmets from "@/assets/pro/brothers-helmets-bw.jpg";
import lorenzoFlip from "@/assets/pro/lorenzo-flip-clouds.jpg";
import leoSky from "@/assets/pro/leo-bigair-sky.jpg";
import harlemFlip from "@/assets/pro/harlem-flip.jpg";
import brothersPodium from "@/assets/pro/kota-podium-brothers.jpg";

// Private sponsor page. Not linked from the site, not indexed: share the URL directly.
const CONTACT_EMAIL = "nicholas@lorenzocasati.com";
const WHATSAPP = "393483409712";
const ease = [0.16, 1, 0.3, 1] as const;

type Cell = boolean | string;
const tiers = [
  { name: "Essential", price: 1500, tagline: "Start the story" },
  { name: "Standard", price: 2000, tagline: "Official partner" },
  { name: "Gold", price: 3000, tagline: "Your colours in the sky" },
  { name: "Platinum", price: 4000, tagline: "Part of the family", featured: true },
];

const features: { label: string; values: Cell[] }[] = [
  { label: "Ambassador status, both athletes", values: [true, true, true, true] },
  { label: "Category-exclusive partnership", values: [false, true, true, true] },
  { label: "Tagged in all content as official sponsor", values: [false, true, true, true] },
  {
    label: "Branded / co-published content, monthly average",
    values: ["1 post + 2 stories", "2 posts + 4 stories", "3 posts + 6 stories", "4 posts + 8 stories + 1 reel"],
  },
  { label: "Branded content sessions per year", values: [false, "1", "2", "3"] },
  { label: "Image and content rights for web, social, email", values: [false, true, true, true] },
  { label: "Logo on board (~15cm)", values: [false, true, true, true] },
  { label: "Logo on training and lifestyle t-shirt", values: [false, true, true, true] },
  { label: "1 fully branded kite (media and lifestyle)", values: [false, false, true, true] },
  { label: "Co-branded content campaign", values: [false, false, false, true] },
  { label: "Experience with the Casati team (event or activation)", values: [false, false, false, true] },
];

const compact = (n: number) => {
  if (n >= 1e6) return { v: n / 1e6, s: "M", d: n >= 1e8 ? 0 : 1 };
  if (n >= 1e3) return { v: n / 1e3, s: "K", d: 0 };
  return { v: n, s: "", d: 0 };
};

const Counter = ({ value, plain }: { value: number; plain?: boolean }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const { v, s, d } = plain ? { v: value, s: "", d: 0 } : compact(value);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, v, { duration: 2, ease, onUpdate: setShown });
    return () => c.stop();
  }, [inView, v]);
  return (
    <span ref={ref}>
      {shown.toFixed(d)}
      {s}
    </span>
  );
};

const proof = [
  { value: stats.totals.youtubeViews, label: "YouTube views" },
  { value: stats.totals.followers, label: "Followers, Instagram + TikTok + YouTube" },
  { value: stats.totals.tiktokLikes, label: "TikTok likes" },
  { value: 3, plain: true, suffix: "x", label: "Red Bull King of the Air, Lorenzo" },
];

const titles = [
  { year: "2026", title: "Red Bull King of the Air", who: "Lorenzo" },
  { year: "2026", title: "GKA Big Air World Champion", who: "Leonardo" },
  { year: "2025", title: "GKA Big Air World Champion", who: "Lorenzo" },
  { year: "2025", title: "Red Bull King of the Air", who: "Lorenzo" },
  { year: "2025", title: "Red Bull Megaloop", who: "Lorenzo" },
  { year: "2022", title: "Red Bull King of the Air", who: "Lorenzo" },
];

const touchpoints = [
  { img: harlemFlip, title: "On the board", text: "Your logo travels on the boards that win the biggest events in the sport." },
  { img: leoSky, title: "In the sky", text: "A fully branded kite: the biggest canvas in action sports, 20 metres up." },
  { img: lorenzoFlip, title: "In the feed", text: "Co-published content to an audience that watches hundreds of millions of times a year." },
  { img: brothersPodium, title: "On the podium", text: "Shirts, interviews and celebrations, the moments every camera is pointed at." },
];

const slides = [
  { src: heroImg, pos: "50% 45%", caption: "Lorenzo · Red Bull King of the Air 2026" },
  { src: lorenzoFlip, pos: "50% 50%", caption: "Lorenzo · Big Air" },
  { src: heroLeoChamp, pos: "50% 35%", caption: "Leonardo · GKA Big Air World Champion 2026" },
  { src: heroInterview, pos: "50% 30%", caption: "The brothers · Red Bull King of the Air" },
  { src: heroLoMask, pos: "50% 30%", caption: "Lorenzo · Red Bull King of the Air 2025" },
  { src: heroLeoWave, pos: "50% 50%", caption: "Leonardo · Big Air" },
];
const SLIDE_MS = 5500;

const HeroSlides = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    slides.slice(1).forEach((s) => (new Image().src = s.src));
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), SLIDE_MS);
    return () => clearInterval(t);
  }, []);
  return (
    <>
      <AnimatePresence initial={false}>
        <motion.img
          key={i}
          src={slides[i].src}
          alt={slides[i].caption}
          style={{ objectPosition: slides[i].pos }}
          initial={{ opacity: 0, scale: 1.12 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.4 }, scale: { duration: SLIDE_MS / 1000 + 1.5, ease: "linear" } }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-background/10 to-transparent" />
      <div className="absolute bottom-6 right-4 md:right-8 z-10 w-56 md:w-72 text-right">
        <AnimatePresence mode="wait">
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mb-3 text-[10px] uppercase tracking-[0.25em] text-white/80"
          >
            {slides[i].caption}
          </motion.p>
        </AnimatePresence>
        <div className="flex gap-1.5">
          {slides.map((_, n) => (
            <button key={n} onClick={() => setI(n)} aria-label={`Photo ${n + 1}`} className="h-[3px] flex-1 overflow-hidden rounded bg-white/20">
              {n === i && (
                <motion.span
                  className="block h-full bg-brand"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: SLIDE_MS / 1000, ease: "linear" }}
                />
              )}
              {n < i && <span className="block h-full w-full bg-white/60" />}
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

const euro = (n: number) => `€${n.toLocaleString("en-US")}`;

const Partnership = () => {
  const [tier, setTier] = useState("Platinum");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", email: "", message: "" });

  useEffect(() => {
    document.title = "Partnership | Casati Brothers";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  const pick = (name: string) => {
    setTier(name);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    const message = `[Partnership page] Tier: ${tier}\nCompany: ${form.company}\n\n${form.message}`;
    try {
      const { error } = await supabase.functions.invoke("send-contact-email", {
        body: { name: form.name, email: form.email, message },
      });
      if (error) throw error;
      setSent(true);
    } catch {
      // Fallback: open the user's mail app with everything prefilled.
      const subject = `Partnership ${tier}, ${form.company || form.name}`;
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        `${message}\n\n${form.name}\n${form.email}`,
      )}`;
    } finally {
      setSending(false);
    }
  };

  const field = "h-12 w-full rounded-sm border border-border bg-background px-4 text-sm outline-none focus:border-brand transition-colors";

  return (
    <main className="bg-background text-foreground">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-background/70 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <a href="/" aria-label="Casati Brothers">
            <img src={casatiLogo} alt="Casati Brothers" className="h-9 w-auto" />
          </a>
          <span className="hidden sm:block text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Partnership 2027 · Private</span>
          <a
            href="#contact"
            className="rounded-full bg-brand px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-brand/90"
          >
            Let's talk
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden">
        <HeroSlides />
        <div className="relative container mx-auto px-4 pb-28 md:pb-24">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="eyebrow mb-6">
            More than a sponsorship
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease }}
            className="font-display text-[15vw] md:text-[7vw] leading-[0.85]"
          >
            Two brothers.
            <br />
            <span className="text-white/60">One dream.</span>
            <br />
            <span className="text-brand">One legacy.</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a href="#tiers" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-background hover:bg-white/90">
              See the tiers <ArrowDown className="h-4 w-4" />
            </a>
            <p className="max-w-sm text-sm text-white/70">
              Two world champions, one family, one of the biggest audiences in action sports. Join them for 2027.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Proof */}
      <section className="border-y border-border">
        <div className="container mx-auto grid grid-cols-2 lg:grid-cols-4 px-0">
          {proof.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`px-6 py-10 md:py-14 text-center border-border ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b lg:border-b-0" : ""} ${i === 1 ? "lg:border-r" : ""}`}
            >
              <div className="font-display text-5xl md:text-6xl bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent">
                <Counter value={p.value} plain={p.plain} />
                {p.suffix}
              </div>
              <p className="mt-3 text-[10px] md:text-xs uppercase tracking-[0.22em] text-muted-foreground">{p.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Manifesto */}
      <section className="py-24 md:py-36">
        <div className="container mx-auto grid items-center gap-14 px-4 lg:grid-cols-2 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease }}
            className="relative aspect-[4/5] overflow-hidden rounded-sm"
          >
            <img src={helmets} alt="Lorenzo and Leonardo Casati" className="h-full w-full object-cover" loading="lazy" />
          </motion.div>
          <div>
            <p className="eyebrow mb-6">The Casati family</p>
            <h2 className="font-display text-5xl md:text-6xl leading-[0.95] mb-10">
              Not a logo on a board.
              <br />
              <span className="text-brand">A shared vision.</span>
            </h2>
            <div className="space-y-6 text-lg text-white/75 leading-relaxed">
              <p>
                This is about joining forces with a family, a team and a method built on <strong className="text-white">instinct, discipline and trust</strong>.
              </p>
              <p>
                Our athletes don't just represent a brand. They make it part of a story shaped by commitment, preparation and authentic connection.
              </p>
              <p className="text-white font-semibold">
                Real impact doesn't come from visibility alone. It comes from consistency, credibility and a way of doing things that lasts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Titles */}
      <section className="bg-card py-24 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-5">The track record</p>
              <h2 className="font-display text-5xl md:text-7xl">
                Winning <span className="text-brand">now</span>
              </h2>
            </div>
            <p className="max-w-sm text-muted-foreground">
              The two riders who have dominated Big Air in the last two seasons. Your brand rides with the reigning champions.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {titles.map((t, i) => (
              <motion.div
                key={t.year + t.title + t.who}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="group relative overflow-hidden rounded-sm border border-border bg-background p-7 hover:border-gold/60 transition-colors"
              >
                <span className="absolute right-5 top-4 font-display text-6xl text-white/[0.04]">{t.year}</span>
                <span className="mb-6 block h-1 w-10 bg-gold" />
                <p className="font-display text-2xl leading-tight">{t.title}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {t.who} · {t.year}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Touchpoints */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mb-14 text-center">
            <p className="eyebrow mb-5">Where your brand lives</p>
            <h2 className="font-display text-5xl md:text-7xl">
              Seen <span className="text-brand">everywhere</span>
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {touchpoints.map((t, i) => (
              <motion.div
                key={t.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group relative aspect-[3/4] overflow-hidden rounded-sm"
              >
                <img src={t.img} alt={t.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-display text-3xl">{t.title}</p>
                  <p className="mt-2 text-sm text-white/70">{t.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section id="tiers" className="relative bg-card py-24 md:py-36 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--brand)/0.15),transparent_60%)]" />
        <div className="relative container mx-auto px-4">
          <div className="mb-16 text-center">
            <p className="eyebrow mb-5">Bundle package · Lorenzo + Leonardo</p>
            <h2 className="font-display text-5xl md:text-7xl">
              Partnership <span className="text-brand">tiers</span>
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {tiers.map((t, ti) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: ti * 0.1 }}
                className={`relative flex flex-col rounded-sm border p-7 ${
                  t.featured ? "border-brand bg-brand/[0.08] shadow-[0_0_60px_-15px_hsl(var(--brand)/0.6)]" : "border-border bg-background"
                }`}
              >
                {t.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-brand px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                    Full partnership
                  </span>
                )}
                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{t.tagline}</p>
                <p className="mt-2 font-display text-4xl">{t.name}</p>
                <p className="mt-6">
                  <span className="font-display text-5xl">{euro(t.price)}</span>
                  <span className="ml-1 text-sm text-muted-foreground">/ month</span>
                </p>
                <ul className="mt-8 flex-1 space-y-3.5 border-t border-border pt-6">
                  {features.map((f) => {
                    const v = f.values[ti];
                    return (
                      <li key={f.label} className={`flex gap-3 text-sm ${v === false ? "text-white/30" : "text-white/85"}`}>
                        <span className="mt-0.5 shrink-0">
                          {v === false ? <Minus className="h-4 w-4 text-white/20" /> : <Check className="h-4 w-4 text-brand" />}
                        </span>
                        <span>
                          {f.label}
                          {typeof v === "string" && <span className="block font-semibold text-white">{v}</span>}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <button
                  onClick={() => pick(t.name)}
                  className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                    t.featured ? "bg-brand text-white hover:bg-brand/90" : "border border-white/20 hover:bg-white hover:text-background"
                  }`}
                >
                  Choose {t.name} <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>
            ))}
          </div>

          {/* Custom plan */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-4 flex flex-col gap-8 rounded-sm border border-gold/40 bg-gradient-to-r from-gold/[0.08] to-transparent p-7 md:p-10 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.25em] text-gold">Built around your brand</p>
              <p className="mt-2 font-display text-4xl md:text-5xl">Custom</p>
              <p className="mt-4 text-white/75">
                Different goals, different shape. One athlete or both, event activations, content series, product collaborations or a mix of everything above. We design the
                package together.
              </p>
            </div>
            <div className="shrink-0 lg:text-right">
              <p className="font-display text-4xl">Custom price</p>
              <p className="mt-1 text-sm text-muted-foreground">Tailored proposal</p>
              <button
                onClick={() => pick("Custom")}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-background hover:bg-gold/90"
              >
                Build your plan <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          <div className="mt-8 space-y-1 text-xs text-muted-foreground">
            <p>Minimum partnership duration: 12 months.</p>
            <p>
              Branded kite: kite cost not included (standard Harlem retail price, based on size) plus €990 for custom production and design. The kite remains the
              company's property, reusable for events and media.
            </p>
          </div>
        </div>
      </section>

      {/* Current partners */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center">
          <p className="eyebrow mb-5">Already on board</p>
          <h2 className="font-display text-4xl md:text-6xl mb-14">
            In good <span className="text-brand">company</span>
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-x-14 gap-y-10">
            {sponsors.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="group">
                <img
                  src={s.logo}
                  alt={s.name}
                  className={`h-8 md:h-10 w-auto max-w-[150px] object-contain opacity-70 transition-opacity group-hover:opacity-100 ${s.invert ? "brightness-0 invert" : ""}`}
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-border bg-card py-24 md:py-36">
        <div className="container mx-auto grid gap-14 px-4 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="eyebrow mb-5">Let's talk</p>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95] mb-8">
              Want to join
              <br />
              our <span className="text-brand">family?</span>
            </h2>
            <p className="max-w-md text-lg text-muted-foreground mb-10">
              Tell us about your brand and goals. We'll come back with a proposal shaped around you.
            </p>
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Nicholas Baruffaldi · Management</p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-3 text-lg hover:text-brand transition-colors">
                <Mail className="h-5 w-5 text-brand" /> {CONTACT_EMAIL}
              </a>
              <a
                href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hi Nicholas, I'm interested in a Casati Brothers partnership.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-lg hover:text-brand transition-colors"
              >
                <MessageCircle className="h-5 w-5 text-brand" /> WhatsApp +39 348 340 9712
              </a>
            </div>
          </div>

          <div>
            {sent ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-sm border border-brand/40 bg-background p-10 text-center">
                <Check className="mx-auto mb-4 h-12 w-12 text-brand" />
                <p className="font-display text-3xl">Thank you</p>
                <p className="mt-3 text-muted-foreground">Your request for the {tier} partnership is in. We'll be in touch very soon.</p>
              </motion.div>
            ) : (
              <form onSubmit={submit} className="space-y-5">
                <div>
                  <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">Tier of interest</p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                    {[...tiers.map((t) => t.name), "Custom"].map((n) => (
                      <button
                        type="button"
                        key={n}
                        onClick={() => setTier(n)}
                        className={`rounded-sm border px-3 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                          tier === n ? "border-brand bg-brand text-white" : "border-border hover:border-white/40"
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <input required minLength={2} placeholder="Your name" className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  <input required placeholder="Company / brand" className={field} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                </div>
                <input required type="email" placeholder="Work email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                <textarea
                  required
                  minLength={10}
                  rows={5}
                  placeholder="Your goals, markets, timing..."
                  className={`${field} h-auto resize-none py-3`}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
                <button
                  type="submit"
                  disabled={sending}
                  className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-brand text-sm font-semibold uppercase tracking-[0.18em] text-white hover:bg-brand/90 disabled:opacity-60"
                >
                  {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  {sending ? "Sending" : "Request a proposal"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-10">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Casati Brothers. Confidential partnership proposal.</p>
          <a href="/" className="hover:text-white">casatibrothers.com</a>
        </div>
      </footer>
    </main>
  );
};

export default Partnership;
