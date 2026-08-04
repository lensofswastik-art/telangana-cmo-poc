import Image from "next/image";

// Single pass only — at the larger 18px ring font size, repeating this
// string overruns one circumference and the second copy overlaps the
// first (the repeat(2) that worked at 8.5-12px doesn't fit anymore).
const RING_TEXT = "TELANGANA RISING 2047 • CURE • PURE • RARE";

// Bottom-center element (Figma 164:127/164:87): the Telangana Rising mark
// with its ring text continuously rotating around it. Built with SVG
// textPath (real vector text, not a raster) wrapped in a CSS-animated
// container so the rotation is a transform, not a re-render.
export function RotatingRingLogo() {
  return (
    <div className="ring-logo" aria-hidden>
      <svg className="ring-logo-text" viewBox="0 0 200 200">
        <defs>
          <path id="ring-logo-path" d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0" />
        </defs>
        <text>
          <textPath href="#ring-logo-path" startOffset="0%">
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
