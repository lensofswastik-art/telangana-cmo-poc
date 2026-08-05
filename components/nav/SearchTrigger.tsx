"use client";

import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { SEARCH_PLACEHOLDERS, NAV } from "@/lib/i18n/translations";

const TYPE_MS = 55;
const DELETE_MS = 30;
const HOLD_MS = 1400;

function useTypingEffect(phrases: string[], prefersReducedMotion: boolean) {
  const [text, setText] = useState(phrases[0]);
  const indexRef = useRef(0);
  const charRef = useRef(0);
  const deletingRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const tick = () => {
      const phrase = phrases[indexRef.current % phrases.length];
      if (!deletingRef.current) {
        charRef.current += 1;
        setText(phrase.slice(0, charRef.current));
        if (charRef.current >= phrase.length) {
          deletingRef.current = true;
          return HOLD_MS;
        }
        return TYPE_MS;
      } else {
        charRef.current -= 1;
        setText(phrase.slice(0, charRef.current));
        if (charRef.current <= 0) {
          deletingRef.current = false;
          indexRef.current += 1;
        }
        return DELETE_MS;
      }
    };
    let timeoutId: ReturnType<typeof setTimeout>;
    const run = () => {
      const delay = tick();
      timeoutId = setTimeout(run, delay);
    };
    // Deferred (not called synchronously here) so the first setText call
    // happens inside the timer callback, not directly in the effect body.
    timeoutId = setTimeout(run, TYPE_MS);
    return () => clearTimeout(timeoutId);
  }, [phrases, prefersReducedMotion]);

  return text;
}

// HOME-02 (Figma 182:555) — borderless header search. Idle state shows an
// animated typing-effect prompt (own cursor bar, not a real text caret).
// Clicking swaps in a real, plain <input> in the exact same visual spot —
// no border/outline anywhere (per spec), matching the Figma reference which
// never shows a boxed field, just editable text — and opens the full-screen
// results overlay (rendered by SiteChrome, which owns the shared open
// state). Escape or blur collapses back to the idle animated state.
//
// query/onQueryChange are lifted to SiteChrome (not local state) because
// on mobile this component's own inline input has no room to actually
// show (icon-only trigger, see .site-header-start's mobile CSS) — the
// real typing happens in a second input rendered by SearchResultsOverlay,
// pinned to the bottom of the screen instead. Both inputs share one query
// value; only one is ever visible at a time (CSS, by breakpoint), so
// there's nothing to keep in sync between them beyond the shared state.
export function SearchTrigger({
  isOpen,
  onOpen,
  onClose,
  query,
  onQueryChange,
}: {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  query: string;
  onQueryChange: (value: string) => void;
}) {
  const { locale } = useLocale();
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const typedText = useTypingEffect(SEARCH_PLACEHOLDERS[locale], prefersReducedMotion);

  function expand() {
    onOpen();
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  }

  function collapse() {
    onClose();
    triggerRef.current?.focus();
  }

  if (!isOpen) {
    return (
      <button
        ref={triggerRef}
        type="button"
        className="search-trigger-idle"
        onClick={expand}
        aria-label={NAV.search[locale]}
      >
        <Search size={20} aria-hidden />
        <span className="search-trigger-text">
          {typedText}
          <span className="search-trigger-cursor" aria-hidden>
            |
          </span>
        </span>
      </button>
    );
  }

  return (
    <div className="search-trigger-idle search-trigger-active">
      <Search size={20} aria-hidden />
      {/* Hidden on mobile via .site-header .search-trigger-input (no room
          for it there) — the real input for that breakpoint lives in
          SearchResultsOverlay instead, pinned to the bottom of the
          screen. The icon above stays visible either way. */}
      <input
        ref={inputRef}
        type="text"
        className="search-trigger-input"
        placeholder={SEARCH_PLACEHOLDERS[locale][0]}
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape") collapse();
        }}
        aria-label={NAV.search[locale]}
      />
    </div>
  );
}
