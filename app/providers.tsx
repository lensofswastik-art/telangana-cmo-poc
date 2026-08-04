"use client";

import NextLink from "next/link";
import { Theme } from "@astryxdesign/core";
import { LinkProvider } from "@astryxdesign/core/Link";
import { InternationalizationProvider } from "@astryxdesign/core/i18n";
import { telanganaTheme } from "@/lib/theme";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Theme theme={telanganaTheme} mode="light">
      <LinkProvider component={NextLink}>
        <InternationalizationProvider locale="en">
          {children}
        </InternationalizationProvider>
      </LinkProvider>
    </Theme>
  );
}
