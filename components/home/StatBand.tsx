"use client";

import { useInView } from "@/lib/hooks/useInView";
import { useCountUp } from "@/lib/hooks/useCountUp";

interface Stat {
  prefix?: string;
  value: number;
  decimals?: number;
  suffix: string;
  descriptionLines: string[];
}

// HOME-06 (Figma 189:615) — Telangana-at-a-glance figures. Exact values from
// the design; count up from 0 the first time the band scrolls into view.
const STATS: Stat[] = [
  {
    value: 2.3,
    decimals: 1,
    suffix: " Cr+",
    descriptionLines: ["Aadhar linked services delivered", "digitally"],
  },
  {
    prefix: "₹",
    value: 4.8,
    decimals: 1,
    suffix: "L Cr",
    descriptionLines: ["Gross state domestic product", "(FY24)"],
  },
  {
    value: 180,
    suffix: "+",
    descriptionLines: ["Citizen services online through", "MEE SEVA"],
  },
];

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
      <p className="stat-card-desc">
        {stat.descriptionLines.map((line, i) => (
          <span key={line}>
            {line}
            {i < stat.descriptionLines.length - 1 ? <br /> : null}
          </span>
        ))}
      </p>
    </div>
  );
}

export function StatBand() {
  const [ref, isInView] = useInView<HTMLDivElement>(0.4);

  return (
    <div ref={ref} className="stat-band-frame">
      <div className="stat-band">
        {STATS.map((stat) => (
          <StatCard key={stat.suffix + stat.descriptionLines[0]} stat={stat} start={isInView} />
        ))}
      </div>
    </div>
  );
}
