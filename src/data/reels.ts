export type ReelCategory =
  | "Social"
  | "Engagement"
  | "Performance"
  | "3D Videos";

export interface ReelItem {
  id: string;
  title: string;
  category: ReelCategory;
  industry: string;
  instagramUrl: string;
  /** Optional direct Instagram reel shortcode (e.g. "C8xYz...") for embed preview */
  instagramShortcode?: string;
  thumbnail: string;
  duration: string;
  hook: string;
  accentColor: string;
}

export const INSTAGRAM_PROFILE = {
  handle: "@keydabmedia",
  url: "https://www.instagram.com/keydabmedia/",
  tagline: "Reels, 3D Videos & Meta Ads for Interiors & Building Brands",
};

export const EDIT_STYLES: {
  name: string;
  filterKey: ReelCategory;
  summary: string;
}[] = [
  {
    name: "Social Edit",
    filterKey: "Social",
    summary: "Clean daily presence — crisp cuts, colour grading and music sync.",
  },
  {
    name: "Engagement Edit",
    filterKey: "Engagement",
    summary: "Hooks, motion captions and sound design built for saves and shares.",
  },
  {
    name: "Performance Creative",
    filterKey: "Performance",
    summary: "Ad-first, hook-led edits engineered to drive showroom & WhatsApp leads.",
  },
];

export const REELS: ReelItem[] = [
  {
    id: "reel-italian-marble",
    title: "Italian Marble Showroom Walk",
    category: "Engagement",
    industry: "Interiors",
    instagramUrl: "https://www.instagram.com/keydabmedia/",
    thumbnail: "",
    duration: "0:28",
    hook: "Stop scrolling if you're picking flooring in Mumbai.",
    accentColor: "#FF1E1E",
  },
  {
    id: "reel-laminate-3d",
    title: "Laminate Texture 3D Morph",
    category: "3D Videos",
    industry: "Plywood & Laminates",
    instagramUrl: "https://www.instagram.com/keydabmedia/",
    thumbnail: "",
    duration: "0:22",
    hook: "One sheet. Five luxury finishes in 20 seconds.",
    accentColor: "#FFD21F",
  },
  {
    id: "reel-modular-kitchen",
    title: "Modular Kitchen Lead Hook",
    category: "Performance",
    industry: "Furniture",
    instagramUrl: "https://www.instagram.com/keydabmedia/",
    thumbnail: "",
    duration: "0:34",
    hook: "3 kitchen mistakes builders make before handover.",
    accentColor: "#FF1E1E",
  },
  {
    id: "reel-teak-veneer",
    title: "Teak Veneer Craftsmanship",
    category: "Social",
    industry: "Plywood & Laminates",
    instagramUrl: "https://www.instagram.com/keydabmedia/",
    thumbnail: "",
    duration: "0:19",
    hook: "Raw grain to finished wall — shot on site.",
    accentColor: "#FF7A1A",
  },
  {
    id: "reel-villa-elevation",
    title: "Villa Facade AI 3D Reveal",
    category: "3D Videos",
    industry: "Builders",
    instagramUrl: "https://www.instagram.com/keydabmedia/",
    thumbnail: "",
    duration: "0:38",
    hook: "Daylight to dusk architectural transformation.",
    accentColor: "#FFD21F",
  },
  {
    id: "reel-sofa-studio",
    title: "Bespoke Sofa Studio Tour",
    category: "Engagement",
    industry: "Showrooms",
    instagramUrl: "https://www.instagram.com/keydabmedia/",
    thumbnail: "",
    duration: "0:26",
    hook: "Why custom upholstery beats showroom templates.",
    accentColor: "#FF1E1E",
  },
  {
    id: "reel-hardware-ad",
    title: "Architectural Hardware Ad",
    category: "Performance",
    industry: "Interiors",
    instagramUrl: "https://www.instagram.com/keydabmedia/",
    thumbnail: "",
    duration: "0:24",
    hook: "Soft-close hinges tested 50,000 times.",
    accentColor: "#FF1E1E",
  },
  {
    id: "reel-showroom-launch",
    title: "Jubilee Hills Flagship Launch",
    category: "Social",
    industry: "Showrooms",
    instagramUrl: "https://www.instagram.com/keydabmedia/",
    thumbnail: "",
    duration: "0:31",
    hook: "Inside Mumbai's newest lighting gallery.",
    accentColor: "#FF7A1A",
  },
];
