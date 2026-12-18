import type { Locale } from "@/lib/i18n/translations";

// Dummy CMS data model — POC only. Everything lives in the browser's
// localStorage (see lib/cms/store.tsx); there is no backend.

export type CollectionKey = "news" | "press" | "social";

export type ContentStatus = "draft" | "scheduled" | "published" | "archived";

export interface ContentItem {
  id: string;
  collection: CollectionKey;
  status: ContentStatus;
  language: Locale;
  /** ISO date (YYYY-MM-DD) — the public date shown on the site. */
  publishAt: string;
  createdAt: string;
  updatedAt: string;
  author: string;

  // News + press release
  title: string;
  excerpt: string;
  body: string;
  coverImage: string;
  category: string;
  tags: string[];
  isFeatured: boolean;

  // Press release only
  referenceNo: string;
  department: string;
  attachmentName: string;
  mediaContact: string;

  // Social (X) only
  postUrl: string;
  handle: string;
  source: "x" | "manual";
  likes: number;
  reposts: number;
  replies: number;
  views: number;
}

export interface MediaAsset {
  id: string;
  name: string;
  src: string;
  uploadedAt: string;
  /** Seeded assets ship with the repo and can't be deleted. */
  isBuiltIn: boolean;
}

export interface CmsSettings {
  xHandle: string;
  isAutoImportEnabled: boolean;
  homepageNewsCount: number;
  includePressOnHomepage: boolean;
  defaultLanguage: Locale;
}

export interface CmsState {
  version: 1;
  items: ContentItem[];
  media: MediaAsset[];
  settings: CmsSettings;
}
