"use client";

import { usePathname } from "next/navigation";
import { Link } from "@/components/atoms/Link";

// HOME-10 (Figma revamp) — flat 10-item nav row, matching the Figma
// reference exactly (supersedes the earlier 4-item-row + hamburger-secondary
// split). The hamburger's off-canvas menu still exists alongside this
// (Figma shows both simultaneously) as a general secondary/utility menu.
const ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Government", href: "/government" },
  { label: "Citizens", href: "/citizens" },
  { label: "Business & Investments", href: "/business-investment" },
  { label: "Legislature", href: "/legislature" },
  { label: "Judiciary", href: "/judiciary" },
  { label: "Departments", href: "/departments" },
  { label: "Contacts", href: "/contacts" },
  { label: "RTI", href: "/rti" },
];

export function PrimaryNavRow() {
  const pathname = usePathname();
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
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
