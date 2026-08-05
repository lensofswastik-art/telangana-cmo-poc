"use client";

import { HandCoins } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { CM_RELIEF } from "@/lib/i18n/translations";

// Chief Minister Relief Fund donation block (Figma 240:917) — follows
// GrowthHighlights, back on the cream canvas (matches AudiencePathways/
// PartnerMarquee) rather than the dark-green treatment.
export function CMReliefFund() {
  const { locale } = useLocale();
  return (
    <section className="cm-relief-section" aria-label="Chief Minister Relief Fund">
      <div className="cm-relief-inner">
        <div className="cm-relief-media">
          <img src="/figma-assets/cm-relief-fund.jpg" alt="Hon'ble Chief Minister presenting a relief fund contribution" />
        </div>
        <div className="cm-relief-content">
          <h2 className="cm-relief-title">
            {CM_RELIEF.titleLine1[locale]}
            <br />
            {CM_RELIEF.titleLine2[locale]}
          </h2>
          <p className="cm-relief-subtitle">{CM_RELIEF.subtitle[locale]}</p>
          <a href="#" className="cm-relief-cta">
            <HandCoins size={18} aria-hidden />
            <span>{CM_RELIEF.cta[locale]}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
