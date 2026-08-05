"use client";

import { useEffect, useRef } from "react";
import {
  CloseIcon,
  NewsArrowIcon,
  FacebookIcon,
  XIcon,
  InstagramIcon,
  YoutubeIcon,
  WhatsappIcon,
} from "@/components/nav/icons";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { MENU_PANEL } from "@/lib/i18n/translations";

const SOCIAL_LINKS = [
  { Icon: FacebookIcon, label: "Facebook" },
  { Icon: XIcon, label: "X (Twitter)" },
  { Icon: InstagramIcon, label: "Instagram" },
  { Icon: YoutubeIcon, label: "YouTube" },
  { Icon: WhatsappIcon, label: "WhatsApp" },
];

// Hamburger menu panel (Figma 186:467) — hand-built rather than Astryx's
// MobileNav: that component always renders its own header row and close
// button (fixed theme colors/spacing, own "close" icon) with no way to
// suppress them, which can't reach this design's specific look (80%-black
// 30px-blur backdrop, 40px Fraunces "Menu" title, the exact cross icon
// supplied for this task, the highlighted first item, the CTA pinned at
// the bottom with its own big gap from the list) — same reasoning
// SiteChrome itself gives for dropping AppShell. Slides from the RIGHT
// (matching the hamburger trigger's own position), matching the search/
// language overlays' existing 80%-black/30px-blur backdrop treatment for
// visual consistency across all three.
export function MenuPanel({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { locale } = useLocale();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    closeButtonRef.current?.focus();
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      className={`menu-panel-backdrop${isOpen ? " menu-panel-backdrop-open" : ""}`}
      aria-hidden={!isOpen}
      onClick={onClose}
    >
      <div className="menu-panel" role="dialog" aria-modal="true" aria-label={MENU_PANEL.title[locale]} onClick={(e) => e.stopPropagation()}>
        <div className="menu-panel-top">
          <div className="menu-panel-header">
            <p className="menu-panel-title">{MENU_PANEL.title[locale]}</p>
            <button
              ref={closeButtonRef}
              type="button"
              className="menu-panel-close"
              onClick={onClose}
              aria-label="Close menu"
              tabIndex={isOpen ? 0 : -1}
            >
              <CloseIcon />
            </button>
          </div>

          <div className="menu-panel-body">
            <nav className="menu-panel-list" aria-label={MENU_PANEL.title[locale]}>
              {MENU_PANEL.items.map((item) => (
                <a key={item.en} href="#" className="menu-panel-item" tabIndex={isOpen ? 0 : -1}>
                  {item[locale]}
                </a>
              ))}
            </nav>

            <div className="menu-panel-social">
              {SOCIAL_LINKS.map(({ Icon, label }) => (
                <a href="#" className="menu-panel-social-link" aria-label={label} key={label} tabIndex={isOpen ? 0 : -1}>
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <a href="/citizens" className="menu-panel-cta" tabIndex={isOpen ? 0 : -1}>
          <span className="menu-panel-cta-icon">
            <img src="/figma-assets/meeseva-icon.svg" alt="" aria-hidden />
          </span>
          <span className="menu-panel-cta-label">{MENU_PANEL.cta[locale]}</span>
          <span className="menu-panel-cta-arrow">
            <NewsArrowIcon />
          </span>
        </a>
      </div>
    </div>
  );
}
