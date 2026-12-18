import type { Locale } from "@/lib/i18n/translations";
import type { CmsState, CollectionKey, ContentItem, ContentStatus } from "./types";

export const COLLECTIONS: Record<
  CollectionKey,
  { label: string; singular: string; slug: string; description: string }
> = {
  news: {
    label: "News",
    singular: "news article",
    slug: "news",
    description: "Articles shown in the homepage “News & Press Releases” carousel.",
  },
  press: {
    label: "Press Releases",
    singular: "press release",
    slug: "press-releases",
    description: "Official releases issued by the CMO, with reference numbers and PDF attachments.",
  },
  social: {
    label: "Social Media",
    singular: "social post",
    slug: "social",
    description: "Posts from @TelanganaCMO on X, curated for the portal’s social feed.",
  },
};

export function collectionFromSlug(slug: string): CollectionKey | null {
  const match = (Object.keys(COLLECTIONS) as CollectionKey[]).find(
    (key) => COLLECTIONS[key].slug === slug,
  );
  return match ?? null;
}

export const LANGUAGES: { value: Locale; label: string; short: string }[] = [
  { value: "en", label: "English", short: "EN" },
  { value: "te", label: "తెలుగు (Telugu)", short: "TE" },
  { value: "hi", label: "हिन्दी (Hindi)", short: "HI" },
  { value: "ur", label: "اردو (Urdu)", short: "UR" },
];

export const STATUS_LABEL: Record<ContentStatus, string> = {
  published: "Published",
  scheduled: "Scheduled",
  draft: "Draft",
  archived: "Archived",
};

export const NEWS_CATEGORIES = [
  "Governance",
  "Investment",
  "Agriculture",
  "Health & Welfare",
  "Education & Skills",
  "Infrastructure",
  "Culture & Festivals",
];

export const DEPARTMENTS = [
  "Chief Minister’s Office",
  "Revenue (Disaster Management)",
  "Agriculture & Co-operation",
  "Health, Medical & Family Welfare",
  "Industries & Commerce",
  "Legislative Affairs",
  "Panchayat Raj & Rural Development",
];

/** Display label for an item — social posts have no title, so use their text. */
export function itemTitle(item: ContentItem) {
  if (item.collection === "social") return item.body || "Untitled post";
  return item.title || "Untitled";
}

/** "2026-07-02" -> "02/07/2026", the homepage's existing date format. */
export function formatDate(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split("-");
  return y && m && d ? `${d}/${m}/${y}` : iso;
}

export function formatDateTime(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatCount(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return String(n);
}

/** Scheduled items go live on their date — no cron needed in a POC. */
export function isLive(item: ContentItem, today: string) {
  return item.status === "published" || (item.status === "scheduled" && item.publishAt <= today);
}

export function sortByDateDesc(items: ContentItem[]) {
  return [...items].sort((a, b) => b.publishAt.localeCompare(a.publishAt));
}

/** What the homepage "News & Press Releases" carousel shows. */
export function selectHomepageNews(state: CmsState, today: string) {
  const { includePressOnHomepage, homepageNewsCount } = state.settings;
  const pool = state.items.filter(
    (i) =>
      (i.collection === "news" || (includePressOnHomepage && i.collection === "press")) &&
      isLive(i, today),
  );
  return sortByDateDesc(pool).slice(0, homepageNewsCount);
}
