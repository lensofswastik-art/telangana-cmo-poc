"use client";

import {
  CurrencyInrIcon,
  FactoryIcon,
  IslandIcon,
  IdentificationBadgeIcon,
  HandHeartIcon,
  StudentIcon,
  NewsArrowIcon,
} from "@/components/nav/icons";
import { getGrowthCards, type GrowthCard } from "@/components/home/growthData";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { GROWTH } from "@/lib/i18n/translations";

const ICONS: Record<GrowthCard["icon"], () => React.JSX.Element> = {
  budget: CurrencyInrIcon,
  industry: FactoryIcon,
  tourism: IslandIcon,
  employment: IdentificationBadgeIcon,
  healthcare: HandHeartIcon,
  education: StudentIcon,
};

// "Where Telangana is growing" (Figma 219:1823) — dark-green 3x2 card grid
// following AudiencePathways, each card corner-ornamented like the
// pathway panels.
export function GrowthHighlights() {
  const { locale } = useLocale();
  const cards = getGrowthCards(locale);
  return (
    <section className="growth-section" aria-label="Where Telangana is growing">
      <div className="growth-inner">
        <div className="growth-heading">
          <h2 className="growth-title">{GROWTH.title[locale]}</h2>
          <p className="growth-subtitle">{GROWTH.subtitle[locale]}</p>
        </div>
        <div className="growth-grid">
          {cards.map((card) => {
            const Icon = ICONS[card.icon];
            return (
              <div className="growth-card" key={card.title}>
                <span className="growth-corner growth-corner-tl" aria-hidden />
                <span className="growth-corner growth-corner-tr" aria-hidden />
                <span className="growth-corner growth-corner-bl" aria-hidden />
                <span className="growth-corner growth-corner-br" aria-hidden />
                <div className="growth-card-content">
                  <div className="growth-card-top">
                    <span className="growth-card-icon">
                      <Icon />
                    </span>
                    <div className="growth-card-text">
                      <p className="growth-card-title">{card.title}</p>
                      <p className="growth-card-desc">{card.description}</p>
                    </div>
                  </div>
                  <a href="#" className="growth-card-cta">
                    <span>{card.ctaLabel}</span>
                    <span className="growth-card-cta-arrow">
                      <NewsArrowIcon />
                    </span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
