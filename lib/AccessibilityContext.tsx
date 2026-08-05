"use client";

import { createContext, useContext, useEffect, useState } from "react";

// Site-wide accessibility toolbar state (Figma 245:1615 / hover 244:1340).
// Both toggles apply their effect via a class on <html> (not just
// .site-chrome) so they reach everything on the page uniformly — overlays,
// the mobile nav portal, etc. — not just content nested under SiteChrome.
//
// Font-size uses the CSS `zoom` property rather than scaling root
// font-size: this codebase's type scale is written in px throughout (not
// rem), so a root-font-size trick would leave every px value unscaled.
// `zoom` uniformly rescales the whole box model — text, spacing, icons —
// in lockstep, which is exactly what keeps "increase font size" from
// "breaking the layout": nothing overflows differently than it does at
// 100%, the whole page is just rendered at a bigger effective scale.
interface AccessibilityContextValue {
  isGrayscale: boolean;
  toggleGrayscale: () => void;
  isLargeText: boolean;
  toggleLargeText: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [isGrayscale, setIsGrayscale] = useState(false);
  const [isLargeText, setIsLargeText] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("a11y-grayscale", isGrayscale);
  }, [isGrayscale]);

  useEffect(() => {
    document.documentElement.classList.toggle("a11y-large-text", isLargeText);
  }, [isLargeText]);

  return (
    <AccessibilityContext.Provider
      value={{
        isGrayscale,
        toggleGrayscale: () => setIsGrayscale((v) => !v),
        isLargeText,
        toggleLargeText: () => setIsLargeText((v) => !v),
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) throw new Error("useAccessibility must be used within AccessibilityProvider");
  return ctx;
}
