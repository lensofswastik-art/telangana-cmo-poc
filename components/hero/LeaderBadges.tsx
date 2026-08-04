"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

const LEADERS = [
  {
    title: "Hon'ble Governor",
    name: "Shri Shiv Pratap Shukla",
    photo: "/figma-assets/governor.png",
    href: "/governor",
  },
  {
    title: "Hon'ble Chief Minister",
    name: "Shri Anumula Revanth Reddy",
    photo: "/figma-assets/cm.png",
    href: "/chief-minister",
  },
];

// Bottom-right stacked badges (Figma 172:467). Bounce in from the right on
// every load — CSS animation, staggered per card, respects
// prefers-reduced-motion (no translate, just fades in).
export function LeaderBadges() {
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
              <span className="leader-badge-title">{leader.title}</span>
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
