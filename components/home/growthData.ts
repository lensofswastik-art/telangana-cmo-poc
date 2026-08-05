export interface GrowthCard {
  icon: "budget" | "industry" | "tourism" | "employment" | "healthcare" | "education";
  title: string;
  description: string;
  ctaLabel: string;
}

// "Where Telangana is growing" (Figma 219:1823) — 3x2 card grid, copy
// verbatim from the design.
export const GROWTH_CARDS: GrowthCard[] = [
  {
    icon: "budget",
    title: "Telangana Budget 2026-27",
    description: "View the Annual budget documents for the financial year 2026-27 to the State Legislature.",
    ctaLabel: "View documents",
  },
  {
    icon: "industry",
    title: "State Industrial Policy",
    description:
      "The policy framework intends to provide a business regulatory environment where doing business would be as easy as shaking hands.",
    ctaLabel: "Read more",
  },
  {
    icon: "tourism",
    title: "Telangana Tourism",
    description:
      "Telangana has a variety of tourist attractions including historical places, monuments, forts, waterfalls, forests and temples.",
    ctaLabel: "Read more",
  },
  {
    icon: "employment",
    title: "Employment & Skilling",
    description: "Telangana added over 22.5 lakh jobs in the past 9 years across IT, Pharma, and public sector roles",
    ctaLabel: "Explore Opportunities",
  },
  {
    icon: "healthcare",
    title: "Healthcare & Life Sciences",
    description: "Home to Genome Valley and one of India's fastest-growing pharma and life sciences ecosystems.",
    ctaLabel: "Learn more",
  },
  {
    icon: "education",
    title: "Education",
    description: "Universities, scholarships, and skilling programs building Telangana's future workforce",
    ctaLabel: "Learn more",
  },
];
