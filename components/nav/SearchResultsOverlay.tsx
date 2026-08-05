"use client";

import { Fragment, useRef } from "react";
import { Search } from "lucide-react";
import { SearchResultIcon, SearchResultArrowIcon } from "@/components/nav/icons";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { SEARCH_PLACEHOLDERS, NAV } from "@/lib/i18n/translations";

// Dummy result set matching the Figma reference (182:780) — no real search
// backend for the POC, so results are static placeholder scheme listings.
const RESULTS = [
  { title: "Govt. Schemes 2026", description: "Here are the recent launched govt schemes listed…." },
  { title: "Govt. Schemes 2025", description: "Here are the recent launched govt schemes listed…." },
  { title: "Govt. Schemes 2024", description: "Here are the recent launched govt schemes listed…." },
];

// HOME-02 (Figma 182:555/182:800) — search results overlay. Covers
// everything below the navbar with an 80%-black, 30px-blurred backdrop.
// Clicking a result row is a no-op (no real search backend); clicking the
// backdrop itself (outside the results list) closes it, per spec.
export function SearchResultsOverlay({
  isOpen,
  onClose,
  topOffset,
  query,
  onQueryChange,
}: {
  isOpen: boolean;
  onClose: () => void;
  topOffset: number;
  query: string;
  onQueryChange: (value: string) => void;
}) {
  const { locale } = useLocale();
  const mobileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      className={`search-overlay${isOpen ? " search-overlay-open" : ""}`}
      style={{ top: topOffset }}
      aria-hidden={!isOpen}
      onClick={onClose}
    >
      <div className="search-overlay-results">
        {RESULTS.map((result, i) => (
          <Fragment key={result.title}>
            {i > 0 && <div className="search-result-divider" />}
            <a
              href="#"
              className="search-result-row"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              tabIndex={isOpen ? 0 : -1}
            >
              <div className="search-result-info">
                <span className="search-result-icon">
                  <SearchResultIcon />
                </span>
                <div className="search-result-text">
                  <p className="search-result-title">{result.title}</p>
                  <p className="search-result-desc">{result.description}</p>
                </div>
              </div>
              <span className="search-result-arrow">
                <SearchResultArrowIcon />
              </span>
            </a>
          </Fragment>
        ))}
      </div>

      {/* Mobile-only (see .search-overlay-mobile-input-row in globals.css,
          hidden by default) — the header's own input has no room to show
          on a phone-width trigger (icon-only there), so typing happens
          here instead, pinned to the bottom of the screen: within thumb
          reach and clear of the on-screen keyboard's usual coverage area
          once it opens, rather than up near the (now hidden) header.
          Bordered/blurred pill styling matches Figma 164:293. */}
      <div className="search-overlay-mobile-input-row" onClick={(e) => e.stopPropagation()}>
        <div className="search-overlay-mobile-input-pill">
          <Search size={20} aria-hidden />
          <input
            ref={mobileInputRef}
            type="text"
            className="search-trigger-input search-overlay-mobile-input"
            placeholder={SEARCH_PLACEHOLDERS[locale][0]}
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") onClose();
            }}
            aria-label={NAV.search[locale]}
            tabIndex={isOpen ? 0 : -1}
          />
        </div>
      </div>
    </div>
  );
}
