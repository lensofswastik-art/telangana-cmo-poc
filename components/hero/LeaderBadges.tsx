"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { HERO } from "@/lib/i18n/translations";

// Names are proper nouns and stay as-authored across locales; only the
// title (Governor / Chief Minister) is translated.
const LEADERS = [
  {
    title: HERO.governorTitle,
    name: "Shri Shiv Pratap Shukla",
    photo: "/figma-assets/governor.png",
    href: "/governor",
  },
  {
    title: HERO.cmTitle,
    name: "Shri Anumula Revanth Reddy",
    photo: "/figma-assets/cm.png",
    href: "/chief-minister",
  },
];

// Bottom-right stacked badges (Figma 172:467). Bounce in from the right on
// every load — CSS animation, staggered per card, respects
// prefers-reduced-motion (no translate, just fades in).
export function LeaderBadges() {
  const { locale } = useLocale();
  return (
    <div className="leader-badges">
      {LEADERS.map((leader, i) => (
        <a
          key={leader.href}
          href={leader.href}
          className="leader-badge"
          style={{ animationDelay: `${i * 120}ms` }}
        >
          <div className="leader-badge-info">
            <Image
              src={leader.photo}
              alt={leader.name}
              width={38}
              height={38}
              className="leader-badge-photo"
            />
            <span className="leader-badge-text">
              <span className="leader-badge-title">{leader.title[locale]}</span>
              <span className="leader-badge-name">{leader.name}</span>
            </span>
          </div>
          <span className="leader-badge-arrow" aria-hidden>
            <ArrowRight size={20} />
          </span>
        </a>
      ))}
    </div>
  );
}
