"use client";

import { useSyncExternalStore } from "react";
import { createSeedState } from "./seed";
import type { CmsSettings, CmsState, CollectionKey, ContentItem, MediaAsset } from "./types";

// Dummy CMS persistence — localStorage only, so the demo needs no backend.
// useSyncExternalStore gives us three things for free:
//  - the server render (and first hydration pass) uses the seed, so markup
//    always matches and there's no hydration mismatch;
//  - every component reading the store re-renders on write;
//  - the `storage` event keeps other tabs in sync, so editing in /admin
//    updates an open homepage tab live during the pitch.

const STORAGE_KEY = "tg-cms:v1";
const SEED: CmsState = createSeedState();

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedState: CmsState = SEED;

function readStorage(): CmsState {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return cachedState;
  }
  if (raw === cachedRaw) return cachedState;
  cachedRaw = raw;
  if (!raw) {
    cachedState = SEED;
    return cachedState;
  }
  try {
    const parsed = JSON.parse(raw) as CmsState;
    cachedState = parsed.version === 1 ? parsed : SEED;
  } catch {
    cachedState = SEED;
  }
  return cachedState;
}

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useCmsState(): CmsState {
  return useSyncExternalStore(subscribe, readStorage, () => SEED);
}

const noopSubscribe = () => () => {};

/** False during SSR + the hydration pass, true once real browser data is readable. */
export function useIsClient(): boolean {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

/** Returns false when the browser refuses the write (e.g. storage quota). */
function write(next: CmsState): boolean {
  try {
    const raw = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEY, raw);
    cachedRaw = raw;
    cachedState = next;
    emit();
    return true;
  } catch {
    return false;
  }
}

function update(updater: (state: CmsState) => CmsState): boolean {
  return write(updater(readStorage()));
}

function newId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

export function todayIso() {
  const d = new Date();
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

export function createBlankItem(collection: CollectionKey, settings: CmsSettings): ContentItem {
  const now = new Date().toISOString();
  return {
    id: newId(collection),
    collection,
    status: "draft",
    language: settings.defaultLanguage,
    publishAt: todayIso(),
    createdAt: now,
    updatedAt: now,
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
    mediaContact: collection === "press" ? "Chief Public Relations Officer, CMO" : "",
    postUrl: "",
    handle: settings.xHandle,
    source: "manual",
    likes: 0,
    reposts: 0,
    replies: 0,
    views: 0,
  };
}

export const cms = {
  saveItem(item: ContentItem) {
    const stamped = { ...item, updatedAt: new Date().toISOString() };
    return update((s) => {
      const exists = s.items.some((i) => i.id === item.id);
      return {
        ...s,
        items: exists ? s.items.map((i) => (i.id === item.id ? stamped : i)) : [stamped, ...s.items],
      };
    });
  },
  setStatus(id: string, status: ContentItem["status"]) {
    return update((s) => ({
      ...s,
      items: s.items.map((i) =>
        i.id === id ? { ...i, status, updatedAt: new Date().toISOString() } : i,
      ),
    }));
  },
  duplicateItem(id: string) {
    const source = readStorage().items.find((i) => i.id === id);
    if (!source) return null;
    const now = new Date().toISOString();
    const copy: ContentItem = {
      ...source,
      id: newId(source.collection),
      status: "draft",
      title: source.title ? `${source.title} (copy)` : "",
      createdAt: now,
      updatedAt: now,
    };
    return update((s) => ({ ...s, items: [copy, ...s.items] })) ? copy : null;
  },
  deleteItem(id: string) {
    return update((s) => ({ ...s, items: s.items.filter((i) => i.id !== id) }));
  },
  restoreItem(item: ContentItem) {
    return update((s) => ({ ...s, items: [item, ...s.items.filter((i) => i.id !== item.id)] }));
  },
  addMedia(name: string, src: string) {
    const asset: MediaAsset = {
      id: newId("media"),
      name,
      src,
      uploadedAt: new Date().toISOString(),
      isBuiltIn: false,
    };
    return update((s) => ({ ...s, media: [asset, ...s.media] })) ? asset : null;
  },
  deleteMedia(id: string) {
    return update((s) => ({ ...s, media: s.media.filter((m) => m.id !== id) }));
  },
  updateSettings(patch: Partial<CmsSettings>) {
    return update((s) => ({ ...s, settings: { ...s.settings, ...patch } }));
  },
  resetDemo() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      return false;
    }
    cachedRaw = null;
    cachedState = SEED;
    emit();
    return true;
  },
};
