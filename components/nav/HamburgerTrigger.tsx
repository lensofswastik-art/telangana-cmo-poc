import { MenuIcon } from "@/components/nav/icons";

// Figma 164:184 — icon + visible "Menu" text (not an icon-only control).
export function HamburgerTrigger({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className="hamburger-trigger"
      aria-label="Open menu"
      aria-expanded={isOpen}
      onClick={onClick}
    >
      <MenuIcon />
      <span>Menu</span>
    </button>
  );
}
