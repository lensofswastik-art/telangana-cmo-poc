"use client";

import { useEffect, useRef } from "react";
import type { PathwayPanelData } from "@/components/home/pathwayData";

// The active row's progress bar is a plain CSS animation (scaleY 0->1,
// animation-fill-mode:forwards) rather than a JS-driven interval — its
// onAnimationEnd IS the "advance to next tab" trigger, and pausing on
// hover/focus/off-screen (globals.css) is just animation-play-state:paused,
// so pause/resume falls out of the CSS for free instead of needing timer
// bookkeeping. The span only exists in the DOM while its row is active, so
// switching tabs (by click or by the previous row's own advance) unmounts
// it before it can fire a stray animationend.
export function PathwayNavList({
  panels,
  activeIndex,
  onSelect,
  onAdvance,
  durationMs,
  autoRotate,
  isPaused,
}: {
  panels: PathwayPanelData[];
  activeIndex: number;
  onSelect: (index: number) => void;
  onAdvance: () => void;
  durationMs: number;
  autoRotate: boolean;
  isPaused: boolean;
}) {
  const activeRef = useRef<HTMLButtonElement>(null);
  const isFirstRender = useRef(true);

  // On mobile .pathway-nav is horizontally scrollable (filter chips); the
  // active tab can advance (auto-rotate or the user tapping ahead) to one
  // that's scrolled out of view. inline:'nearest' only moves the
  // scroller when the button isn't already fully visible, so this is a
  // no-op on desktop (vertical list, everything visible at once) and
  // doesn't fight a user who's mid-scroll browsing other chips.
  //
  // Skipped on the very first run: block:'nearest' is only a true no-op
  // once the section itself is already in view. On initial mount — before
  // the user has scrolled this section into view at all — it isn't, so
  // this was yanking the whole page's vertical scroll down to reveal the
  // active chip on every load (confirmed live: this is what caused the
  // "refresh lands on News & Press instead of Hero" bug).
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    activeRef.current?.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
  }, [activeIndex]);

  return (
    <div
      className={`pathway-nav${isPaused ? " pathway-nav-offscreen" : ""}`}
      role="tablist"
      aria-label="Explore Telangana sections"
    >
      {panels.map((panel, index) => {
        const isActive = index === activeIndex;
        return (
          <button
            key={panel.id}
            ref={isActive ? activeRef : null}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`pathway-nav-item${isActive ? " pathway-nav-item-active" : ""}`}
            onClick={() => onSelect(index)}
          >
            <span className="pathway-nav-label">{panel.navLabel}</span>
            {isActive && autoRotate && (
              <span
                className="pathway-nav-progress"
                style={{ animationDuration: `${durationMs}ms` }}
                onAnimationEnd={onAdvance}
                aria-hidden
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
