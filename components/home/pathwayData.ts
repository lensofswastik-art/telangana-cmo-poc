export interface PathwayStat {
  value: string;
  valueLine2?: string;
  label: string;
  // Rendered in full opacity, appended after `label` (which stays muted) —
  // Figma 212:1697's "for 'Ease of Doing Business.'" is two-tone, not one
  // flat muted string.
  labelAccent?: string;
}

export interface PathwayService {
  label: string;
  icon: "meeseva" | "state" | "central" | "users";
}

export interface PathwayPanelData {
  id: string;
  navLabel: string;
  ghostWord: string;
  body: string;
  ctaLabel?: string;
  stats?: PathwayStat[];
  services?: PathwayService[];
  gallery?: boolean;
}

// HOME-04 (Figma 194:1137 + per-tab variants 194:1270, 207:1419/1424/1429/
// 1434/1439/1510). Text lives in lib/i18n/translations.ts (PATHWAYS) keyed
// per-locale — this resolver just merges that text with the structural
// shape (icons, gallery flag, stat pairing) that doesn't vary by locale.
import type { Locale } from "@/lib/i18n/translations";
import { PATHWAYS } from "@/lib/i18n/translations";

export function getPathwayPanels(locale: Locale): PathwayPanelData[] {
  const p = PATHWAYS.panels;
  const readMore = PATHWAYS.readMore[locale];
  const exploreTourism = PATHWAYS.exploreTourism[locale];

  return [
    {
      id: "about",
      navLabel: p.about.navLabel[locale],
      ghostWord: p.about.ghostWord[locale],
      body: p.about.body[locale],
      ctaLabel: readMore,
      gallery: true,
    },
    {
      id: "citizen-services",
      navLabel: p.citizenServices.navLabel[locale],
      ghostWord: p.citizenServices.ghostWord[locale],
      body: p.citizenServices.body[locale],
      services: [
        { label: p.citizenServices.serviceGetCitizen[locale], icon: "meeseva" },
        { label: p.citizenServices.serviceGetState[locale], icon: "state" },
        { label: p.citizenServices.serviceGetCentral[locale], icon: "central" },
        { label: p.citizenServices.servicePublicUtility[locale], icon: "users" },
      ],
    },
    {
      id: "invest",
      navLabel: p.invest.navLabel[locale],
      ghostWord: p.invest.ghostWord[locale],
      body: p.invest.body[locale],
      stats: [
        {
          value: p.invest.statTop3[locale],
          valueLine2: p.invest.statTop3Line2[locale],
          label: p.invest.statTop3Label[locale],
          labelAccent: p.invest.statTop3Accent[locale],
        },
        {
          value: p.invest.statGsdp[locale],
          valueLine2: p.invest.statGsdpLine2[locale],
          label: p.invest.statGsdpLabel[locale],
        },
      ],
      ctaLabel: readMore,
    },
    {
      id: "working",
      navLabel: p.working.navLabel[locale],
      ghostWord: p.working.ghostWord[locale],
      body: p.working.body[locale],
      stats: [
        { value: p.working.statJobs[locale], label: p.working.statJobsLabel[locale] },
        { value: p.working.statSectors[locale], label: p.working.statSectorsLabel[locale] },
        { value: p.working.statParticipation[locale], label: p.working.statParticipationLabel[locale] },
      ],
      ctaLabel: readMore,
    },
    {
      id: "living",
      navLabel: p.living.navLabel[locale],
      ghostWord: p.living.ghostWord[locale],
      body: p.living.body[locale],
      ctaLabel: readMore,
    },
    {
      id: "visiting",
      navLabel: p.visiting.navLabel[locale],
      ghostWord: p.visiting.ghostWord[locale],
      body: p.visiting.body[locale],
      ctaLabel: exploreTourism,
    },
    {
      id: "learning",
      navLabel: p.learning.navLabel[locale],
      ghostWord: p.learning.ghostWord[locale],
      body: p.learning.body[locale],
      ctaLabel: exploreTourism,
    },
  ];
}
