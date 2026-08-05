"use client";

import { SideNavSection, SideNavItem } from "@astryxdesign/core/SideNav";
import { Divider } from "@astryxdesign/core/Divider";
import { HStack } from "@astryxdesign/core/Stack";
import { Link } from "@/components/atoms/Link";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { NAV, SECONDARY_MENU } from "@/lib/i18n/translations";
import type { Locale } from "@/lib/i18n/translations";

// MOL-05 — hamburger off-canvas menu: everything that isn't one of the four
// primary audience items. Language switcher now actually drives the
// site-wide LocaleContext (was visually present but inert).
const GOVERNMENT_STRUCTURE = [
  { label: NAV.legislature, href: "/legislature" },
  { label: NAV.judiciary, href: "/judiciary" },
  { label: NAV.departments, href: "/departments" },
  { label: NAV.rti, href: "/rti" },
  { label: NAV.about, href: "/about-telangana" },
];

const LANGUAGES: { code: Locale; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "te", label: "TE" },
  { code: "hi", label: "HI" },
];

export function SecondaryMenu() {
  const { locale, setLocale } = useLocale();

  return (
    <>
      <SideNavSection title={SECONDARY_MENU.governmentStructureTitle[locale]}>
        {GOVERNMENT_STRUCTURE.map((item) => (
          <SideNavItem key={item.href} label={item.label[locale]} href={item.href} />
        ))}
      </SideNavSection>
      <Divider />
      <SideNavSection title={SECONDARY_MENU.languageTitle[locale]}>
        <HStack gap={2} className="language-toggle" paddingInline={4}>
          {LANGUAGES.map((lang) => (
            <Link
              key={lang.code}
              href="#"
              variant="nav"
              onClick={(e) => {
                e.preventDefault();
                setLocale(lang.code);
              }}
              className={lang.code === locale ? "language-toggle-active" : undefined}
              aria-current={lang.code === locale ? "true" : undefined}
            >
              {lang.label}
            </Link>
          ))}
        </HStack>
      </SideNavSection>
      <Divider />
      <SideNavSection title={SECONDARY_MENU.accessibilityTitle[locale]}>
        <SideNavItem label={SECONDARY_MENU.accessibilityStatement[locale]} href="/accessibility" />
      </SideNavSection>
      <SideNavItem label={SECONDARY_MENU.emergency[locale]} href="tel:100" />
    </>
  );
}
