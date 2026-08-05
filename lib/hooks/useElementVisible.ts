"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

// Continuous visibility tracking — toggles both ways, unlike useInView
// (which fires once and latches true forever, for one-shot reveal
// animations). Used to pause real-time-driven UI while its section is
// scrolled out of view, instead of letting it keep running off-screen and
// jump forward once it's back in view.
export function useElementVisible<T extends Element>(
  threshold = 0.4,
): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), {
      threshold,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
}
