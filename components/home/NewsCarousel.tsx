"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCarouselVisibleCount } from "@/lib/hooks/useCarouselVisibleCount";
import { NewsCalendarIcon, NewsArrowIcon } from "@/components/nav/icons";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { NEWS as NEWS_TEXT } from "@/lib/i18n/translations";

interface NewsItem {
  title: string;
  description: string;
  date: string;
  image: string;
}

// HOME-07 (Figma 189:615/182:800) — first three are the exact Figma copy;
// the rest extend the feed with the same voice so the slider has more than
// one page of cards to demonstrate.
const NEWS: NewsItem[] = [
  {
    title:
      "Hon’ble CM Sri A. Revanth Reddy Participated in Sri Ujjaini Mahankali Bonalu Jathara at Secunderabad.",
    description:
      "అంగరంగ వైభవంగా సాగుతున్న సికంద్రాబాద్ శ్రీ ఉజ్జయిని మహంకాళీ అమ్మవారి...",
    date: "02/07/2026",
    image: "/figma-assets/news-photo-1.png",
  },
  {
    title:
      "సీఐఐ ఉత్తర భారత (CIINR) ప్రతినిధులు ఎంసీఆర్ హెచ్ఆర్డీలోని బోధి పెవిలియన్లో ముఖ్యమంత్రి గారితో సమావేశమయ్యారు.",
    description:
      "వివిధ రంగాల్లో పెట్టుబడులకు తెలంగాణ సురక్షిత స్థానమని, తెలంగాణకు వచ్చి పెట్టుబడులు...",
    date: "02/07/2026",
    image: "/figma-assets/news-photo-2.png",
  },
  {
    title:
      "రాష్ట్రంలోని తలసేమియా, సికిల్‌సెల్ అనీమియా బాధితులందరికీ పింఛన్లు మంజూరు చేయాలని ముఖ్యమంత్రి శ్రీ ఎ. రేవంత్ రెడ్డి గారు ఆదేశించారు.",
    description:
      "పంచాయతీరాజ్, గ్రామీణాభివృద్ధి శాఖల్పై మంత్రి ధనసరి అనసూయ సీతక్క గారితో కలిసి ముఖ్యమంత్రి...",
    date: "02/07/2026",
    image: "/figma-assets/news-photo-3.png",
  },
  {
    title: "Telangana Launches New Skill Development Mission for Youth Employment",
    description:
      "The mission aims to train youth annually across emerging sectors including AI, renewable energy, and advanced manufacturing...",
    date: "28/06/2026",
    image: "/figma-assets/news-photo-1.png",
  },
  {
    title: "Cabinet Approves Irrigation Modernization Package for Farmers",
    description:
      "The package will upgrade canal networks across districts to improve water-use efficiency for the upcoming season...",
    date: "24/06/2026",
    image: "/figma-assets/news-photo-2.png",
  },
  {
    title: "Telangana Signs MoU to Set Up New IT and Innovation Hub in Warangal",
    description:
      "The hub is expected to generate thousands of jobs and attract investment from leading technology companies...",
    date: "19/06/2026",
    image: "/figma-assets/news-photo-3.png",
  },
];

export function NewsCarousel() {
  const { locale } = useLocale();
  const visibleCount = useCarouselVisibleCount();
  const maxIndex = Math.max(NEWS.length - visibleCount, 0);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => setIndex((i) => Math.min(i, maxIndex)), 0);
    return () => clearTimeout(id);
  }, [maxIndex]);

  const step = 100 / NEWS.length;
  const trackWidth = (NEWS.length / visibleCount) * 100;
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
          {NEWS.map((item) => (
            <article key={item.title} className="news-card" style={{ width: `${100 / NEWS.length}%` }}>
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
