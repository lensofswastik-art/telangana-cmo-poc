"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCarouselVisibleCount } from "@/lib/hooks/useCarouselVisibleCount";
import { NewsCalendarIcon, NewsArrowIcon } from "@/components/nav/icons";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { NEWS as NEWS_TEXT } from "@/lib/i18n/translations";
import { useCmsState, todayIso } from "@/lib/cms/store";
import { formatDate, selectHomepageNews } from "@/lib/cms/selectors";

// HOME-07 — the feed now comes from the dummy CMS (/admin). With no edits
// saved in this browser it falls back to the seed, which is the exact copy
// this carousel originally shipped with (see lib/cms/seed.ts).
const FALLBACK_IMAGE = "/figma-assets/news-photo-1.png";

export function NewsCarousel() {
  const { locale } = useLocale();
  const cmsState = useCmsState();
  const news = useMemo(
    () =>
      selectHomepageNews(cmsState, todayIso()).map((item) => ({
        id: item.id,
        language: item.language,
        title: item.title,
        description: item.excerpt,
        date: formatDate(item.publishAt),
        image: item.coverImage || FALLBACK_IMAGE,
      })),
    [cmsState],
  );
  const visibleCount = useCarouselVisibleCount();
  const maxIndex = Math.max(news.length - visibleCount, 0);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => setIndex((i) => Math.min(i, maxIndex)), 0);
    return () => clearTimeout(id);
  }, [maxIndex]);

  // Guard against an empty feed (everything unpublished in /admin).
  const slots = Math.max(news.length, 1);
  const step = 100 / slots;
  const trackWidth = (slots / visibleCount) * 100;
  const canGoPrev = index > 0;
  const canGoNext = index < maxIndex;

  return (
    <div className="news-carousel">
      <div className="news-carousel-header">
        <h2 className="news-carousel-heading">{NEWS_TEXT.heading[locale]}</h2>
        <div className="news-carousel-controls">
          <button
            type="button"
            className="news-carousel-arrow"
            onClick={() => setIndex((i) => Math.max(i - 1, 0))}
            disabled={!canGoPrev}
            aria-label={NEWS_TEXT.prevAria[locale]}
          >
            <ChevronLeft size={22} aria-hidden />
          </button>
          <button
            type="button"
            className="news-carousel-arrow"
            onClick={() => setIndex((i) => Math.min(i + 1, maxIndex))}
            disabled={!canGoNext}
            aria-label={NEWS_TEXT.nextAria[locale]}
          >
            <ChevronRight size={22} aria-hidden />
          </button>
        </div>
      </div>

      <div className="news-carousel-viewport">
        <div
          className="news-carousel-track"
          style={{
            width: `${trackWidth}%`,
            transform: `translateX(-${index * step}%)`,
          }}
        >
          {news.map((item) => (
            <article key={item.id} lang={item.language} className="news-card" style={{ width: `${100 / slots}%` }}>
              <div className="news-card-surface">
                <div className="news-card-media">
                  <img src={item.image} alt="" className="news-card-image" />
                  <div className="news-card-scrim" aria-hidden />
                  <img
                    src="/figma-assets/news-corner-ornament.png"
                    alt=""
                    aria-hidden
                    className="news-card-ornament"
                  />
                </div>
                <div className="news-card-body">
                  <h3 className="news-card-title">{item.title}</h3>
                  <p className="news-card-desc">{item.description}</p>
                  <div className="news-card-footer">
                    <span className="news-card-date">
                      <NewsCalendarIcon />
                      {item.date}
                    </span>
                    <a href="#" className="news-card-cta">
                      {NEWS_TEXT.readMore[locale]}
                      <span className="news-card-cta-arrow">
                        <NewsArrowIcon />
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
