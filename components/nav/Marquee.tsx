"use client";

// Figma-exact ticker ("Marquee"): solid #113A25 background, cream uppercase
// text, the provided sun/mandala motif as the item separator (Figma
// 164:91 — inverted from the original cream-bg/ink-text pairing). Hides
// entirely once the page scrolls (isHidden), per the new scroll spec —
// distinct from Phase 1's Ticker component (kept for the /design-system
// preview), this one has no pause control since it no longer moves/rotates
// on its own — it's a static repeating row, motion isn't the concern here.
const ANNOUNCEMENTS_EN = [
  "Emergency contact: 2134096745",
  "Apply for the Aasara pension scheme before 30 September",
];

const ANNOUNCEMENTS_UR = [
  "ایمرجنسی رابطہ: 2134096745",
  "آسرا پنشن اسکیم کے لیے 30 ستمبر سے پہلے درخواست دیں",
];

function Motif() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="marquee-motif"
      aria-hidden
    >
      <path
        d="M10 0C15.5228 0 20 4.47715 20 10C20 15.5228 15.5228 20 10 20C4.47715 20 0 15.5228 0 10C0 4.47715 4.47715 0 10 0ZM10 1.6582C9.18719 1.6582 8.46988 3.08883 8.04102 5.27148C6.19455 4.03152 4.6763 3.52689 4.10156 4.10156C3.52685 4.67628 4.0315 6.19452 5.27148 8.04102C3.0888 8.46987 1.6582 9.18718 1.6582 10C1.6582 10.8128 3.08891 11.5291 5.27148 11.958C4.03117 13.8048 3.52678 15.3237 4.10156 15.8984C4.67635 16.4731 6.19435 15.9677 8.04102 14.7275C8.46985 16.9107 9.18707 18.3418 10 18.3418C10.8129 18.3418 11.5292 16.9106 11.958 14.7275C13.805 15.968 15.3236 16.4733 15.8984 15.8984C16.4732 15.3236 15.968 13.805 14.7275 11.958C16.9106 11.5292 18.3418 10.8129 18.3418 10C18.3418 9.18707 16.9107 8.46985 14.7275 8.04102C15.9677 6.19438 16.4731 4.67634 15.8984 4.10156C15.3237 3.52678 13.8048 4.03121 11.958 5.27148C11.5291 3.08896 10.8128 1.65824 10 1.6582Z"
        fill="currentColor"
      />
      <path
        d="M13 10C13 11.6569 11.6569 13 10 13C8.34315 13 7 11.6569 7 10C7 8.34315 8.34315 7 10 7C11.6569 7 13 8.34315 13 10Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Marquee({
  locale = "en",
  isHidden = false,
}: {
  locale?: "en" | "ur";
  isHidden?: boolean;
}) {
  const items = locale === "ur" ? ANNOUNCEMENTS_UR : ANNOUNCEMENTS_EN;
  // Repeated enough times that the row is comfortably wider than any real
  // viewport (so there's no visible gap before the loop repeats on wide
  // screens) — REPEAT must stay even so translateX(-50%) still lands
  // exactly on a repeat boundary, keeping the loop seamless.
  const REPEAT = 8;
  const loop = Array.from({ length: REPEAT }, () => items).flat();

  return (
    <div className={`marquee${isHidden ? " marquee-hidden" : ""}`} aria-hidden={isHidden}>
      <div className="marquee-viewport">
        <div className="marquee-row">
          {loop.map((text, i) => (
            <span className="marquee-item" key={i}>
              <span className="marquee-text">{text}</span>
              <Motif />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
