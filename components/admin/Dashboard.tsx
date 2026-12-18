"use client";

import { useState } from "react";
import NextLink from "next/link";
import { FilePlus2, FileText, Link2, MessageSquareText, Newspaper, PenLine, type LucideIcon } from "lucide-react";
import { todayIso, useCmsState } from "@/lib/cms/store";
import {
  COLLECTIONS,
  LANGUAGES,
  formatDate,
  formatDateTime,
  isLive,
  itemTitle,
  selectHomepageNews,
} from "@/lib/cms/selectors";
import type { CollectionKey } from "@/lib/cms/types";
import { ImportFromXDialog } from "./ImportFromXDialog";
import { LangTag, PageHeader, StatusBadge, Thumb } from "./parts";

const STAT_ICONS: Record<CollectionKey, LucideIcon> = {
  news: Newspaper,
  press: FileText,
  social: MessageSquareText,
};

export function Dashboard() {
  const state = useCmsState();
  const [isImportOpen, setIsImportOpen] = useState(false);
  const today = todayIso();

  const byCollection = (c: CollectionKey) => state.items.filter((i) => i.collection === c);
  const pending = state.items.filter((i) => i.status === "draft" || i.status === "scheduled");
  const recent = [...state.items].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 6);
  const homepage = selectHomepageNews(state, today);
  const liveTotal = state.items.filter((i) => isLive(i, today)).length;

  return (
    <div className="cms-page">
      <PageHeader
        title="Dashboard"
        description="Manage the portal’s News, Press Releases and @TelanganaCMO social posts. Published News and Press Releases appear in the homepage carousel straight away."
      />

      <section className="cms-stats" aria-label="Content summary">
        {(Object.keys(COLLECTIONS) as CollectionKey[]).map((key) => {
          const items = byCollection(key);
          const live = items.filter((i) => isLive(i, today)).length;
          const drafts = items.filter((i) => i.status === "draft").length;
          const Icon = STAT_ICONS[key];
          return (
            <NextLink key={key} href={`/admin/${COLLECTIONS[key].slug}`} className="cms-stat">
              <span className="cms-stat-top">
                {COLLECTIONS[key].label}
                <span className="cms-stat-icon" aria-hidden>
                  <Icon size={18} />
                </span>
              </span>
              <span className="cms-stat-value">{live}</span>
              <span className="cms-stat-meta">
                published · {drafts} draft{drafts === 1 ? "" : "s"}
              </span>
            </NextLink>
          );
        })}
        <div className="cms-stat">
          <span className="cms-stat-top">
            Awaiting action
            <span className="cms-stat-icon" aria-hidden>
              <PenLine size={18} />
            </span>
          </span>
          <span className="cms-stat-value">{pending.length}</span>
          <span className="cms-stat-meta">drafts and scheduled items · {liveTotal} live in total</span>
        </div>
      </section>

      <div className="cms-grid-main">
        <div className="cms-stack">
          <section className="cms-panel" aria-labelledby="recent-heading">
            <div className="cms-panel-header">
              <div>
                <h2 id="recent-heading" className="cms-panel-title">
                  Recent activity
                </h2>
                <p className="cms-panel-sub">Latest edits across all collections</p>
              </div>
            </div>
            <ul className="cms-list">
              {recent.map((item) => (
                <li key={item.id} className="cms-list-item">
                  <Thumb src={item.coverImage} />
                  <div className="cms-list-main">
                    <NextLink
                      href={`/admin/${COLLECTIONS[item.collection].slug}/${item.id}`}
                      className="cms-list-title"
                      lang={item.language}
                      dir="auto"
                    >
                      {itemTitle(item)}
                    </NextLink>
                    <div className="cms-list-meta">
                      <span>{COLLECTIONS[item.collection].label}</span>
                      <span aria-hidden>·</span>
                      <span>Edited {formatDateTime(item.updatedAt)}</span>
                      <LangTag language={item.language} />
                    </div>
                  </div>
                  <StatusBadge status={item.status} />
                </li>
              ))}
            </ul>
          </section>

          <section className="cms-panel" aria-labelledby="homepage-heading">
            <div className="cms-panel-header">
              <div>
                <h2 id="homepage-heading" className="cms-panel-title">
                  Live on the homepage
                </h2>
                <p className="cms-panel-sub">
                  “News &amp; Press Releases” carousel, in display order ({homepage.length} of{" "}
                  {state.settings.homepageNewsCount} slots)
                </p>
              </div>
              <a href="/" target="_blank" rel="noreferrer" className="cms-text-link">
                Open homepage ↗
              </a>
            </div>
            <ol className="cms-list">
              {homepage.map((item, index) => (
                <li key={item.id} className="cms-list-item">
                  <span className="cms-home-slot" aria-hidden>
                    {index + 1}
                  </span>
                  <Thumb src={item.coverImage} />
                  <div className="cms-list-main">
                    <NextLink
                      href={`/admin/${COLLECTIONS[item.collection].slug}/${item.id}`}
                      className="cms-list-title"
                      lang={item.language}
                      dir="auto"
                    >
                      {item.title}
                    </NextLink>
                    <div className="cms-list-meta">
                      <span>{COLLECTIONS[item.collection].label}</span>
                      <span aria-hidden>·</span>
                      <span>{formatDate(item.publishAt)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="cms-stack">
          <section className="cms-panel" aria-labelledby="quick-heading">
            <div className="cms-panel-header">
              <h2 id="quick-heading" className="cms-panel-title">
                Quick actions
              </h2>
            </div>
            <div className="cms-panel-body cms-quick">
              <NextLink href="/admin/news/new" className="cms-quick-btn">
                <FilePlus2 size={20} aria-hidden />
                <span>
                  New news article
                  <span className="cms-quick-sub">Write a story for the homepage carousel</span>
                </span>
              </NextLink>
              <NextLink href="/admin/press-releases/new" className="cms-quick-btn">
                <FileText size={20} aria-hidden />
                <span>
                  New press release
                  <span className="cms-quick-sub">Issue an official CMO release with a PDF</span>
                </span>
              </NextLink>
              <button type="button" className="cms-quick-btn" onClick={() => setIsImportOpen(true)}>
                <Link2 size={20} aria-hidden />
                <span>
                  Import from X
                  <span className="cms-quick-sub">Add a post from {state.settings.xHandle} by link</span>
                </span>
              </button>
            </div>
          </section>

          <section className="cms-panel" aria-labelledby="lang-heading">
            <div className="cms-panel-header">
              <div>
                <h2 id="lang-heading" className="cms-panel-title">
                  Content by language
                </h2>
                <p className="cms-panel-sub">All items, every status</p>
              </div>
            </div>
            <div className="cms-panel-body">
              <div>
                {LANGUAGES.map((lang) => {
                  const count = state.items.filter((i) => i.language === lang.value).length;
                  const pct = state.items.length ? (count / state.items.length) * 100 : 0;
                  return (
                    <div key={lang.value} className="cms-lang-row">
                      <span lang={lang.value}>{lang.label.split(" ")[0]}</span>
                      <span className="cms-bar" aria-hidden>
                        <span className="cms-bar-fill" style={{ width: `${pct}%` }} />
                      </span>
                      <span className="cms-bar-value">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      </div>

      {isImportOpen && <ImportFromXDialog onClose={() => setIsImportOpen(false)} />}
    </div>
  );
}
