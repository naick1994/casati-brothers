import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import StorySection from "@/components/StorySection";
import AthleteSection from "@/components/AthleteSection";
import WatchSection from "@/components/WatchSection";
import ResultsSection from "@/components/ResultsSection";
import SocialSection from "@/components/SocialSection";
import ShopSection from "@/components/ShopSection";
import GallerySection from "@/components/GallerySection";
import SponsorsSection from "@/components/SponsorsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { socials } from "@/data/content";

import lorenzoBanner from "@/assets/pro/lorenzo-flip-clouds.jpg";
import lorenzoS1 from "@/assets/pro/lorenzo-kota-mask.jpg";
import lorenzoS2 from "@/assets/pro/lorenzo-megaloop-champagne.jpg";
import lorenzoS3 from "@/assets/pro/lorenzo-scream.jpg";

import leoBanner from "@/assets/pro/leo-wave-spray.jpg";
import leoS1 from "@/assets/mykonos-2026-champion.jpg";
import leoS2 from "@/assets/pro/leo-bigair-clouds.jpg";
import leoS3 from "@/assets/pro/leo-kota-bw.jpg";

const lorenzoAchievements = [
  { title: "Red Bull King of the Air 2026", icon: "gold" as const },
  { title: "GKA Big Air World Champion 2025", icon: "gold" as const },
  { title: "Red Bull King of the Air 2025", icon: "gold" as const },
  { title: "Red Bull King of the Air 2022", icon: "gold" as const },
  { title: "Red Bull Megaloop 2025", icon: "gold" as const },
  { title: "Best Rider of the Year 2024", icon: "gold" as const },
];

const lorenzoOtherAchievements = [
  "First athlete to land the Triple Loop",
  "2nd Capital.com GKA Big Air World Cup Mykonos 2026",
  "3rd GKA Big Air World Ranking 2026",
  "2nd Red Bull King of the Air 2024",
  "Mystic Move of the Day, Red Bull King of the Air 2023",
  "Winner Red Bull King of the Air Qualifier 2024, Cold Hawaii",
  "Winner Red Bull King of the Air Qualifier 2024 + 2025, Tarifa",
  "Big Air BAKL World Champion 2022",
  "Spanish Strapless Champion 2021 + 2022",
  "Spanish Wave Champion 2022",
  "2nd Cold Hawaii Games 2021 + 2022",
  "3rd GKA Strapless Big Air World Ranking 2022 + 2023",
  "3rd GKA Twintip Big Air World Ranking 2023",
  "2nd GKA Hydrofoil World Cup, Sylt",
  "2nd GKA Strapless World Cup, Sylt",
  "2nd GKA Strapless World Cup, Jericoacoara",
  "2nd GKA Twintip World Cup, Jericoacoara",
  "2nd Lords of Tram GKA Twintip World Cup 2025",
];

const leonardoAchievements = [
  { title: "GKA Big Air World Champion 2026", icon: "gold" as const },
  { title: "Winner GKA Big Air World Cup Greece 2026", icon: "gold" as const },
  { title: "2nd Red Bull King of the Air 2025", icon: "silver" as const },
  { title: "4x Junior World Champion", icon: "gold" as const },
];

const leonardoOtherAchievements = [
  "3rd GKA Lords of Tram 2025",
  "3rd GKA Big Air Hydrofoil World Ranking",
  "BAKL Big Break Winner 2024",
  "Junior World Champion Strapless 2022 + 2024",
  "U14 World Champion Freestyle + Big Air 2019",
  "Multiple junior podiums",
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="grain" aria-hidden />
      <Navigation />
      <HeroSection />
      <StorySection />

      <AthleteSection
        id="lorenzo"
        index="02"
        firstName="Lorenzo"
        lastName="Casati"
        subtitle="GKA Big Air World Champion 2025"
        banner={lorenzoBanner}
        bannerPosition="center 35%"
        strip={[
          { src: lorenzoS1, alt: "Lorenzo with the King of the Air trophy" },
          { src: lorenzoS2, alt: "Lorenzo celebrating the Red Bull Megaloop win" },
          { src: lorenzoS3, alt: "Lorenzo celebrating in Cape Town" },
        ]}
        achievements={lorenzoAchievements}
        otherAchievements={lorenzoOtherAchievements}
        socials={socials.lorenzo}
        facts={[
          { label: "Born", value: "25 Nov 2005, Como" },
          { label: "Based in", value: "Gran Canaria & Tarifa" },
          { label: "Disciplines", value: "Big Air, Strapless, Wave, Foil" },
        ]}
        quote="Embrace the elements, follow your passions, unleash your full power."
      />

      <AthleteSection
        id="leonardo"
        index="03"
        firstName="Leonardo"
        lastName="Casati"
        subtitle="GKA Big Air World Champion 2026"
        banner={leoBanner}
        bannerPosition="center 60%"
        strip={[
          { src: leoS1, alt: "Leonardo, World Champion in Mykonos 2026" },
          { src: leoS2, alt: "Leonardo boosting at Lords of Tram" },
          { src: leoS3, alt: "Leonardo at Red Bull King of the Air" },
        ]}
        achievements={leonardoAchievements}
        otherAchievements={leonardoOtherAchievements}
        socials={socials.leonardo}
        facts={[
          { label: "Born", value: "10 Jun 2009, Como" },
          { label: "Based in", value: "Gran Canaria & Tarifa" },
          { label: "Disciplines", value: "Big Air, Strapless, Wave, Foil" },
        ]}
        quote="Dream big, ride bigger."
      />

      <WatchSection />
      <ResultsSection />
      <SocialSection />
      <ShopSection />
      <GallerySection />
      <SponsorsSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
