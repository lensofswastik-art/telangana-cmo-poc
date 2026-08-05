"use client";

import { useId } from "react";
import Image from "next/image";

// Single pass only — at the larger 18px ring font size, repeating this
// string overruns one circumference and the second copy overlaps the
// first (the repeat(2) that worked at 8.5-12px doesn't fit anymore).
const RING_TEXT = "TELANGANA RISING 2047 • CURE • PURE • RARE";

// Bottom-center element (Figma 164:127/164:87): the Telangana Rising mark
// with its ring text continuously rotating around it. Built with SVG
// textPath (real vector text, not a raster) wrapped in a CSS-animated
// container so the rotation is a transform, not a re-render.
//
// useId() for the path's id: Hero renders this component twice on mobile
// (once in its normal bottom-center desktop spot, hidden there; once
// again inline next to the CTA button, hidden on desktop — the two
// breakpoints need it in genuinely different places in the DOM flow, not
// just different CSS, since one is position:absolute centered across the
// full hero and the other sits inline in a flex row against the button —
// a single instance can't have both containing-block relationships at
// once). A hardcoded id would collide between the two instances and the
// <textPath> reference would resolve to whichever comes first in the DOM
// for both, since element ids must be unique — useId keeps each
// instance's path independently addressable.
export function RotatingRingLogo({ className }: { className?: string }) {
  const pathId = useId();
  return (
    <div className={`ring-logo${className ? ` ${className}` : ""}`} aria-hidden>
      <svg className="ring-logo-text" viewBox="0 0 200 200">
        <defs>
          <path id={pathId} d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0" />
        </defs>
        <text>
          <textPath href={`#${pathId}`} startOffset="0%">
            {RING_TEXT}
          </textPath>
        </text>
      </svg>
      <Image
        src="/logos/telangana-rising-logo.png"
        alt="Telangana Rising"
        width={80}
        height={80}
        className="ring-logo-mark"
      />
    </div>
  );
}
