export interface MonthlyPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  badge?: string;
  badgeBg?: string;
  badgeText?: string;
  tagline: string;
  popular?: boolean;
  features: string[];
  whatsappMessage: string;
}

export interface CompareRow {
  feature: string;
  basic: string;
  premium: string;
  elite: string;
}

export interface Ai3dPackage {
  id: string;
  name: string;
  price: string;
  duration: string;
  scope: string;
  revisions: string;
  delivery: string;
  whatsappMessage: string;
}

export interface AddOnItem {
  label: string;
  price: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const WHATSAPP_NUMBER = "919326080536";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const MONTHLY_PLANS: MonthlyPlan[] = [
  {
    id: "basic",
    name: "Basic",
    price: "₹15,000",
    period: "/mo",
    badge: "ORGANIC PRESENCE",
    badgeBg: "#FFD21F",
    badgeText: "#0A0A0A",
    tagline: "For businesses that want a polished, consistent social presence.",
    features: [
      "6 videos shot + edited",
      "4 branded creative posts",
      "Social Edit (clean cuts & colour grading)",
      "Page handling, captions & scheduling",
      "Monthly performance report",
    ],
    whatsappMessage: "Hi KeyDab, interested in Basic plan",
  },
  {
    id: "premium",
    name: "Premium",
    price: "₹25,000",
    period: "/mo",
    badge: "MOST POPULAR",
    badgeBg: "#FF7A1A",
    badgeText: "#0A0A0A",
    popular: true,
    tagline: "Growth and leads — videos built to hold attention plus Meta Ads.",
    features: [
      "8 videos shot + edited",
      "4 branded creative posts",
      "Engagement Edit (motion captions & animations)",
      "Meta Ads setup & management",
      "Audience targeting & retargeting",
      "Detailed monthly analytics report",
    ],
    whatsappMessage: "Hi KeyDab, interested in Premium plan",
  },
  {
    id: "elite",
    name: "Elite",
    price: "₹50,000",
    period: "/mo",
    badge: "BRAND BUILDING",
    badgeBg: "#0A0A0A",
    badgeText: "#F4F2ED",
    tagline: "Full-funnel system for brands ready to dominate their category.",
    features: [
      "8 videos shot + edited",
      "4 branded creative posts",
      "Performance Creative (hook-first ad edits)",
      "Full-funnel Meta Ads + lead gen",
      "Lookalike audiences & A/B testing",
      "Brand strategy + content calendar",
      "Profile makeover (bio, highlights, grid)",
      "Dedicated account manager",
      "Fortnightly report + strategy call",
    ],
    whatsappMessage: "Hi KeyDab, interested in Elite plan",
  },
];

export const COMPARE_ROWS: CompareRow[] = [
  { feature: "Videos shot & edited", basic: "6", premium: "8", elite: "8" },
  { feature: "Branded creative posts", basic: "4", premium: "4", elite: "4" },
  {
    feature: "Editing style",
    basic: "Social Edit",
    premium: "Engagement Edit",
    elite: "Performance Creative",
  },
  {
    feature: "Page handling & scheduling",
    basic: "Yes",
    premium: "Yes",
    elite: "Yes",
  },
  {
    feature: "Motion captions & animations",
    basic: "No",
    premium: "Yes",
    elite: "Yes",
  },
  {
    feature: "Meta Ads & paid boosting",
    basic: "No",
    premium: "Premium",
    elite: "Full-funnel",
  },
  {
    feature: "Targeting & retargeting",
    basic: "No",
    premium: "Yes",
    elite: "Yes",
  },
  {
    feature: "Lead gen, lookalikes & A/B tests",
    basic: "No",
    premium: "No",
    elite: "Yes",
  },
  {
    feature: "Brand strategy & profile makeover",
    basic: "No",
    premium: "No",
    elite: "Yes",
  },
  {
    feature: "Dedicated account manager",
    basic: "No",
    premium: "No",
    elite: "Yes",
  },
  {
    feature: "Reporting",
    basic: "Monthly",
    premium: "Monthly detailed",
    elite: "Fortnightly + call",
  },
];

export const AI_3D_PACKAGES: Ai3dPackage[] = [
  {
    id: "3d-product",
    name: "3D Product Video",
    price: "₹8,000",
    duration: "15–30 sec",
    scope: "1 product",
    revisions: "2 revisions",
    delivery: "5–7 days",
    whatsappMessage: "Hi KeyDab, interested in 3D Product Video (₹8,000)",
  },
  {
    id: "3d-walkthrough",
    name: "3D Walkthrough",
    price: "₹18,000",
    duration: "30–60 sec",
    scope: "1 space",
    revisions: "2 revisions",
    delivery: "7–10 days",
    whatsappMessage: "Hi KeyDab, interested in 3D Walkthrough (₹18,000)",
  },
  {
    id: "3d-brand-film",
    name: "3D Brand Film",
    price: "₹30,000",
    duration: "45–90 sec",
    scope: "Story + voiceover + music",
    revisions: "3 revisions",
    delivery: "10–14 days",
    whatsappMessage: "Hi KeyDab, interested in 3D Brand Film (₹30,000)",
  },
];

export const AI_3D_ADDONS: AddOnItem[] = [
  { label: "Extra revision", price: "₹1,500" },
  { label: "Voiceover", price: "₹2,500" },
  { label: "9:16 + 16:9 + 1:1 versions", price: "₹2,000" },
  { label: "Rush 48hr delivery", price: "+40%" },
];

export const FAQS: FaqItem[] = [
  {
    question: "Is Meta ad spend included in the monthly plans?",
    answer:
      "No. Meta ad spend for Premium and Elite plans is paid separately by the client directly to Meta, so you have 100% transparency on your ad budget.",
  },
  {
    question: "How does the advance payment work?",
    answer:
      "For AI 3D videos, we take 50% advance before work begins and 50% before final delivery without watermark. Monthly retainers are billed at the start of each cycle via Bank transfer or UPI.",
  },
  {
    question: "How many revisions do we get?",
    answer:
      "AI 3D Product & Walkthrough videos include 2 revisions (3 revisions for 3D Brand Film). Extra revisions are ₹1,500 each. Monthly video edits include review rounds before scheduling.",
  },
  {
    question: "What is the typical delivery time?",
    answer:
      "AI 3D Product Videos deliver in 5–7 days, Walkthroughs in 7–10 days, and Brand Films in 10–14 days (48hr rush available at +40%). Monthly shoots follow a fixed monthly calendar.",
  },
  {
    question: "Do you come to our showroom or site in Mumbai?",
    answer:
      "Yes — we come to you. Our team plans the shoot, brings camera/lighting gear to your showroom, factory, or project site in Mumbai, shoots on ground, edits, and publishes.",
  },
];
