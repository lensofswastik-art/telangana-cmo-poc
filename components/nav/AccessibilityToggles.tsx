"use client";

import { PaletteIcon, EyeIcon, MagnifyingGlassPlusIcon, MagnifyingGlassMinusIcon } from "@/components/nav/icons";
import { useAccessibility } from "@/lib/AccessibilityContext";

// Header accessibility toolbar (Figma 245:1615, hover-inverted 244:1340) —
// two segmented two-option toggles, rendered before the search bar.
// Contrast: Palette (colorful, default) <-> Eye (site-wide grayscale).
// Text size: Minus (default/reduced, matches the rest of the nav's
// already-compact type) <-> Plus (site-wide larger text via `zoom`, see
// lib/AccessibilityContext.tsx for why zoom rather than root font-size).
export function AccessibilityToggles() {
  const { isGrayscale, toggleGrayscale, isLargeText, toggleLargeText } = useAccessibility();

  return (
    <div className="a11y-toggles">
      <div className="a11y-toggle-group" role="group" aria-label="Colour contrast">
        <button
          type="button"
          className={`a11y-toggle-option${!isGrayscale ? " a11y-toggle-option-active" : ""}`}
          onClick={() => isGrayscale && toggleGrayscale()}
          aria-pressed={!isGrayscale}
          aria-label="Normal colour"
        >
          <PaletteIcon variant={!isGrayscale ? "fill" : "stroke"} />
        </button>
        <button
          type="button"
          className={`a11y-toggle-option${isGrayscale ? " a11y-toggle-option-active" : ""}`}
          onClick={() => !isGrayscale && toggleGrayscale()}
          aria-pressed={isGrayscale}
          aria-label="Grayscale"
        >
          <EyeIcon variant={isGrayscale ? "fill" : "stroke"} />
        </button>
      </div>
      <div className="a11y-toggle-group" role="group" aria-label="Text size">
        <button
          type="button"
          className={`a11y-toggle-option${isLargeText ? " a11y-toggle-option-active" : ""}`}
          onClick={() => !isLargeText && toggleLargeText()}
          aria-pressed={isLargeText}
          aria-label="Increase text size"
        >
          <MagnifyingGlassPlusIcon variant={isLargeText ? "fill" : "stroke"} />
        </button>
        <button
          type="button"
          className={`a11y-toggle-option${!isLargeText ? " a11y-toggle-option-active" : ""}`}
          onClick={() => isLargeText && toggleLargeText()}
          aria-pressed={!isLargeText}
          aria-label="Normal text size"
        >
          <MagnifyingGlassMinusIcon variant={!isLargeText ? "fill" : "stroke"} />
        </button>
      </div>
    </div>
  );
}
