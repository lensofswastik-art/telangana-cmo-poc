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
// 1434/1439/1510) — copy is verbatim from the design, including "Explore
// tourism" as the Visiting/Learning CTA label (kept as-authored rather than
// "corrected" to "Explore learning" for Learning — not ours to invent).
export const PATHWAY_PANELS: PathwayPanelData[] = [
  {
    id: "about",
    navLabel: "About Telangana",
    ghostWord: "Telangana",
    body: "as a geographical and political entity was born on June 2, 2014 as the 29th and the youngest state in Union of India. As an economic, social, cultural and historical entity it has a glorious history of at least two thousand five hundred years or more.",
    ctaLabel: "Read more",
    gallery: true,
  },
  {
    id: "citizen-services",
    navLabel: "Citizen Services",
    ghostWord: "Services",
    body: "Explore all the citizen benefits through administrations",
    services: [
      { label: "Get Citizen Services", icon: "meeseva" },
      { label: "Get State Services", icon: "state" },
      { label: "Get Central Services", icon: "central" },
      { label: "Public Utility Forms", icon: "users" },
    ],
  },
  {
    id: "invest",
    navLabel: "Invest in Telangana",
    ghostWord: "Investment",
    body: "Invest in the fastest growing State in India. Telangana has been at the forefront of development with innovative policy initiatives to encourage the establishment of business ventures and investment.",
    stats: [
      { value: "TOP 3", valueLine2: "STATES", label: "for ", labelAccent: "‘Ease of Doing Business.’" },
      { value: "14.9%", valueLine2: "GSDP Growth", label: "(2018-19)" },
    ],
    ctaLabel: "Read more",
  },
  {
    id: "working",
    navLabel: "Working in Telangana",
    ghostWord: "Work",
    body: "With the employment rate being on the surge and unemployment on a declining trajectory, the state with its promising work culture, affordable travel and connectivity is haven to people looking for work opportunities.",
    stats: [
      { value: "22.5L+", label: "Jobs created" },
      { value: "14", label: "Priority sectors" },
      { value: ">52.43%", label: "Labour Participation Rate" },
    ],
    ctaLabel: "Read more",
  },
  {
    id: "living",
    navLabel: "Living in Telangana",
    ghostWord: "Living",
    body: "Telangana is a rapidly developing state and economy. It ranks first in the country in terms of per capita income which is 3.08 lakhs that is 1.8 times higher than the national average. With quality infrastructure in Transportation, Energy, Communications, Water supply, and Sanitation, affordable living, increasing green cover (7.7% increase in 5 years), pleasant climate, and ever-expanding work opportunities, Telangana is rapidly becoming the most accessible and sought after state to live in.",
    ctaLabel: "Read more",
  },
  {
    id: "visiting",
    navLabel: "Visiting Telangana",
    ghostWord: "Visiting",
    body: "Telangana's rich cultural heritage, history and topography have endowed the state with a variety of tourist destinations, from waterfalls and hills to temples and forts. With affordable travel and stay, a unique albeit delicious blend of South-indian and Nizami cuisines, amusement and adventure parks, hospitality, lakes, historical attractions and medical tourism, Telangana has a little something for every visitor.",
    ctaLabel: "Explore tourism",
  },
  {
    id: "learning",
    navLabel: "Learning in Telangana",
    ghostWord: "Learning",
    body: "Telangana has world class educational institutions that provide quality education in a variety of disciplines and has opportunities in different sectors that one can enter after their education. Students after receiving quality education, are equipped with all the skills required to get into any field of their choice. Telangana has seen an exponential increase in the number of students from the state receiving admissions in numerous reputed institutions across the globe and various other international opportunities is indicative of the quality of education in Telangana.",
    ctaLabel: "Explore tourism",
  },
];
