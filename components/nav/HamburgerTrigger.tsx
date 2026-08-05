"use client";

import { MenuIcon } from "@/components/nav/icons";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { NAV } from "@/lib/i18n/translations";

// Figma 164:184 — icon + visible "Menu" text (not an icon-only control).
export function HamburgerTrigger({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) {
  const { locale } = useLocale();
  return (
    <button
      type="button"
      className="hamburger-trigger"
      aria-label="Open menu"
      aria-expanded={isOpen}
      onClick={onClick}
    >
      <MenuIcon />
      <span>{NAV.menu[locale]}</span>
    </button>
  );
}
