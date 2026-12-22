import { Instagram, Youtube, ArrowUpRight } from "lucide-react";
import TikTokIcon from "./TikTokIcon";
import casatiLogo from "@/assets/casati-logo-brand.png";
import { socials } from "@/data/content";

const Footer = () => (
  <footer className="border-t border-border pt-16 pb-10">
    <div className="container mx-auto px-4">
      <div className="grid gap-12 md:grid-cols-3 items-start">
        <div>
          <img src={casatiLogo} alt="Casati Brothers" className="h-20 w-auto mb-4" />
          <p className="text-sm text-muted-foreground max-w-xs">
            Lorenzo &amp; Leonardo Casati. Big Air World Champions.
          </p>
        </div>

        {(["lorenzo", "leonardo"] as const).map((k) => (
          <div key={k}>
            <p className="font-display text-lg mb-4 capitalize">{k} Casati</p>
            <div className="flex gap-2">
              {[
                { href: socials[k].instagram, icon: <Instagram size={17} />, label: "Instagram" },
                { href: socials[k].youtube, icon: <Youtube size={17} />, label: "YouTube" },
                { href: socials[k].tiktok, icon: <TikTokIcon size={16} />, label: "TikTok" },
              ].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${k} on ${l.label}`}
                  className="grid h-11 w-11 place-items-center rounded-full border border-border text-muted-foreground hover:border-brand hover:text-brand transition-colors"
                >
                  {l.icon}
                </a>
              ))}
            </div>
            {"website" in socials[k] && (
              <a
                href={(socials[k] as { website: string }).website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 font-semibold text-foreground hover:text-brand transition-colors"
              >
                lorenzocasati.com <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        ))}
      </div>

      <div className="mt-16 flex flex-col sm:flex-row justify-between gap-4 border-t border-border pt-8 text-xs uppercase tracking-[0.2em] text-muted-foreground">
        <span>© {new Date().getFullYear()} Casati Brothers</span>
        <a href="https://shop.lorenzocasati.com/" target="_blank" rel="noopener noreferrer" className="hover:text-brand">
          Shop
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
