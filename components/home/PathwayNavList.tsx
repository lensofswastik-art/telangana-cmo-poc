"use client";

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
