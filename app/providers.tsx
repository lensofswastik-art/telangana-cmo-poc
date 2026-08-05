"use client";

import NextLink from "next/link";
import { Theme } from "@astryxdesign/core";
import { LinkProvider } from "@astryxdesign/core/Link";
import { InternationalizationProvider } from "@astryxdesign/core/i18n";
import { telanganaTheme } from "@/lib/theme";
import { AccessibilityProvider } from "@/lib/AccessibilityContext";
import { LocaleProvider } from "@/lib/i18n/LocaleContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Theme theme={telanganaTheme} mode="light">
      <LinkProvider component={NextLink}>
        <InternationalizationProvider locale="en">
          <LocaleProvider>
            <AccessibilityProvider>{children}</AccessibilityProvider>
          </LocaleProvider>
        </InternationalizationProvider>
      </LinkProvider>
    </Theme>
  );
}
