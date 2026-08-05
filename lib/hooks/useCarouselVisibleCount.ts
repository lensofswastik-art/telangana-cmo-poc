"use client";

import { useSyncExternalStore } from "react";

// How many news cards the carousel shows at once, breakpoint-matched to the
// 3-up Figma layout on desktop, degrading gracefully on smaller viewports.
function subscribe(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function getSnapshot() {
  if (window.matchMedia("(min-width: 1024px)").matches) return 3;
  if (window.matchMedia("(min-width: 640px)").matches) return 2;
  return 1;
}

function getServerSnapshot() {
  return 3;
}

export function useCarouselVisibleCount(): number {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
