export interface PartnerLogo {
  src: string;
  alt: string;
  height: number;
}

// Partner/integration logo strip between AudiencePathways and
// GrowthHighlights (Figma 219:2184). Heights are each logo's natural
// display height so they read at a consistent visual weight side by side
// despite very different source aspect ratios.
export const PARTNER_LOGOS: PartnerLogo[] = [
  { src: "/figma-assets/partner-digilocker.svg", alt: "DigiLocker", height: 44 },
  { src: "/figma-assets/partner-aadhaar.svg", alt: "Aadhaar", height: 64 },
  { src: "/figma-assets/partner-telangana-zarurtana.png", alt: "Telangana Zarurtana", height: 76 },
  { src: "/figma-assets/partner-open-data.png", alt: "Open Data Telangana", height: 40 },
  { src: "/figma-assets/partner-india-gov.png", alt: "India.gov.in", height: 72 },
];
