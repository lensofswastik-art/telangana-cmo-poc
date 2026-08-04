"use client";

import { TranslateIcon, CaretDownIcon } from "@/components/nav/icons";
import type { LanguageOption } from "@/components/nav/LanguageOverlay";

// Header language pill (Figma 164:185, open state 185:190) — opens the
// language picker overlay; label reflects whichever language is currently
// selected. Caret flips to point up while the overlay is open.
export function LanguagePill({
  isOpen,
  onToggle,
  selectedLabel,
  triggerRef,
}: {
  isOpen: boolean;
  onToggle: () => void;
  selectedLabel: LanguageOption["label"];
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}) {
  return (
    <button
      ref={triggerRef}
      type="button"
      className="language-pill"
      onClick={onToggle}
      aria-haspopup="listbox"
      aria-expanded={isOpen}
    >
      <TranslateIcon />
      <span>{selectedLabel}</span>
      <CaretDownIcon className={isOpen ? "language-pill-caret-open" : undefined} />
    </button>
  );
}
