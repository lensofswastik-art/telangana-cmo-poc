"use client";

import { useState } from "react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import {
  ExternalLink,
  FileText,
  Images,
  LayoutDashboard,
  Menu,
  MessageSquareText,
  Newspaper,
  Settings,
  X,
  type LucideIcon,
} from "lucide-react";
import { useCmsState, useIsClient } from "@/lib/cms/store";
import type { CollectionKey } from "@/lib/cms/types";

interface NavEntry {
  href: string;
  label: string;
  icon: LucideIcon;
  collection?: CollectionKey;
}

const NAV: { heading: string; items: NavEntry[] }[] = [
  {
    heading: "Overview",
    items: [{ href: "/admin", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    heading: "Content",
    items: [
      { href: "/admin/news", label: "News", icon: Newspaper, collection: "news" },
      { href: "/admin/press-releases", label: "Press Releases", icon: FileText, collection: "press" },
      { href: "/admin/social", label: "Social Media", icon: MessageSquareText, collection: "social" },
    ],
  },
  {
    heading: "Library",
    items: [{ href: "/admin/media", label: "Media", icon: Images }],
  },
  {
    heading: "System",
    items: [{ href: "/admin/settings", label: "Settings", icon: Settings }],
  },
];

function isActive(pathname: string, href: string) {
  return href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const state = useCmsState();
  const isClient = useIsClient();
  const [isNavOpen, setIsNavOpen] = useState(false);

  const draftCount = (collection: CollectionKey) =>
    state.items.filter((i) => i.collection === collection && i.status === "draft").length;

  return (
    <div className="cms-root" lang="en" dir="ltr">
      <a href="#cms-main" className="cms-skip-link">
        Skip to content
      </a>

      <aside className={`cms-sidebar${isNavOpen ? " is-open" : ""}`} aria-label="CMS navigation">
        <div className="cms-brand">
          {/* eslint-disable-next-line @next/next/no-img-element -- fixed brand asset, never resized below legibility */}
          <img src="/logos/image 11-1.png" alt="State emblem of Telangana" className="cms-brand-emblem" />
          <div>
            <p className="cms-brand-kicker">Telangana State Portal</p>
            <p className="cms-brand-title">Content Studio</p>
          </div>
          <button
            type="button"
            className="cms-sidebar-close"
            onClick={() => setIsNavOpen(false)}
            aria-label="Close navigation"
          >
            <X size={20} aria-hidden />
          </button>
        </div>

        <nav className="cms-nav">
          {NAV.map((group) => (
            <div key={group.heading} className="cms-nav-group">
              <p className="cms-nav-heading">{group.heading}</p>
              <ul>
                {group.items.map((entry) => {
                  const active = isActive(pathname, entry.href);
                  const drafts = entry.collection && isClient ? draftCount(entry.collection) : 0;
                  const Icon = entry.icon;
                  return (
                    <li key={entry.href}>
                      <NextLink
                        href={entry.href}
                        className={`cms-nav-link${active ? " is-active" : ""}`}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setIsNavOpen(false)}
                      >
                        <Icon size={18} aria-hidden />
                        <span>{entry.label}</span>
                        {drafts > 0 && (
                          <span className="cms-nav-count" title={`${drafts} draft${drafts === 1 ? "" : "s"}`}>
                            {drafts}
                            <span className="sr-only"> drafts</span>
                          </span>
                        )}
                      </NextLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="cms-sidebar-footer">
          <a href="/" target="_blank" rel="noreferrer" className="cms-nav-link">
            <ExternalLink size={18} aria-hidden />
            <span>View live site</span>
          </a>
          <div className="cms-user">
            <span className="cms-avatar" aria-hidden>
              CD
            </span>
            <div>
              <p className="cms-user-name">CMO Digital Desk</p>
              <p className="cms-user-role">Editor</p>
            </div>
          </div>
          {/* Same "Handcrafted by Happening" credit as the public site footer
              (Figma 245:1965) — attribution, intentionally not localized. */}
          <div className="cms-credit">
            {/* eslint-disable-next-line @next/next/no-img-element -- animated GIF, same asset as the site footer */}
            <img src="/videos/HD%20Mascot.gif" alt="" aria-hidden className="cms-credit-mascot" />
            <p className="cms-credit-text">
              <span className="cms-credit-muted">Handcrafted</span>
              <span> by </span>
              <span className="cms-credit-bold">Happening</span>
            </p>
          </div>
        </div>
      </aside>

      {isNavOpen && (
        <button
          type="button"
          className="cms-scrim"
          aria-label="Close navigation"
          onClick={() => setIsNavOpen(false)}
        />
      )}

      <div className="cms-main-col">
        <header className="cms-topbar">
          <button
            type="button"
            className="cms-menu-btn"
            onClick={() => setIsNavOpen(true)}
            aria-label="Open navigation"
          >
            <Menu size={20} aria-hidden />
          </button>
          <p className="cms-topbar-title">Content Studio</p>
          <span className="cms-sample-chip" title="Dummy data stored only in this browser (localStorage)">
            <span className="cms-sample-dot" aria-hidden />
            POC · sample data, saved in this browser
          </span>
        </header>
        <main id="cms-main" className="cms-main">
          {children}
        </main>
      </div>
    </div>
  );
}
