"use client";

import { SideNavSection, SideNavItem } from "@astryxdesign/core/SideNav";
import { Divider } from "@astryxdesign/core/Divider";
import { HStack } from "@astryxdesign/core/Stack";
import { Link } from "@/components/atoms/Link";

// MOL-05 — hamburger off-canvas menu: everything that isn't one of the four
// primary audience items. Language switcher visually present, functionally
// inert until Phase 4 (I18N-01..05) — renders locale="en" state only.
const GOVERNMENT_STRUCTURE = [
  { label: "Legislature", href: "/legislature" },
  { label: "Judiciary", href: "/judiciary" },
  { label: "Departments", href: "/departments" },
  { label: "RTI", href: "/rti" },
  { label: "About Telangana", href: "/about-telangana" },
];

const LANGUAGES = [
  { code: "en", label: "EN" },
  { code: "te", label: "TE" },
  { code: "hi", label: "HI" },
  { code: "ur", label: "UR" },
];

export function SecondaryMenu() {
  return (
    <>
      <SideNavSection title="Government structure">
        {GOVERNMENT_STRUCTURE.map((item) => (
          <SideNavItem key={item.href} label={item.label} href={item.href} />
        ))}
      </SideNavSection>
      <Divider />
      <SideNavSection title="Language">
        <HStack gap={2} className="language-toggle" paddingInline={4}>
          {LANGUAGES.map((lang) => (
            <Link
              key={lang.code}
              href="#"
              variant="nav"
              onClick={(e) => e.preventDefault()}
              className={lang.code === "en" ? "language-toggle-active" : undefined}
              aria-current={lang.code === "en" ? "true" : undefined}
            >
              {lang.label}
            </Link>
          ))}
        </HStack>
      </SideNavSection>
      <Divider />
      <SideNavSection title="Accessibility">
        <SideNavItem label="Accessibility statement" href="/accessibility" />
      </SideNavSection>
      <SideNavItem label="Emergency: 100" href="tel:100" />
    </>
  );
}
