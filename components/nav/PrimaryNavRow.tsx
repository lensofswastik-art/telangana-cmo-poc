"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@/components/atoms/Link";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { NAV } from "@/lib/i18n/translations";

// HOME-10 (Figma revamp) — flat 10-item nav row, matching the Figma
// reference exactly (supersedes the earlier 4-item-row + hamburger-secondary
// split). The hamburger's off-canvas menu still exists alongside this
// (Figma shows both simultaneously) as a general secondary/utility menu.
const ITEMS = [
  { label: NAV.home, href: "/" },
  { label: NAV.about, href: "/about" },
  { label: NAV.government, href: "/government" },
  { label: NAV.citizens, href: "/citizens" },
  { label: NAV.business, href: "/business-investment" },
  { label: NAV.legislature, href: "/legislature" },
  { label: NAV.judiciary, href: "/judiciary" },
  { label: NAV.departments, href: "/departments" },
  { label: NAV.contacts, href: "/contacts" },
  { label: NAV.rti, href: "/rti" },
];

export function PrimaryNavRow() {
  const pathname = usePathname();
  const { locale } = useLocale();
  const scrollRef = useRef<HTMLElement>(null);

  // Arrows are only shown on mobile (CSS — see .primary-nav-arrow), where
  // the row switches from flex-wrap to horizontal scroll (10 items don't
  // fit a phone-width row, and wrapping to 3-4 short rows ate a lot of
  // vertical space). Desktop keeps the original wrapping row untouched.
  function scrollByAmount(direction: 1 | -1) {
    scrollRef.current?.scrollBy({ left: direction * 220, behavior: "smooth" });
  }

  return (
    <div className="primary-nav-collapse">
      <div className="primary-nav-scroll-wrap">
        <button
          type="button"
          className="primary-nav-arrow primary-nav-arrow-prev"
          onClick={() => scrollByAmount(-1)}
          aria-label="Scroll navigation left"
        >
          <ChevronLeft size={18} aria-hidden />
        </button>
        <nav className="primary-nav-row" aria-label="Primary" ref={scrollRef}>
          {ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              variant="nav"
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label[locale]}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="primary-nav-arrow primary-nav-arrow-next"
          onClick={() => scrollByAmount(1)}
          aria-label="Scroll navigation right"
        >
          <ChevronRight size={18} aria-hidden />
        </button>
      </div>
    </div>
  );
}
