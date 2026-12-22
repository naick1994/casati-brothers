// Single source of truth for site content. Edit here, not in components.

import sponsorHarlem from "@/assets/sponsor-ridesk.png"; // file contains the Harlem logo
import sponsorMobiMatter from "@/assets/sponsor-harlem.png"; // file contains the MobiMatter logo
import sponsorCapital from "@/assets/sponsor-capital-white.svg";
import sponsorWoo from "@/assets/sponsor-woo.svg";
import sponsorTribala from "@/assets/sponsor-tribala.svg";
import sponsorMystic from "@/assets/sponsor-mystic.svg";

export type Rider = "lorenzo" | "leonardo" | "brothers";

export const socials = {
  lorenzo: {
    handle: "@lorenzo__casati",
    instagram: "https://www.instagram.com/lorenzo__casati",
    youtube: "https://www.youtube.com/@lorenzocasati1",
    tiktok: "https://www.tiktok.com/@lorenzo__casati",
    website: "https://www.lorenzocasati.com/",
  },
  leonardo: {
    handle: "@casatileonardo",
    instagram: "https://www.instagram.com/casatileonardo",
    youtube: "https://www.youtube.com/channel/UCqWpcWZ7HObL7lRMVi-rkXg",
    tiktok: "https://www.tiktok.com/@leonardo_casati",
  },
};

// Instagram post shortcodes (the part after instagram.com/p/ or /reel/).
// When filled, the Social section shows the real posts via Instagram's official embed.
// When empty, it shows a photo wall that links to the profile.
export const instagramPosts: Record<"lorenzo" | "leonardo", string[]> = {
  lorenzo: [],
  leonardo: [],
};

export const headlineStats = [
  { value: "2", label: "Big Air World Champions in one family" },
  { value: "3x", label: "Red Bull King of the Air winner" },
  { value: "32.3m", label: "Biggest kiteloop ever done" },
  { value: "1st", label: "Rider in history to land the Triple Loop" },
];

export const tickerItems = [
  "Red Bull King of the Air 2026",
  "GKA Big Air World Champion 2025",
  "GKA Big Air World Champion 2026",
  "Red Bull King of the Air 2022 + 2025 + 2026",
  "Red Bull Megaloop 2025",
  "First Triple Loop in history",
  "4x Junior World Champion",
  "Brother vs brother, KOTA 2025 final",
];

// ---------- Videos (YouTube IDs from the riders' own channels) ----------
export interface Film {
  id: string;
  title: string;
  tag: string;
  rider: Rider;
  duration: string;
}

export const featuredFilm: Film = {
  id: "VgE3vcpgdP0",
  title: "Brother vs Brother. The Red Bull King of the Air 2025 Final",
  tag: "Cape Town 2025",
  rider: "brothers",
  duration: "42:51",
};

export const films: Film[] = [
  { id: "gsJSkUdBRqg", title: "Who You Grow With Matters", tag: "Casati Brothers x Capital.com", rider: "brothers", duration: "4:04" },
  { id: "-6ZfhGhsEM0", title: "2 Brothers = 1 Dream", tag: "Leo V Log #17", rider: "brothers", duration: "19:31" },
  { id: "_n9i6fCCkAY", title: "Cold Hawaii 2026. The Casati Strike Again", tag: "Leo V Log #18", rider: "brothers", duration: "13:16" },
  { id: "aA5oU1wOBbI", title: "The Art of Competing", tag: "Capital.com Kite Team", rider: "brothers", duration: "10:58" },
  { id: "UB51b1y21rQ", title: "Red Bull Megaloop 2025. The Final", tag: "Noordwijk", rider: "lorenzo", duration: "18:11" },
  { id: "mFihMQNGUm4", title: "Dream. My Journey to World Champion", tag: "Lorenzo Casati", rider: "lorenzo", duration: "12:32" },
  { id: "OE0M0ZPJ8y8", title: "The Trilogy. Winning the Impossible", tag: "W.O.L. #36", rider: "lorenzo", duration: "10:10" },
  { id: "sovjf4QGInw", title: "Swell. The Raw Energy of the Atlantic", tag: "Cinematic", rider: "lorenzo", duration: "20:30" },
  { id: "LBXpUbtJnlQ", title: "Red Bull King of the Air 2024. The Final", tag: "Cape Town 2024", rider: "lorenzo", duration: "15:43" },
  { id: "rWD2zOThYgo", title: "Wave Riding in Mauritius", tag: "4K", rider: "lorenzo", duration: "2:18" },
  { id: "oisBKPjDEno", title: "Full Power Tarifa", tag: "Leo V Log #06", rider: "leonardo", duration: "8:09" },
  { id: "sbosRmUrmWw", title: "Unbound. A Wild Ride Through Atlantic Waves", tag: "Leo V Log #16", rider: "leonardo", duration: "25:34" },
  { id: "jSxbuvBY5sk", title: "Lords of Tram + Gran Canaria. World Champ 2024", tag: "GKA Big Air", rider: "leonardo", duration: "15:41" },
  { id: "SqBLyAZdtbk", title: "Oman", tag: "Leo V Log #13", rider: "leonardo", duration: "16:39" },
  { id: "G0a2XdXaQn4", title: "The Other Side. Wave & Strapless", tag: "Leo V Log #07", rider: "leonardo", duration: "7:50" },
];

export const shorts: { id: string; rider: Rider; views: string }[] = [
  { id: "KMV1eaVDVms", rider: "leonardo", views: "550K" },
  { id: "gA41Ec3AA6U", rider: "lorenzo", views: "81K" },
  { id: "jmVki0pu4GI", rider: "leonardo", views: "236K" },
  { id: "0OjSeIsxaS0", rider: "lorenzo", views: "42K" },
  { id: "6SP0HnVnRjo", rider: "leonardo", views: "200K" },
  { id: "8h7mu9EpAO0", rider: "lorenzo", views: "43K" },
  { id: "raPiMEGmPFs", rider: "leonardo", views: "197K" },
  { id: "3z483AulU5c", rider: "lorenzo", views: "33K" },
];

// ---------- Results timeline ----------
export interface Result {
  rider: Exclude<Rider, "brothers"> | "brothers";
  title: string;
  place: "1" | "2" | "3" | "★";
}

export const results: { year: string; items: Result[] }[] = [
  {
    year: "2026",
    items: [
      { rider: "lorenzo", title: "Red Bull King of the Air, Cape Town", place: "1" },
      { rider: "leonardo", title: "GKA Big Air World Champion", place: "1" },
      { rider: "leonardo", title: "Capital.com GKA Big Air Kite World Cup, Greece", place: "1" },
      { rider: "lorenzo", title: "Capital.com GKA Big Air Kite World Cup, Greece", place: "2" },
      { rider: "lorenzo", title: "GKA Big Air World Ranking", place: "3" },
    ],
  },
  {
    year: "2025",
    items: [
      { rider: "lorenzo", title: "GKA Big Air World Champion", place: "1" },
      { rider: "lorenzo", title: "Red Bull King of the Air, Cape Town", place: "1" },
      { rider: "leonardo", title: "Red Bull King of the Air, Cape Town", place: "2" },
      { rider: "lorenzo", title: "Red Bull Megaloop, Noordwijk", place: "1" },
      { rider: "lorenzo", title: "Red Bull King of the Air Qualifier, Tarifa", place: "1" },
      { rider: "lorenzo", title: "Lords of Tram GKA Twintip World Cup", place: "2" },
      { rider: "leonardo", title: "GKA Lords of Tram", place: "3" },
    ],
  },
  {
    year: "2024",
    items: [
      { rider: "lorenzo", title: "Best Rider of the Year", place: "★" },
      { rider: "lorenzo", title: "Red Bull King of the Air, Cape Town", place: "2" },
      { rider: "lorenzo", title: "Red Bull King of the Air Qualifiers, Cold Hawaii + Tarifa", place: "1" },
      { rider: "leonardo", title: "Junior World Champion, Strapless", place: "1" },
      { rider: "leonardo", title: "BAKL Big Break", place: "1" },
    ],
  },
  {
    year: "2023",
    items: [
      { rider: "lorenzo", title: "Mystic Move of the Day, Red Bull King of the Air", place: "★" },
      { rider: "lorenzo", title: "GKA Twintip + Strapless Big Air World Ranking", place: "3" },
    ],
  },
  {
    year: "2022",
    items: [
      { rider: "lorenzo", title: "Red Bull King of the Air", place: "1" },
      { rider: "lorenzo", title: "Big Air BAKL World Champion", place: "1" },
      { rider: "lorenzo", title: "Spanish Champion, Strapless + Wave", place: "1" },
      { rider: "leonardo", title: "Junior World Champion, Strapless", place: "1" },
    ],
  },
  {
    year: "2019",
    items: [{ rider: "leonardo", title: "U14 World Champion, Freestyle + Big Air", place: "1" }],
  },
];

// ---------- Partners ----------
export const sponsors = [
  { name: "Harlem", logo: sponsorHarlem, url: "https://harlemkitesurfing.com/", invert: true },
  { name: "Capital.com", logo: sponsorCapital, url: "https://capital.com/", invert: false },
  { name: "WOO", logo: sponsorWoo, url: "https://woosports.com/", invert: false },
  { name: "Tribala", logo: sponsorTribala, url: "https://tribala.travel/", invert: false },
  { name: "Mystic", logo: sponsorMystic, url: "https://www.mysticboarding.com/", invert: false },
  {
    name: "MobiMatter",
    logo: sponsorMobiMatter,
    url: "https://mobimatter.com/it/?utm_source=casatibrothers&utm_medium=referral&utm_campaign=casatibrothers-partnership",
    invert: true,
  },
];
