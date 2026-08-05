"use client";

import { ArrowRight } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { HERO } from "@/lib/i18n/translations";

// HOME-11 (Figma revamp) — single CTA, not the earlier 3-pill set
// (supersedes it): "Get Citizen Services" with the real citizen-services
// icon asset, per the Figma reference (172:467).
export function CtaPills() {
  const { locale } = useLocale();
  return (
    <a href="/citizens" className="cta-pill">
      <span className="cta-pill-icon">
        <img src="/figma-assets/meeseva-icon.svg" alt="" aria-hidden />
      </span>
      <span className="cta-pill-label">{HERO.cta[locale]}</span>
      <ArrowRight size={24} aria-hidden />
    </a>
  );
}
