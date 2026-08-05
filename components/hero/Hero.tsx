"use client";

import { useRef } from "react";
import { RotatingRingLogo } from "@/components/hero/RotatingRingLogo";
import { LeaderBadges } from "@/components/hero/LeaderBadges";
import { CtaPills } from "@/components/hero/CtaPills";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { HERO } from "@/lib/i18n/translations";

// HOME-03 — homepage only. Full-bleed video background with scrim, Fraunces
// headline, rotating-ring Telangana Rising mark, leader badges, single CTA.
// Rebuilt to match the Figma reference (node 142:84) exactly — supersedes
// the earlier outcome-tiles/3-pill/plain-headline version.
export function Hero() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { locale } = useLocale();

  return (
    <section ref={sectionRef} className="hero" aria-label="Telangana enables opportunity">
      {prefersReducedMotion ? (
        <img
          src="/videos/tgvideo-poster.jpg"
          alt=""
          aria-hidden
          className="hero-media"
        />
      ) : (
        <video
          className="hero-media hero-media-video"
          src="/videos/tgvideo.mp4"
          poster="/videos/tgvideo-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
        />
      )}
      <div className="hero-scrim" aria-hidden />

      <div className="hero-headline-block">
        <h1 className="hero-headline">{HERO.headline[locale]}</h1>
        <p className="hero-subtext">{HERO.subtext[locale]}</p>
      </div>

      <RotatingRingLogo className="ring-logo-primary" />

      <div className="hero-side-column">
        <LeaderBadges />
        <div className="hero-cta-row">
          <CtaPills />
          <RotatingRingLogo className="ring-logo-inline" />
        </div>
      </div>
    </section>
  );
}
