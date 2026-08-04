"use client";

import { Fragment } from "react";
import { SearchResultIcon, SearchResultArrowIcon } from "@/components/nav/icons";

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
}: {
  isOpen: boolean;
  onClose: () => void;
  topOffset: number;
}) {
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
    </div>
  );
}
