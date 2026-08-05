"use client";

import { useInView } from "@/lib/hooks/useInView";
import { useCountUp } from "@/lib/hooks/useCountUp";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { STAT_BAND } from "@/lib/i18n/translations";

interface Stat {
  prefix?: string;
  value: number;
  decimals?: number;
  suffix: string;
  description: string;
}

// HOME-06 (Figma 189:615) — Telangana-at-a-glance figures. Exact values from
// the design; count up from 0 the first time the band scrolls into view.
// Description text comes from STAT_BAND (lib/i18n/translations.ts) as one
// string per locale rather than a fixed two-line split — different
// languages don't share English's word order, so a hardcoded mid-sentence
// break wouldn't land in a sensible spot; the browser just wraps it
// naturally at the card's width instead.
function useStats(): Stat[] {
  const { locale } = useLocale();
  return [
    { value: 2.3, decimals: 1, suffix: " Cr+", description: STAT_BAND[0][locale] },
    { prefix: "₹", value: 4.8, decimals: 1, suffix: "L Cr", description: STAT_BAND[1][locale] },
    { value: 180, suffix: "+", description: STAT_BAND[2][locale] },
  ];
}

function StatCard({ stat, start }: { stat: Stat; start: boolean }) {
  const current = useCountUp(stat.value, { start });
  const formatted = stat.decimals
    ? current.toFixed(stat.decimals)
    : Math.round(current).toString();

  return (
    <div className="stat-card">
      <p className="stat-card-value">
        {stat.prefix}
        {formatted}
        {stat.suffix}
      </p>
      <p className="stat-card-desc">{stat.description}</p>
    </div>
  );
}

export function StatBand() {
  const [ref, isInView] = useInView<HTMLDivElement>(0.4);
  const stats = useStats();

  return (
    <div ref={ref} className="stat-band-frame">
      <div className="stat-band">
        {stats.map((stat) => (
          <StatCard key={stat.suffix + stat.description} stat={stat} start={isInView} />
        ))}
      </div>
    </div>
  );
}
