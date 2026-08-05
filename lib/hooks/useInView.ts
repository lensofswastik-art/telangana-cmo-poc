"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

// Fires once — when the observed element first crosses `threshold`, stays
// true forever after (used to trigger one-shot reveal/counter animations,
// not to track ongoing visibility).
export function useInView<T extends Element>(
  threshold = 0.3,
): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || isInView) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isInView, threshold]);

  return [ref, isInView];
}
