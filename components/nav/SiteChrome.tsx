"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Marquee } from "@/components/nav/Marquee";
import { AccessibilityToggles } from "@/components/nav/AccessibilityToggles";
import { HeaderLockup } from "@/components/nav/HeaderLockup";
import { SearchTrigger } from "@/components/nav/SearchTrigger";
import { SearchResultsOverlay } from "@/components/nav/SearchResultsOverlay";
import { LanguagePill } from "@/components/nav/LanguagePill";
import { LanguageOverlay, LANGUAGES } from "@/components/nav/LanguageOverlay";
import { HamburgerTrigger } from "@/components/nav/HamburgerTrigger";
import { PrimaryNavRow } from "@/components/nav/PrimaryNavRow";
import { MenuPanel } from "@/components/nav/MenuPanel";
import { Footer } from "@/components/nav/Footer";
import { useLocale } from "@/lib/i18n/LocaleContext";

// "Global chrome" — persistent on every page. Figma-revamp rewrite: dropped
// Astryx's AppShell (its `mobileNav`/`height="auto"` sticky mechanisms
// fought two real requirements here — see lib/theme.ts-adjacent history —
// so the chrome is hand-built for direct control over the scroll-driven
// transparent -> fixed/solid transition the Figma spec calls for).
//
// Scroll behavior (homepage only — inner pages render solid/static from the
// start, matching HOME-12):
//   scrollY > 10   -> marquee hides, header+nav become position:fixed,
//                      header emblem scales down slightly
//   scrollY > 1 viewport height (~past the hero) -> header+nav background
//                      goes solid #E5E1D7, the header/nav divider line
//                      changes to #113A25
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { locale, setLocale } = useLocale();
  const [navbarHeight, setNavbarHeight] = useState(0);
  const [footerHeight, setFooterHeight] = useState(0);
  const [isFooterRevealed, setIsFooterRevealed] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const langTriggerRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const isHomepage = pathname === "/";

  // On a hard refresh, the browser's default scrollRestoration ("auto")
  // snaps back to wherever the user had scrolled to before reloading —
  // e.g. landing on News & Press instead of the Hero, which defeats the
  // "always lands on Hero" pitch requirement. SiteChrome mounts once per
  // full page load (it lives in the (site) layout, not per-route), so
  // this runs exactly once per reload/first load, never on client-side
  // route transitions. useLayoutEffect (not useEffect) so the corrective
  // scrollTo happens before the browser paints the restored position.
  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  // Measures the real rendered navbar height (marquee + header + nav row)
  // rather than hardcoding Figma's px values, so the search overlay's top
  // offset stays correct across breakpoints and scroll/solid header states.
  // Also exposed as --navbar-height below — full-viewport sections (e.g.
  // AudiencePathways) need it to know how much of the screen the fixed
  // header actually covers.
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const update = () => setNavbarHeight(el.getBoundingClientRect().bottom);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [isScrolled]);

  // Measures the footer's real rendered height the same way navbarHeight
  // is measured above. Needed for two things: sizing .footer-reveal-spacer
  // (app/(site)/page.tsx, right after <CMReliefFund />) so the fixed
  // footer's reveal doesn't change total scrollable height, and computing
  // the reveal trigger point in the scroll handler below. The footer stays
  // measurable via getBoundingClientRect even while visibility:hidden
  // (see .site-chrome-hero-page .site-footer in globals.css) — hidden
  // elements keep their layout box, only paint is suppressed.
  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const update = () => setFooterHeight(el.getBoundingClientRect().height);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    // Deferred via setTimeout(0) rather than called synchronously here, so
    // the first setState happens inside a timer callback, not directly in
    // the effect body (react-hooks/set-state-in-effect).
    if (!isHomepage) {
      const id = setTimeout(() => {
        setIsScrolled(true);
        setIsPastHero(true);
        setIsFooterRevealed(true);
      }, 0);
      return () => clearTimeout(id);
    }
    function onScroll() {
      const y = window.scrollY;
      setIsScrolled(y > 10);
      setIsPastHero(y > window.innerHeight * 0.85);
      // CM Relief Fund → Footer reveal (see .footer-reveal-spacer and
      // .site-chrome-hero-page .site-footer in globals.css). The footer is
      // position:fixed but starts invisible (visibility/opacity hidden),
      // so at every scroll position before this it simply isn't painted —
      // no bleed-through of earlier sections (Hero included). It's flipped
      // visible, and stays that way, from the exact scroll position where
      // CMReliefFund's own bottom edge would otherwise start leaving a gap
      // at the bottom of the viewport (i.e. the transparent
      // .footer-reveal-spacer that follows it would start showing) — a
      // pure sticky/negative-margin approach was tried first (matching
      // the earlier hero/stats-news technique) but proved mathematically
      // incapable of a full reveal for a last-in-document element: any
      // scroll room "borrowed" via negative margin is also removed from
      // total document height, so the borrowed amount is permanently
      // unreachable no matter its size. Since document height here is
      // exactly CMReliefFund's-end + footerHeight (the spacer), that
      // trigger point is scrollHeight - footerHeight - viewportHeight.
      const doc = document.documentElement;
      const triggerY = doc.scrollHeight - footerHeight - window.innerHeight;
      setIsFooterRevealed(footerHeight > 0 && y >= triggerY);
    }
    const id = setTimeout(onScroll, 0);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(id);
      window.removeEventListener("scroll", onScroll);
    };
  }, [isHomepage, footerHeight]);

  const chromeClass = [
    "site-chrome",
    isHomepage && "site-chrome-hero-page",
    isScrolled && "site-chrome-scrolled",
    isPastHero && "site-chrome-past-hero",
    isFooterRevealed && "site-chrome-footer-revealed",
    (isSearchOpen || isLangOpen || isMenuOpen) && "site-chrome-overlay-open",
  ]
    .filter(Boolean)
    .join(" ");

  // Only one overlay (search results / language picker / menu panel) at a
  // time — search and language are position:fixed over the same area
  // below the navbar; the menu panel is full-height and would sit over
  // both anyway.
  function openSearch() {
    setIsLangOpen(false);
    setIsMenuOpen(false);
    setIsSearchOpen(true);
  }

  function openLang() {
    setIsSearchOpen(false);
    setIsMenuOpen(false);
    setIsLangOpen((open) => !open);
  }

  function openMenu() {
    setIsSearchOpen(false);
    setIsLangOpen(false);
    setIsMenuOpen(true);
  }

  // Returns focus to the trigger button before hiding the overlay — a chip
  // can still have focus at the moment of close (selecting it via click or
  // keyboard), and applying aria-hidden to an ancestor of the focused
  // element is an a11y violation (confirmed via a live browser warning).
  function closeLang() {
    setIsLangOpen(false);
    langTriggerRef.current?.focus();
  }

  const selectedLanguageLabel = LANGUAGES.find((lang) => lang.code === locale)?.label ?? "English";

  return (
    <div
      className={chromeClass}
      style={
        {
          "--navbar-height": `${navbarHeight}px`,
          "--footer-height": `${footerHeight}px`,
        } as React.CSSProperties
      }
    >
      <Marquee isHidden={isHomepage && isScrolled} />
      <header className="site-header" ref={headerRef}>
        <div className="site-header-row">
          <div className="site-header-slot site-header-start">
            <AccessibilityToggles />
            <SearchTrigger
              isOpen={isSearchOpen}
              onOpen={openSearch}
              onClose={() => setIsSearchOpen(false)}
              query={searchQuery}
              onQueryChange={setSearchQuery}
            />
          </div>
          <div className="site-header-slot site-header-center">
            <HeaderLockup />
          </div>
          <div className="site-header-slot site-header-end">
            <LanguagePill
              isOpen={isLangOpen}
              onToggle={openLang}
              selectedLabel={selectedLanguageLabel}
              triggerRef={langTriggerRef}
            />
            <HamburgerTrigger isOpen={isMenuOpen} onClick={openMenu} />
          </div>
        </div>
        <div className="site-header-divider" />
        <PrimaryNavRow />
      </header>
      <SearchResultsOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        topOffset={navbarHeight}
        query={searchQuery}
        onQueryChange={setSearchQuery}
      />
      <LanguageOverlay
        isOpen={isLangOpen}
        onClose={closeLang}
        topOffset={navbarHeight}
        selected={locale}
        onSelect={setLocale}
      />
      <main>{children}</main>
      <Footer ref={footerRef} />
      <MenuPanel isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  );
}
