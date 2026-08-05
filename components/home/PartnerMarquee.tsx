"use client";

import { PARTNER_LOGOS } from "@/components/home/partnerLogos";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { PARTNER_MARQUEE } from "@/lib/i18n/translations";

// Partner/integration logo strip (Figma 219:2184) between AudiencePathways
// and GrowthHighlights. Same infinite-loop technique as the top ticker
// (Marquee.tsx) — reuses its marquee-scroll keyframe — but the cards here
// are bordered logo cells rather than plain text.
export function PartnerMarquee() {
  const { locale } = useLocale();
  const REPEAT = 4;
  const loop = Array.from({ length: REPEAT }, () => PARTNER_LOGOS).flat();

  return (
    <div className="partner-marquee" aria-label="Integrated with">
      <div className="partner-marquee-heading">
        <h2 className="partner-marquee-title">{PARTNER_MARQUEE.title[locale]}</h2>
      </div>
      <div className="partner-marquee-viewport">
        <div className="partner-marquee-row">
          {loop.map((logo, i) => (
            // Only the first pass through the list is exposed to screen
            // readers — the rest are purely visual repeats for the seamless
            // loop, not new content.
            <div className="partner-marquee-item" key={i} aria-hidden={i >= PARTNER_LOGOS.length}>
              <img
                src={logo.src}
                alt={logo.alt}
                className="partner-marquee-logo"
                style={{ height: logo.height }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
