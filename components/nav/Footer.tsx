"use client";

import { forwardRef } from "react";
import {
  FacebookIcon,
  XIcon,
  InstagramIcon,
  YoutubeIcon,
  WhatsappIcon,
  NewsArrowIcon,
  ArrowUpIcon,
} from "@/components/nav/icons";
import { getFooterColumns, getFooterLeaders } from "@/components/nav/footerData";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { FOOTER, HERO } from "@/lib/i18n/translations";

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

const SOCIAL_LINKS = [
  { Icon: FacebookIcon, label: "Facebook" },
  { Icon: XIcon, label: "X (Twitter)" },
  { Icon: InstagramIcon, label: "Instagram" },
  { Icon: YoutubeIcon, label: "YouTube" },
  { Icon: WhatsappIcon, label: "WhatsApp" },
];

// Site-wide footer (Figma 238:866). Persistent chrome (rendered once in
// SiteChrome, right after <main>), like the header — not homepage-only.
// forwardRef: on the homepage this is position:fixed, invisible until
// SiteChrome's scroll handler flips .site-chrome-footer-revealed on (see
// globals.css) — the CM Relief Fund → Footer reveal effect. SiteChrome
// measures this element's real height (ResizeObserver, same pattern as
// --navbar-height) to size .footer-reveal-spacer and compute the reveal
// trigger point.
export const Footer = forwardRef<HTMLElement>(function Footer(_props, ref) {
  const { locale } = useLocale();
  const columns = getFooterColumns(locale);
  const leaders = getFooterLeaders(locale);

  return (
    <footer className="site-footer" ref={ref}>
      <div className="site-footer-inner">
        <div className="site-footer-top">
          <div className="site-footer-marks">
            <img src="/logos/image 11-1.png" alt="State emblem of Telangana" className="site-footer-mark site-footer-mark-emblem" />
            <img src="/logos/telangana-rising-logo.png" alt="Telangana Rising" className="site-footer-mark site-footer-mark-rising" />
          </div>
          <a href="#" className="site-footer-cta">
            <span className="site-footer-cta-icon">
              <img src="/figma-assets/meeseva-icon.svg" alt="" aria-hidden />
            </span>
            <span className="site-footer-cta-label">{FOOTER.cta[locale]}</span>
            <span className="site-footer-cta-arrow">
              <NewsArrowIcon />
            </span>
          </a>
        </div>

        <div className="site-footer-middle">
          <div className="site-footer-columns">
            {columns.map((column) => (
              <div className="site-footer-column" key={column.title}>
                <p className="site-footer-column-title">{column.title}</p>
                <ul className="site-footer-column-links">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a href="#">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="site-footer-leaders">
            {leaders.map((leader) => (
              <a href={leader.href} className="site-footer-leader" key={leader.href}>
                <span className="site-footer-leader-info">
                  <img src={leader.photo} alt={leader.name} className="site-footer-leader-photo" />
                  <span className="site-footer-leader-text">
                    <span className="site-footer-leader-title">{leader.title}</span>
                    <span className="site-footer-leader-name">{leader.name}</span>
                  </span>
                </span>
                <span className="site-footer-leader-arrow" aria-hidden>
                  <NewsArrowIcon />
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="site-footer-bottom">
          <div className="site-footer-bottom-row">
            <div className="site-footer-social-group">
              <div className="site-footer-social">
                {SOCIAL_LINKS.map(({ Icon, label }) => (
                  <a href="#" className="site-footer-social-link" aria-label={label} key={label}>
                    <Icon />
                  </a>
                ))}
              </div>
              {/* Handcrafted-by credit (Figma 245:1965) — intentionally not
                  localized, same as elsewhere on this site a proper-name/
                  attribution stays as-authored regardless of locale. */}
              <div className="site-footer-watermark">
                <img src="/videos/HD%20Mascot.gif" alt="" aria-hidden className="site-footer-watermark-mascot" />
                <p className="site-footer-watermark-text">
                  <span className="site-footer-watermark-muted">Handcrafted</span>
                  <span> by </span>
                  <span className="site-footer-watermark-bold">Happening</span>
                </p>
              </div>
            </div>
            <p className="site-footer-copyright">{FOOTER.copyright[locale]}</p>
          </div>
          <div className="site-footer-divider" />
        </div>

        <div className="site-footer-back-to-top-row">
          <button
            type="button"
            className="site-footer-back-to-top"
            onClick={scrollToTop}
            aria-label={FOOTER.backToTop[locale]}
          >
            <ArrowUpIcon />
          </button>
        </div>

        <div className="site-footer-ghost-wrap" aria-hidden>
          <p className="site-footer-ghost">{HERO.headline[locale]}</p>
        </div>
      </div>
    </footer>
  );
});
