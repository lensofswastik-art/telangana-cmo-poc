import type { Locale } from "@/lib/i18n/translations";
import { GROWTH } from "@/lib/i18n/translations";

export interface GrowthCard {
  icon: "budget" | "industry" | "tourism" | "employment" | "healthcare" | "education";
  title: string;
  description: string;
  ctaLabel: string;
}

// "Where Telangana is growing" (Figma 219:1823) — 3x2 card grid. Text
// lives in lib/i18n/translations.ts (GROWTH.cards), keyed per-locale; this
// resolver just pairs it with the icon each card doesn't vary by locale.
export function getGrowthCards(locale: Locale): GrowthCard[] {
  const c = GROWTH.cards;
  return [
    { icon: "budget", title: c.budget.title[locale], description: c.budget.description[locale], ctaLabel: c.budget.ctaLabel[locale] },
    { icon: "industry", title: c.industry.title[locale], description: c.industry.description[locale], ctaLabel: c.industry.ctaLabel[locale] },
    { icon: "tourism", title: c.tourism.title[locale], description: c.tourism.description[locale], ctaLabel: c.tourism.ctaLabel[locale] },
    { icon: "employment", title: c.employment.title[locale], description: c.employment.description[locale], ctaLabel: c.employment.ctaLabel[locale] },
    { icon: "healthcare", title: c.healthcare.title[locale], description: c.healthcare.description[locale], ctaLabel: c.healthcare.ctaLabel[locale] },
    { icon: "education", title: c.education.title[locale], description: c.education.description[locale], ctaLabel: c.education.ctaLabel[locale] },
  ];
}
