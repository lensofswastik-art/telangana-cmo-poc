import type { CmsState, ContentItem, MediaAsset } from "./types";

// Seed content for the dummy CMS. The six published News items are the exact
// copy the homepage carousel shipped with (HOME-07), so a fresh browser shows
// an unchanged homepage until someone edits in /admin. Everything else is
// sample data written for the demo — not real releases or real posts.

const PROFILE_URL = "https://x.com/TelanganaCMO";

function item(partial: Partial<ContentItem> & Pick<ContentItem, "id" | "collection">): ContentItem {
  const date = partial.publishAt ?? "2026-07-02";
  return {
    status: "published",
    language: "en",
    publishAt: date,
    createdAt: `${date}T09:30:00.000Z`,
    updatedAt: `${date}T09:30:00.000Z`,
    author: "CMO Digital Desk",
    title: "",
    excerpt: "",
    body: "",
    coverImage: "",
    category: "",
    tags: [],
    isFeatured: false,
    referenceNo: "",
    department: "",
    attachmentName: "",
    mediaContact: "",
    postUrl: "",
    handle: "@TelanganaCMO",
    source: "manual",
    likes: 0,
    reposts: 0,
    replies: 0,
    views: 0,
    ...partial,
  };
}

const NEWS: ContentItem[] = [
  item({
    id: "news-001",
    collection: "news",
    title:
      "Hon’ble CM Sri A. Revanth Reddy Participated in Sri Ujjaini Mahankali Bonalu Jathara at Secunderabad.",
    excerpt: "అంగరంగ వైభవంగా సాగుతున్న సికంద్రాబాద్ శ్రీ ఉజ్జయిని మహంకాళీ అమ్మవారి...",
    body:
      "The Chief Minister offered prayers at the Sri Ujjaini Mahankali temple during the annual Bonalu Jathara and reviewed arrangements made for devotees.",
    coverImage: "/figma-assets/news-photo-1.png",
    category: "Culture & Festivals",
    tags: ["Bonalu", "Secunderabad"],
    isFeatured: true,
    publishAt: "2026-07-02",
  }),
  item({
    id: "news-002",
    collection: "news",
    language: "te",
    title:
      "సీఐఐ ఉత్తర భారత (CIINR) ప్రతినిధులు ఎంసీఆర్ హెచ్ఆర్డీలోని బోధి పెవిలియన్లో ముఖ్యమంత్రి గారితో సమావేశమయ్యారు.",
    excerpt: "వివిధ రంగాల్లో పెట్టుబడులకు తెలంగాణ సురక్షిత స్థానమని, తెలంగాణకు వచ్చి పెట్టుబడులు...",
    body: "వివిధ రంగాల్లో పెట్టుబడులకు తెలంగాణ సురక్షిత స్థానమని ముఖ్యమంత్రి తెలిపారు.",
    coverImage: "/figma-assets/news-photo-2.png",
    category: "Investment",
    tags: ["CII", "Investment"],
    publishAt: "2026-07-02",
  }),
  item({
    id: "news-003",
    collection: "news",
    language: "te",
    title:
      "రాష్ట్రంలోని తలసేమియా, సికిల్‌సెల్ అనీమియా బాధితులందరికీ పింఛన్లు మంజూరు చేయాలని ముఖ్యమంత్రి శ్రీ ఎ. రేవంత్ రెడ్డి గారు ఆదేశించారు.",
    excerpt:
      "పంచాయతీరాజ్, గ్రామీణాభివృద్ధి శాఖల్పై మంత్రి ధనసరి అనసూయ సీతక్క గారితో కలిసి ముఖ్యమంత్రి...",
    body: "పంచాయతీరాజ్, గ్రామీణాభివృద్ధి శాఖలపై ముఖ్యమంత్రి సమీక్ష నిర్వహించారు.",
    coverImage: "/figma-assets/news-photo-3.png",
    category: "Health & Welfare",
    tags: ["Pensions", "Health"],
    publishAt: "2026-07-02",
  }),
  item({
    id: "news-004",
    collection: "news",
    title: "Telangana Launches New Skill Development Mission for Youth Employment",
    excerpt:
      "The mission aims to train youth annually across emerging sectors including AI, renewable energy, and advanced manufacturing...",
    body:
      "The mission aims to train youth annually across emerging sectors including AI, renewable energy, and advanced manufacturing, in partnership with industry bodies and state universities.",
    coverImage: "/figma-assets/news-photo-1.png",
    category: "Education & Skills",
    tags: ["Youth", "Skills"],
    publishAt: "2026-06-28",
  }),
  item({
    id: "news-005",
    collection: "news",
    title: "Cabinet Approves Irrigation Modernization Package for Farmers",
    excerpt:
      "The package will upgrade canal networks across districts to improve water-use efficiency for the upcoming season...",
    body:
      "The package will upgrade canal networks across districts to improve water-use efficiency for the upcoming season.",
    coverImage: "/figma-assets/news-photo-2.png",
    category: "Agriculture",
    tags: ["Irrigation", "Farmers"],
    publishAt: "2026-06-24",
  }),
  item({
    id: "news-006",
    collection: "news",
    title: "Telangana Signs MoU to Set Up New IT and Innovation Hub in Warangal",
    excerpt:
      "The hub is expected to generate thousands of jobs and attract investment from leading technology companies...",
    body:
      "The hub is expected to generate thousands of jobs and attract investment from leading technology companies.",
    coverImage: "/figma-assets/news-photo-3.png",
    category: "Investment",
    tags: ["IT", "Warangal"],
    publishAt: "2026-06-19",
  }),
  item({
    id: "news-007",
    collection: "news",
    status: "scheduled",
    title: "State-wide Praja Palana Review Meetings to Begin Next Week",
    excerpt: "District collectors will present progress on citizen applications received under Praja Palana...",
    body: "District collectors will present progress on citizen applications received under Praja Palana.",
    coverImage: "/figma-assets/pathway-gallery-1.png",
    category: "Governance",
    tags: ["Praja Palana"],
    publishAt: "2026-12-22",
    updatedAt: "2026-12-17T11:05:00.000Z",
  }),
  item({
    id: "news-008",
    collection: "news",
    status: "draft",
    language: "hi",
    title: "हैदराबाद में नए मेट्रो कॉरिडोर के सर्वेक्षण कार्य की शुरुआत",
    excerpt: "प्रस्तावित कॉरिडोर से शहर के पश्चिमी हिस्से में यातायात सुविधा बेहतर होगी...",
    body: "प्रस्तावित कॉरिडोर से शहर के पश्चिमी हिस्से में यातायात सुविधा बेहतर होगी।",
    coverImage: "/figma-assets/pathway-gallery-2.png",
    category: "Infrastructure",
    tags: ["Metro", "Hyderabad"],
    publishAt: "2026-12-20",
    updatedAt: "2026-12-18T06:40:00.000Z",
  }),
  item({
    id: "news-009",
    collection: "news",
    status: "draft",
    language: "ur",
    title: "حیدرآباد میں نئے سرکاری اسکولوں کے لیے ڈیجیٹل کلاس رومز",
    excerpt: "ریاست بھر کے منتخب اسکولوں میں اسمارٹ کلاس رومز قائم کیے جائیں گے...",
    body: "ریاست بھر کے منتخب اسکولوں میں اسمارٹ کلاس رومز قائم کیے جائیں گے۔",
    coverImage: "/figma-assets/pathway-gallery-3.png",
    category: "Education & Skills",
    tags: ["Schools"],
    publishAt: "2026-12-21",
    updatedAt: "2026-12-16T15:20:00.000Z",
  }),
  item({
    id: "news-010",
    collection: "news",
    status: "archived",
    title: "Registrations Open for State Youth Festival 2026",
    excerpt: "Students from all districts can register for cultural and sports events...",
    body: "Students from all districts can register for cultural and sports events.",
    coverImage: "/figma-assets/news-photo-2.png",
    category: "Culture & Festivals",
    tags: ["Youth"],
    publishAt: "2026-01-10",
  }),
];

const PRESS: ContentItem[] = [
  item({
    id: "press-001",
    collection: "press",
    title: "Chief Minister Reviews Monsoon Preparedness with District Collectors",
    excerpt: "Officials were directed to keep relief teams on standby in low-lying areas...",
    body:
      "Officials were directed to keep relief teams on standby in low-lying areas and to ensure uninterrupted power and drinking water supply.",
    department: "Revenue (Disaster Management)",
    referenceNo: "CMO/PR/2026/0612",
    attachmentName: "PR-0612-monsoon-review.pdf",
    mediaContact: "Chief Public Relations Officer, CMO",
    coverImage: "/figma-assets/pathway-gallery-1.png",
    publishAt: "2026-06-12",
  }),
  item({
    id: "press-002",
    collection: "press",
    language: "te",
    title: "రైతు భరోసా పథకం కింద నిధుల విడుదల",
    excerpt: "అర్హులైన రైతుల ఖాతాల్లో నిధులు జమ చేయాలని అధికారులకు ఆదేశాలు...",
    body: "అర్హులైన రైతుల ఖాతాల్లో నిధులు జమ చేయాలని అధికారులకు ఆదేశాలు జారీ అయ్యాయి.",
    department: "Agriculture & Co-operation",
    referenceNo: "CMO/PR/2026/0605",
    attachmentName: "PR-0605-rythu-bharosa.pdf",
    mediaContact: "Chief Public Relations Officer, CMO",
    coverImage: "/figma-assets/pathway-gallery-2.png",
    publishAt: "2026-06-05",
  }),
  item({
    id: "press-003",
    collection: "press",
    title: "State Signs Agreement to Expand Primary Health Centre Network",
    excerpt: "New centres will be prioritised in tribal and remote mandals...",
    body: "New centres will be prioritised in tribal and remote mandals across the state.",
    department: "Health, Medical & Family Welfare",
    referenceNo: "CMO/PR/2026/0528",
    attachmentName: "PR-0528-phc-network.pdf",
    mediaContact: "Chief Public Relations Officer, CMO",
    coverImage: "/figma-assets/pathway-gallery-3.png",
    publishAt: "2026-05-28",
  }),
  item({
    id: "press-004",
    collection: "press",
    status: "draft",
    title: "Statement on Winter Session of the Legislative Assembly",
    excerpt: "The government will table bills on urban development and skills...",
    body: "The government will table bills on urban development and skills during the session.",
    department: "Legislative Affairs",
    referenceNo: "CMO/PR/2026/1218",
    mediaContact: "Chief Public Relations Officer, CMO",
    publishAt: "2026-12-19",
    updatedAt: "2026-12-18T08:15:00.000Z",
  }),
];

const SOCIAL: ContentItem[] = [
  item({
    id: "social-001",
    collection: "social",
    body:
      "Hon’ble CM Sri A. Revanth Reddy chaired a review meeting on Praja Palana applications at Dr. B.R. Ambedkar Telangana State Secretariat today. #Telangana #PrajaPalana",
    coverImage: "/figma-assets/pathway-gallery-1.png",
    postUrl: PROFILE_URL,
    source: "x",
    likes: 1840,
    reposts: 412,
    replies: 96,
    views: 52300,
    publishAt: "2026-12-17",
  }),
  item({
    id: "social-002",
    collection: "social",
    language: "te",
    body: "ముఖ్యమంత్రి గారు ఈరోజు హైదరాబాద్‌లో నూతన ఆరోగ్య కేంద్రాన్ని ప్రారంభించారు. #Telangana",
    coverImage: "/figma-assets/news-photo-3.png",
    postUrl: PROFILE_URL,
    source: "x",
    likes: 2210,
    reposts: 530,
    replies: 140,
    views: 61800,
    publishAt: "2026-12-16",
  }),
  item({
    id: "social-003",
    collection: "social",
    body:
      "Applications for the State Youth Skill Mission are now open on the Telangana portal. Eligible candidates can apply online. #TelanganaRising",
    postUrl: PROFILE_URL,
    source: "x",
    likes: 960,
    reposts: 288,
    replies: 44,
    views: 30100,
    publishAt: "2026-12-14",
  }),
  item({
    id: "social-004",
    collection: "social",
    body:
      "Hon’ble CM participated in the Bonalu celebrations and wished the people of Telangana prosperity and good health. #Bonalu",
    coverImage: "/figma-assets/news-photo-1.png",
    postUrl: PROFILE_URL,
    source: "x",
    likes: 3420,
    reposts: 905,
    replies: 210,
    views: 98400,
    publishAt: "2026-07-02",
  }),
  item({
    id: "social-005",
    collection: "social",
    status: "draft",
    body:
      "Reminder: the Telangana State Portal is now available in English, తెలుగు, हिन्दी and اردو. Switch languages from the top of any page.",
    source: "manual",
    publishAt: "2026-12-19",
    updatedAt: "2026-12-18T05:10:00.000Z",
  }),
];

const MEDIA: MediaAsset[] = [
  "news-photo-1.png",
  "news-photo-2.png",
  "news-photo-3.png",
  "pathway-gallery-1.png",
  "pathway-gallery-2.png",
  "pathway-gallery-3.png",
  "cm-relief-fund.jpg",
  "cm.png",
  "governor.png",
].map((name) => ({
  id: `media-${name}`,
  name,
  src: `/figma-assets/${name}`,
  uploadedAt: "2026-06-01T10:00:00.000Z",
  isBuiltIn: true,
}));

export function createSeedState(): CmsState {
  return {
    version: 1,
    items: [...NEWS, ...PRESS, ...SOCIAL],
    media: MEDIA,
    settings: {
      xHandle: "@TelanganaCMO",
      isAutoImportEnabled: false,
      homepageNewsCount: 6,
      includePressOnHomepage: true,
      defaultLanguage: "en",
    },
  };
}
