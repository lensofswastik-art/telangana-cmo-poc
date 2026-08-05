import {
  CurrencyInrIcon,
  FactoryIcon,
  IslandIcon,
  IdentificationBadgeIcon,
  HandHeartIcon,
  StudentIcon,
  NewsArrowIcon,
} from "@/components/nav/icons";
import { GROWTH_CARDS, type GrowthCard } from "@/components/home/growthData";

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
  return (
    <section className="growth-section" aria-label="Where Telangana is growing">
      <div className="growth-inner">
        <div className="growth-heading">
          <h2 className="growth-title">Where Telangana is growing</h2>
          <p className="growth-subtitle">
            Jobs, industry, healthcare, education, and tourism — see what&rsquo;s driving the state forward.
          </p>
        </div>
        <div className="growth-grid">
          {GROWTH_CARDS.map((card) => {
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
