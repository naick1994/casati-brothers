import { ArrowUpRight } from "lucide-react";
import { news } from "@/data/content";

const NewsSection = () => (
  <section id="news" className="py-24 md:py-36 bg-card">
    <div className="container mx-auto px-4 grid lg:grid-cols-12 gap-12">
      <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
        <p className="eyebrow mb-5">News</p>
        <h2 className="font-display text-5xl sm:text-6xl md:text-7xl">
          In the <span className="text-brand">press</span>
        </h2>
      </div>
      <ul className="lg:col-span-8 border-b border-border">
        {news.map((n) => (
          <li key={n.url} className="border-t border-border">
            <a href={n.url} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-6 py-6">
              <span>
                <span className="block text-lg md:text-2xl font-semibold leading-snug transition-colors group-hover:text-brand">{n.title}</span>
                <span className="mt-2 block text-sm text-muted-foreground">{[n.source, n.date].filter(Boolean).join(", ")}</span>
              </span>
              <ArrowUpRight size={22} className="mt-1 shrink-0 text-muted-foreground transition-colors group-hover:text-brand" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default NewsSection;
