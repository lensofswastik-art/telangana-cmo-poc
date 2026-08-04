import Image from "next/image";

// HOME-02 (Figma revamp) — single centered state emblem circle. The
// "Telangana Rising" mark moved to the hero's bottom-center rotating-ring
// element (see RotatingRingLogo) per the Figma reference; the header no
// longer carries a separate wordmark next to it.
export function HeaderLockup() {
  return (
    <Image
      src="/logos/image 11-1.png"
      alt="State emblem of Telangana"
      width={80}
      height={80}
      className="header-emblem"
      priority
    />
  );
}
