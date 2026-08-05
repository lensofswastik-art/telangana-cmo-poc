import { StatBand } from "@/components/home/StatBand";
import { NewsCarousel } from "@/components/home/NewsCarousel";

// HOME-06/07 (Figma 189:615) — follows Hero in normal document flow. Hero is
// position:sticky (see .hero in globals.css); this section's higher
// z-index makes it slide up and cover the pinned hero as the page scrolls.
export function StatsNewsSection() {
  return (
    <section className="stats-news-section" aria-label="Telangana at a glance">
      <div className="stats-news-inner">
        <StatBand />
        <NewsCarousel />
      </div>
    </section>
  );
}
