import type { Locale } from "@/lib/i18n/translations";
import { FOOTER } from "@/lib/i18n/translations";

export interface FooterColumn {
  title: string;
  links: string[];
}

export function getFooterColumns(locale: Locale): FooterColumn[] {
  return [
    { title: FOOTER.directoryLinksTitle[locale], links: FOOTER.directoryLinks.map((l) => l[locale]) },
    { title: FOOTER.emergencyContactsTitle[locale], links: FOOTER.emergencyContacts.map((l) => l[locale]) },
    { title: FOOTER.mediaTitle[locale], links: FOOTER.media.map((l) => l[locale]) },
  ];
}

export interface FooterLeader {
  title: string;
  name: string;
  photo: string;
  href: string;
}

// Names are proper nouns and stay as-authored across locales.
export function getFooterLeaders(locale: Locale): FooterLeader[] {
  return [
    { title: FOOTER.governorTitle[locale], name: "Shri Shiv Pratap Shukla", photo: "/figma-assets/governor.png", href: "/governor" },
    { title: FOOTER.cmTitle[locale], name: "Shri Anumula Revanth Reddy", photo: "/figma-assets/cm.png", href: "/chief-minister" },
  ];
}
