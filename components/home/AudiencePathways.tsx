"use client";

import { useMemo, useState } from "react";
import { getPathwayPanels } from "@/components/home/pathwayData";
import { PathwayNavList } from "@/components/home/PathwayNavList";
import { PathwayPanel } from "@/components/home/PathwayPanel";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import { useElementVisible } from "@/lib/hooks/useElementVisible";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { PATHWAYS } from "@/lib/i18n/translations";

// Generous per-tab duration ("proper reading breathable time" per the
// brief) — paused on hover/focus (globals.css, WCAG 2.2.2, same pattern as
// Marquee) so a reader who wants longer just keeps the pointer over it.
const ROTATE_DURATION_MS = 10000;

// HOME-04 (Figma 194:1137) — auto-rotating two-column "audience pathways"
// section. Follows StatsNewsSection in normal flow, same z-index:2
// treatment so it stays layered correctly above the sticky hero.
export function AudiencePathways() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { locale } = useLocale();
  const panels = useMemo(() => getPathwayPanels(locale), [locale]);
  // Real-time-driven (a CSS animation timeline, not a rAF loop tied to
  // paint), so it keeps advancing even while scrolled off-screen unless
  // explicitly paused — without this, scrolling away and back showed the
  // bar "not moving" (frozen mid-progress, since off-screen elements don't
  // repaint) then jumping to wherever the real-time timeline had actually
  // reached. isVisible feeds the same animation-play-state:paused pattern
  // already used for hover/focus (see .pathway-nav-offscreen in globals.css).
  const [sectionRef, isVisible] = useElementVisible<HTMLElement>(0.4);

  function advance() {
    setActiveIndex((i) => (i + 1) % panels.length);
  }

  return (
    <section ref={sectionRef} className="pathways-section" aria-label="Explore Telangana">
      <div className="pathways-heading">
        <h2 className="pathways-title">{PATHWAYS.title[locale]}</h2>
        <p className="pathways-subtitle">{PATHWAYS.subtitle[locale]}</p>
      </div>
      <div className="pathways-body">
        <PathwayNavList
          panels={panels}
          activeIndex={activeIndex}
          onSelect={setActiveIndex}
          onAdvance={advance}
          durationMs={ROTATE_DURATION_MS}
          autoRotate={!prefersReducedMotion}
          isPaused={!isVisible}
        />
        <PathwayPanel panel={panels[activeIndex]} />
      </div>
    </section>
  );
}
