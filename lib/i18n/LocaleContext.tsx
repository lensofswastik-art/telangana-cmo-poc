"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Locale, LocalizedText } from "@/lib/i18n/translations";

const RTL_LOCALES: Locale[] = ["ur"];

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  dir: "ltr" | "rtl";
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

// Site-wide locale — lifted out of SiteChrome's local state so every
// component (not just the header) can read the current language. Setting
// <html lang>/<html dir> here (not per-section) is what actually flips the
// whole page into Urdu's right-to-left reading order — CSS logical
// properties and the browser's own bidi algorithm do the rest for content
// that doesn't hardcode left/right.
export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");
  const dir = RTL_LOCALES.includes(locale) ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  return <LocaleContext.Provider value={{ locale, setLocale, dir }}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}

// Convenience for the common case of pulling one localized string out of a
// LocalizedText record for the current locale.
export function useT() {
  const { locale } = useLocale();
  return (text: LocalizedText) => text[locale];
}
