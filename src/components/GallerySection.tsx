import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// Mykonos 2026 — GKA Big Air World Cup
import mykonos2026Podium from "@/assets/mykonos-2026-podium.jpg";
import mykonos2026Family from "@/assets/mykonos-2026-family.jpg";

// Brothers together
import brothersTrophies from "@/assets/brothers-trophies.jpg";

// Lorenzo photos
import lorenzoVictory from "@/assets/lorenzo-victory.jpg";
import lorenzoMegaloop from "@/assets/lorenzo-megaloop-podium.jpg";
import lorenzoTarifa1 from "@/assets/lorenzo-tarifa-1.jpg";

// Leonardo photos
import leonardoBigair1 from "@/assets/leonardo-bigair-1.jpg";
import leonardoCompetition from "@/assets/leonardo-competition.jpg";

import harlemFlip from "@/assets/pro/harlem-flip.jpg";
import kota2026Podium from "@/assets/pro/kota-2026-podium.jpg";
import kotaPodium from "@/assets/pro/kota-podium-capetown.jpg";
import kotaCrowd from "@/assets/pro/kota-celebration-crowd.jpg";
import lorenzoTable from "@/assets/pro/lorenzo-mask-tablemountain.jpg";
import leoSky from "@/assets/pro/leo-bigair-sky.jpg";
import ducatiKite from "@/assets/pro/lorenzo-ducati-kite.jpg";
import lorenzoYellow from "@/assets/pro/lorenzo-yellow-trophy.jpg";

// Gallery images - balanced mix of brothers, Lorenzo, and Leonardo
const defaultImages = [
  { src: kota2026Podium, alt: "Lorenzo Casati wins Red Bull King of the Air 2026, Cape Town" },
  { src: kotaPodium, alt: "Red Bull King of the Air 2025 podium, Cape Town" },
  { src: lorenzoTable, alt: "Lorenzo Casati, King of the Air 2025" },
  { src: ducatiKite, alt: "Lorenzo Casati riding the custom Ducati kite" },
  { src: leoSky, alt: "Leonardo Casati, Big Air" },
  { src: kotaCrowd, alt: "Celebrating at Red Bull King of the Air" },
  { src: lorenzoYellow, alt: "Lorenzo Casati with the trophy" },
  { src: mykonos2026Podium, alt: "Casati Brothers - GKA Big Air World Cup Mykonos 2026 Podium" },
  { src: mykonos2026Family, alt: "Casati Brothers & Renato - Mykonos 2026" },
  { src: lorenzoVictory, alt: "Lorenzo Casati - Victory Celebration" },
  { src: leonardoBigair1, alt: "Leonardo Casati - Big Air" },
  { src: lorenzoMegaloop, alt: "Lorenzo Casati - Megaloop Podium" },
  { src: brothersTrophies, alt: "Casati Brothers - Trophies on Beach" },
  { src: harlemFlip, alt: "Flip with the Harlem setup" },
  { src: leonardoCompetition, alt: "Leonardo Casati - Competition" },
];

interface GallerySectionProps {
  images?: { src: string; alt: string }[];
}

const GallerySection = ({ images = defaultImages }: GallerySectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  
  const goToPrevious = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === 0 ? images.length - 1 : lightboxIndex - 1);
    }
  };
  
  const goToNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === images.length - 1 ? 0 : lightboxIndex + 1);
    }
  };

  return (
    <section id="gallery" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p className="eyebrow mb-5">Gallery</p>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl">
            Epic <span className="text-brand">moments</span>
          </h2>
        </motion.div>

        {/* Gallery Grid - Dynamic layout based on image count */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3 [grid-auto-flow:dense]">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.4) }}
              onClick={() => openLightbox(index)}
              className={`cursor-pointer group relative overflow-hidden rounded-sm ${index % 7 === 0 ? "col-span-2 row-span-2" : ""} aspect-square`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox with navigation */}
      {lightboxIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-foreground hover:text-primary transition-colors z-10"
            aria-label="Close lightbox"
          >
            <X size={32} />
          </button>
          
          {/* Previous button */}
          <button
            onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
            className="absolute left-4 md:left-8 text-foreground hover:text-primary transition-colors z-10"
            aria-label="Previous image"
          >
            <ChevronLeft size={40} />
          </button>
          
          {/* Image */}
          <img
            src={images[lightboxIndex].src}
            alt={images[lightboxIndex].alt}
            className="max-w-full max-h-[85vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          
          {/* Next button */}
          <button
            onClick={(e) => { e.stopPropagation(); goToNext(); }}
            className="absolute right-4 md:right-8 text-foreground hover:text-primary transition-colors z-10"
            aria-label="Next image"
          >
            <ChevronRight size={40} />
          </button>
          
          {/* Image counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground text-sm">
            {lightboxIndex + 1} / {images.length}
          </div>
        </motion.div>
      )}
    </section>
  );
};

export default GallerySection;
