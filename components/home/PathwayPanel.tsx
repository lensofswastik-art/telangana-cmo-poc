import { ArrowUpRight, Users } from "lucide-react";
import { NewsArrowIcon } from "@/components/nav/icons";
import type { PathwayPanelData, PathwayService } from "@/components/home/pathwayData";

function ServiceIcon({ icon }: { icon: PathwayService["icon"] }) {
  switch (icon) {
    case "meeseva":
      return <img src="/figma-assets/meeseva-icon.svg" alt="" aria-hidden className="pathway-service-icon-img" />;
    case "state":
      return (
        <img
          src="/logos/image 11-1.png"
          alt=""
          aria-hidden
          className="pathway-service-icon-img pathway-service-icon-round"
        />
      );
    case "central":
      return <img src="/figma-assets/emblem-of-india-gold.svg" alt="" aria-hidden className="pathway-service-icon-img" />;
    case "users":
      return <Users size={32} aria-hidden className="pathway-service-icon-glyph" />;
  }
}

// HOME-04 right panel — layout varies per tab (gallery for About, a
// services grid for Citizen Services, stat pairs for Invest/Working, plain
// copy + CTA for the rest), all sharing the same dark-green shell, ghost
// heading word, and corner ornaments (Figma 194:1270 / 207:1419-1510).
export function PathwayPanel({ panel }: { panel: PathwayPanelData }) {
  return (
    <div className="pathway-panel">
      <span className="pathway-corner pathway-corner-tl" aria-hidden />
      <span className="pathway-corner pathway-corner-tr" aria-hidden />
      <span className="pathway-corner pathway-corner-bl" aria-hidden />
      <span className="pathway-corner pathway-corner-br" aria-hidden />

      <div className="pathway-panel-content">
        <div className="pathway-panel-intro">
          <p className="pathway-ghost-word" aria-hidden>
            {panel.ghostWord}
          </p>
          <p className="pathway-body-text">{panel.body}</p>
        </div>

        {panel.stats && (
          <div className="pathway-stats-row">
            {panel.stats.map((stat) => (
              <div className="pathway-stat" key={stat.label}>
                <p className="pathway-stat-value">
                  {stat.value}
                  {stat.valueLine2 && (
                    <>
                      <br />
                      <span className="pathway-stat-value-line2">{stat.valueLine2}</span>
                    </>
                  )}
                </p>
                <p className="pathway-stat-label">
                  {stat.label}
                  {stat.labelAccent && <span className="pathway-stat-label-accent">{stat.labelAccent}</span>}
                </p>
              </div>
            ))}
          </div>
        )}

        {panel.services && (
          <div className="pathway-services-grid">
            {panel.services.map((service) => (
              <a href="#" className="pathway-service-link" key={service.label}>
                <span className="pathway-service-info">
                  <span className="pathway-service-icon">
                    <ServiceIcon icon={service.icon} />
                  </span>
                  <span className="pathway-service-label">{service.label}</span>
                </span>
                <ArrowUpRight size={32} aria-hidden />
              </a>
            ))}
          </div>
        )}

        {/* Figma 237:865 — the CTA and the 3 gallery thumbnails sit in the
            same row (CTA left, gallery right), not the CTA in the text
            flow with the gallery floating separately near the bottom. */}
        {(panel.ctaLabel || panel.gallery) && (
          <div className="pathway-cta-row">
            {panel.ctaLabel && (
              <a href="#" className="pathway-cta">
                <span>{panel.ctaLabel}</span>
                <span className="pathway-cta-arrow">
                  <NewsArrowIcon />
                </span>
              </a>
            )}
            {panel.gallery && (
              <div className="pathway-gallery" aria-hidden>
                <span className="pathway-gallery-item">
                  <img src="/figma-assets/pathway-gallery-1.png" alt="" />
                </span>
                <span className="pathway-gallery-item">
                  <img src="/figma-assets/pathway-gallery-2.png" alt="" />
                </span>
                <span className="pathway-gallery-item">
                  <img src="/figma-assets/pathway-gallery-3.png" alt="" />
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Absolutely positioned (percentage of the panel box, not the
          scrollable text column) so it's never part of what the reading
          content can overflow, and always scales with — and stays
          partially cropped by the panel's own overflow:hidden at — the
          panel's actual current size, at any viewport. */}
      {panel.gallery && (
        <img src="/figma-assets/pathway-gate-motif.png" alt="" aria-hidden className="pathway-gate-motif" />
      )}
    </div>
  );
}
