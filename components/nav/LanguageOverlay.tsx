"use client";

import { useEffect } from "react";

// HOME-02 (Figma 185:139) — language picker overlay. Dummy set scoped to
// the project's actual four locales (EN/TE/HI/UR), not the 9 placeholder
// "English" chips Figma ships — each chip's own script for the "Current"
// indicator (not just the English word) so the badge itself demonstrates
// the switcher actually changing language, not just re-labeling English.
export interface LanguageOption {
  code: "en" | "te" | "hi" | "ur";
  badge: string;
  label: string;
  currentLabel: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: "en", badge: "EN", label: "English", currentLabel: "Current" },
  { code: "te", badge: "TE", label: "తెలుగు", currentLabel: "ప్రస్తుతం" },
  { code: "hi", badge: "HI", label: "हिन्दी", currentLabel: "वर्तमान" },
  { code: "ur", badge: "UR", label: "اردو", currentLabel: "موجودہ" },
];

export function LanguageOverlay({
  isOpen,
  onClose,
  topOffset,
  selected,
  onSelect,
}: {
  isOpen: boolean;
  onClose: () => void;
  topOffset: number;
  selected: LanguageOption["code"];
  onSelect: (code: LanguageOption["code"]) => void;
}) {
  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      className={`language-overlay${isOpen ? " language-overlay-open" : ""}`}
      style={{ top: topOffset }}
      aria-hidden={!isOpen}
      onClick={onClose}
    >
      <div className="language-overlay-grid" role="listbox" aria-label="Select language">
        {LANGUAGES.map((lang) => {
          const isSelected = lang.code === selected;
          return (
            <button
              key={lang.code}
              type="button"
              className={`language-chip${isSelected ? " language-chip-selected" : ""}`}
              role="option"
              aria-selected={isSelected}
              tabIndex={isOpen ? 0 : -1}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(lang.code);
                onClose();
              }}
            >
              <span className="language-chip-info">
                <span className="language-chip-badge">{lang.badge}</span>
                <span className="language-chip-label">{lang.label}</span>
              </span>
              {isSelected && <span className="language-chip-current">{lang.currentLabel}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
