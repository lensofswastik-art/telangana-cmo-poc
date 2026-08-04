import {
  Hind,
  Hind_Guntur,
  Noto_Nastaliq_Urdu,
  Noto_Sans_Arabic,
  Fraunces,
} from "next/font/google";

// EN (Latin) + HI (Devanagari) — same family, per UI-SPEC FONT-01/02 (Hind
// ships Devanagari glyphs directly; Telugu falls back to Hind Guntur below).
export const hind = Hind({
  weight: ["400", "600"],
  subsets: ["devanagari", "latin"],
  variable: "--font-hind",
  display: "swap",
});

// TE (Telugu) — sibling family in the same Indian Type Foundry superfamily,
// deliberately matched proportions to Hind (UI-SPEC FONT-02).
export const hindGuntur = Hind_Guntur({
  weight: ["400", "600"],
  subsets: ["latin", "telugu"],
  variable: "--font-hind-guntur",
  display: "swap",
});

// UR editorial/headline (Nastaliq) — UI-SPEC FONT-03.
export const notoNastaliqUrdu = Noto_Nastaliq_Urdu({
  weight: ["400", "600"],
  subsets: ["arabic", "latin"],
  variable: "--font-noto-nastaliq-urdu",
  display: "swap",
});

// UR compact UI chrome (nav labels, buttons) — UI-SPEC FONT-04.
export const notoSansArabic = Noto_Sans_Arabic({
  weight: ["400", "600"],
  subsets: ["arabic", "latin"],
  variable: "--font-noto-sans-arabic",
  display: "swap",
});

// Hero "Telangana" headline only (Figma spec) — variable font, SOFT/WONK axes
// applied via CSS font-variation-settings to match the Figma export exactly.
export const fraunces = Fraunces({
  weight: "variable",
  axes: ["SOFT", "WONK", "opsz"],
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});
