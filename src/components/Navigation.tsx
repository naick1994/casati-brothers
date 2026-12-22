import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import casatiLogo from "@/assets/casati-logo-brand.png";

const navLinks = [
  { href: "#story", label: "Story" },
  { href: "#lorenzo", label: "Lorenzo" },
  { href: "#leonardo", label: "Leonardo" },
  { href: "#watch", label: "Watch" },
  { href: "#results", label: "Results" },
  { href: "#news", label: "News" },
  { href: "#social", label: "Social" },
  { href: "#shop", label: "Shop" },
  { href: "#sponsors", label: "Partners" },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setIsOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  // Over the dark hero: transparent bar, light links. Once scrolled onto the
  // cream page: solid frosted bar, dark links.
  const solid = scrolled || isOpen;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-background/80 backdrop-blur-xl border-b border-border py-1"
          : "bg-transparent border-b border-transparent py-3"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className="block"
          aria-label="Casati Brothers — home"
        >
          <img
            src={casatiLogo}
            alt="Casati Brothers"
            className={`w-auto transition-all duration-500 ${solid ? "h-11 md:h-14" : "h-14 md:h-20"}`}
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollToSection(link.href)}
              className="text-xs font-semibold transition-colors uppercase tracking-[0.2em] text-white/75 hover:text-brand"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollToSection("#contact")}
            className="rounded-full bg-brand px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white hover:bg-brand/90 transition-colors"
          >
            Contact
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-white"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {[...navLinks, { href: "#contact", label: "Contact" }].map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className="font-display text-2xl text-foreground/80 hover:text-brand transition-colors uppercase tracking-wider text-left py-2"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navigation;
