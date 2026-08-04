"use client";

import { useState } from "react";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { VStack, HStack } from "@astryxdesign/core/Stack";
import { Divider } from "@astryxdesign/core/Divider";
import { InternationalizationProvider } from "@astryxdesign/core/i18n";
import { Heart } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { SearchInput } from "@/components/atoms/SearchInput";
import { Card } from "@/components/atoms/Card";
import { Icon } from "@/components/atoms/Icon";
import { Badge } from "@/components/atoms/Badge";
import { Link } from "@/components/atoms/Link";

// ATOM-10 — atom preview page. Layout follows the UI-SPEC's "Layout & Visual
// Hierarchy" section: one Display-sized page title as the sole focal point,
// fixed reading order (Button -> TextInput -> Card -> Icon -> Badge -> Link),
// identical unaccented Heading treatment per section, hairline dividers.

interface Copy {
  pageTitle: string;
  sections: {
    button: string;
    textInput: string;
    card: string;
    icon: string;
    badge: string;
    link: string;
  };
  button: { primary: string; secondary: string; tertiary: string };
  searchPlaceholder: string;
  cardCaption: string;
  badgeNew: string;
  badgeCategory: string;
  link: { inBodyPrefix: string; inBody: string; nav: string };
}

const EN_COPY: Copy = {
  pageTitle: "Design System Foundation — Atom Library",
  sections: {
    button: "Button",
    textInput: "TextInput",
    card: "Card",
    icon: "Icon",
    badge: "Badge",
    link: "Link",
  },
  button: {
    primary: "Find a service",
    secondary: "Explore Citizens Services",
    tertiary: "Learn more",
  },
  searchPlaceholder: "Find a service, department, or scheme",
  cardCaption: "Base shell — extended by pathway, news, and stat cards in later phases",
  badgeNew: "New",
  badgeCategory: "Citizens",
  link: {
    inBodyPrefix: "Every household is entitled to relief support. ",
    inBody: "Learn about the CM Relief Fund",
    nav: "Citizens",
  },
};

// Illustrative sample translations for RTL/font testing only — not final,
// ministry-approved copy. Real Urdu strings (not lorem ipsum) so line-height,
// glyph shaping, and RTL mirroring can be visually verified per the UI-SPEC's
// backstop consideration.
const UR_COPY: Copy = {
  pageTitle: "ڈیزائن سسٹم کی بنیاد — ایٹم لائبریری",
  sections: {
    button: "بٹن",
    textInput: "متن اندراج",
    card: "کارڈ",
    icon: "آئیکن",
    badge: "بیج",
    link: "لنک",
  },
  button: {
    primary: "خدمت تلاش کریں",
    secondary: "شہری خدمات دیکھیں",
    tertiary: "مزید جانیں",
  },
  searchPlaceholder: "خدمت، محکمہ، یا اسکیم تلاش کریں",
  cardCaption: "بنیادی خانہ — بعد کے مراحل میں توسیع کی جائے گی",
  badgeNew: "نیا",
  badgeCategory: "شہری",
  link: {
    inBodyPrefix: "ہر گھرانہ امدادی معاونت کا حقدار ہے۔ ",
    inBody: "وزیر اعلیٰ ریلیف فنڈ کے بارے میں جانیں",
    nav: "شہری",
  },
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <VStack gap={0}>
      <Heading level={2}>{children}</Heading>
      <Divider />
    </VStack>
  );
}

function Example({
  caption,
  children,
}: {
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <VStack gap={1} hAlign="start">
      {children}
      <Text type="body" size="sm" color="secondary">
        {caption}
      </Text>
    </VStack>
  );
}

function AtomLibrary({ copy }: { copy: Copy }) {
  const [query, setQuery] = useState("");

  return (
    <VStack gap={8} className="py-12">
      {/* Astryx's VStack padding/gap enum caps at spacing-10 (40px); the
          UI-SPEC's spacing-12 (48px) breathing room below the page title
          uses a plain Tailwind utility instead (bridged to the same 4px
          scale via tailwind-theme.css) rather than an invalid prop value. */}
      <Heading level={1} type="display-1">
        {copy.pageTitle}
      </Heading>

      {/* 1. Button (ATOM-01) */}
      <VStack gap={6}>
        <SectionTitle>{copy.sections.button}</SectionTitle>
        <HStack gap={6} wrap="wrap">
          <Example caption="primary">
            <Button variant="primary" label={copy.button.primary} />
          </Example>
          <Example caption="secondary (tinted fill, no border)">
            <Button variant="secondary" label={copy.button.secondary} />
          </Example>
          <Example caption="tertiary">
            <Button variant="tertiary" label={copy.button.tertiary} />
          </Example>
          <Example caption="primary, disabled (flattened)">
            <Button variant="primary" label={copy.button.primary} isDisabled />
          </Example>
        </HStack>
        <Text type="body" size="sm" color="secondary">
          No border-based depth treatment on Button: every variant renders 0px border width in
          Astryx&rsquo;s neutral theme (&ldquo;secondary&rdquo; is a tinted fill, not a real
          outline), so a border-color override here would be invisible. Hover, keyboard focus,
          and pressed/active are Astryx&rsquo;s native pseudo-states (no theme-override axis
          exists for them) &mdash; verified live by interacting with the example above, not
          separately renderable as static markup.
        </Text>
      </VStack>

      {/* 2. TextInput (ATOM-02) */}
      <VStack gap={6}>
        <SectionTitle>{copy.sections.textInput}</SectionTitle>
        <HStack gap={6} wrap="wrap">
          <Example caption="default (same-hue shade border)">
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder={copy.searchPlaceholder}
            />
          </Example>
          <Example caption="error (Astryx's own status color wins over the base border)">
            <SearchInput
              value=""
              onChange={() => {}}
              placeholder={copy.searchPlaceholder}
              status={{ type: "error", message: "Search couldn't load right now. Try again in a moment." }}
            />
          </Example>
          <Example caption="disabled (flattened)">
            <SearchInput
              value=""
              onChange={() => {}}
              placeholder={copy.searchPlaceholder}
              isDisabled
            />
          </Example>
        </HStack>
        <Text type="body" size="sm" color="secondary">
          Focus (native ring on tab) is interactive-only, same as Button above. There is no
          &ldquo;pressed&rdquo; state for a field you type into.
        </Text>
      </VStack>

      {/* 3. Card (ATOM-03) */}
      <VStack gap={6}>
        <SectionTitle>{copy.sections.card}</SectionTitle>
        <HStack gap={6} wrap="wrap">
          <Example caption="base shell (same-hue shade border, no shadow/elevation)">
            <Card width={220}>
              <Text type="body">{copy.cardCaption}</Text>
            </Card>
          </Example>
        </HStack>
        <Text type="body" size="sm" color="secondary">
          Card isn&rsquo;t normally a press target, so no pressed state; elevation stays
          &ldquo;none&rdquo; per the locked flat/no-shadow decision &mdash; depth here is the
          two-tone border only.
        </Text>
      </VStack>

      {/* 4. Icon (ATOM-04) */}
      <VStack gap={6}>
        <SectionTitle>{copy.sections.icon}</SectionTitle>
        <HStack gap={6} wrap="wrap">
          <Example caption="semantic, accent">
            <Icon icon="search" color="accent" size="lg" />
          </Example>
          <Example caption="semantic, secondary">
            <Icon icon="menu" color="secondary" size="lg" />
          </Example>
          <Example caption="custom (lucide-react)">
            <Icon icon={Heart} color="accent" size="lg" />
          </Example>
        </HStack>
      </VStack>

      {/* 5. Badge (ATOM-05) */}
      <VStack gap={6}>
        <SectionTitle>{copy.sections.badge}</SectionTitle>
        <HStack gap={6} wrap="wrap">
          <Example caption="promotional (gold)">
            <Badge variant="yellow" label={copy.badgeNew} />
          </Example>
          <Example caption="category (neutral)">
            <Badge variant="neutral" label={copy.badgeCategory} />
          </Example>
        </HStack>
      </VStack>

      {/* 6. Link (ATOM-06) */}
      <VStack gap={6}>
        <SectionTitle>{copy.sections.link}</SectionTitle>
        <HStack gap={6} wrap="wrap">
          <Example caption="in-body">
            <Text type="body">
              {copy.link.inBodyPrefix}
              <Link href="/citizens/relief-fund">{copy.link.inBody}</Link>
            </Text>
          </Example>
          <Example caption="nav">
            {/* .astryx-link already gets the compact-UI Urdu font/leading
                override in globals.css — no extra class needed here. */}
            <Link href="/citizens" variant="nav">
              {copy.link.nav}
            </Link>
          </Example>
        </HStack>
      </VStack>
    </VStack>
  );
}

export default function DesignSystemPage() {
  return (
    <div className="mx-auto w-full max-w-[1000px] px-6">
      {/* Default theme — EN/HI/TE (glyph-fallback covers HI/TE, no runtime swap) */}
      <AtomLibrary copy={EN_COPY} />

      <Divider isFullBleed />

      {/* Urdu / RTL — its own InternationalizationProvider scope (dir mirrors
          automatically from locale="ur"); lang="ur" on the wrapper drives the
          :lang(ur) CSS overrides in globals.css (font-family + line-height). */}
      <div lang="ur" dir="rtl">
        <InternationalizationProvider locale="ur">
          <AtomLibrary copy={UR_COPY} />
        </InternationalizationProvider>
      </div>
    </div>
  );
}
