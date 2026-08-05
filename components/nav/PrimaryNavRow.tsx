"use client";

import { usePathname } from "next/navigation";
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
  return (
    <div className="primary-nav-collapse">
      <nav className="primary-nav-row" aria-label="Primary">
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
    </div>
  );
}
