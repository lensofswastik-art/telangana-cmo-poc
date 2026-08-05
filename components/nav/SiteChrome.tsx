"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MobileNav } from "@astryxdesign/core/MobileNav";
import { Marquee } from "@/components/nav/Marquee";
import { HeaderLockup } from "@/components/nav/HeaderLockup";
import { SearchTrigger } from "@/components/nav/SearchTrigger";
import { SearchResultsOverlay } from "@/components/nav/SearchResultsOverlay";
import { LanguagePill } from "@/components/nav/LanguagePill";
import { LanguageOverlay, LANGUAGES, type LanguageOption } from "@/components/nav/LanguageOverlay";
import { HamburgerTrigger } from "@/components/nav/HamburgerTrigger";
import { PrimaryNavRow } from "@/components/nav/PrimaryNavRow";
import { SecondaryMenu } from "@/components/nav/SecondaryMenu";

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
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageOption["code"]>("en");
  const [navbarHeight, setNavbarHeight] = useState(0);
  const headerRef = useRef<HTMLElement>(null);
  const langTriggerRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const isHomepage = pathname === "/";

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

  useEffect(() => {
    // Deferred via setTimeout(0) rather than called synchronously here, so
    // the first setState happens inside a timer callback, not directly in
    // the effect body (react-hooks/set-state-in-effect).
    if (!isHomepage) {
      const id = setTimeout(() => {
        setIsScrolled(true);
        setIsPastHero(true);
      }, 0);
      return () => clearTimeout(id);
    }
    function onScroll() {
      const y = window.scrollY;
      setIsScrolled(y > 10);
      setIsPastHero(y > window.innerHeight * 0.85);
    }
    const id = setTimeout(onScroll, 0);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(id);
      window.removeEventListener("scroll", onScroll);
    };
  }, [isHomepage]);

  const chromeClass = [
    "site-chrome",
    isHomepage && "site-chrome-hero-page",
    isScrolled && "site-chrome-scrolled",
    isPastHero && "site-chrome-past-hero",
    (isSearchOpen || isLangOpen) && "site-chrome-overlay-open",
  ]
    .filter(Boolean)
    .join(" ");

  // Only one overlay (search results / language picker) at a time — both
  // are position:fixed over the same area below the navbar.
  function openSearch() {
    setIsLangOpen(false);
    setIsSearchOpen(true);
  }

  function openLang() {
    setIsSearchOpen(false);
    setIsLangOpen((open) => !open);
  }

  // Returns focus to the trigger button before hiding the overlay — a chip
  // can still have focus at the moment of close (selecting it via click or
  // keyboard), and applying aria-hidden to an ancestor of the focused
  // element is an a11y violation (confirmed via a live browser warning).
  function closeLang() {
    setIsLangOpen(false);
    langTriggerRef.current?.focus();
  }

  const selectedLanguageLabel =
    LANGUAGES.find((lang) => lang.code === selectedLanguage)?.label ?? "English";

  return (
    <div
      className={chromeClass}
      style={{ "--navbar-height": `${navbarHeight}px` } as React.CSSProperties}
    >
      <Marquee isHidden={isHomepage && isScrolled} />
      <header className="site-header" ref={headerRef}>
        <div className="site-header-row">
          <div className="site-header-slot site-header-start">
            <SearchTrigger
              isOpen={isSearchOpen}
              onOpen={openSearch}
              onClose={() => setIsSearchOpen(false)}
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
            <HamburgerTrigger isOpen={isMenuOpen} onClick={() => setIsMenuOpen(true)} />
          </div>
        </div>
        <div className="site-header-divider" />
        <PrimaryNavRow />
      </header>
      <SearchResultsOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        topOffset={navbarHeight}
      />
      <LanguageOverlay
        isOpen={isLangOpen}
        onClose={closeLang}
        topOffset={navbarHeight}
        selected={selectedLanguage}
        onSelect={setSelectedLanguage}
      />
      <main>{children}</main>
      <MobileNav isOpen={isMenuOpen} onOpenChange={setIsMenuOpen} side="end" header="Menu">
        <SecondaryMenu />
      </MobileNav>
    </div>
  );
}
