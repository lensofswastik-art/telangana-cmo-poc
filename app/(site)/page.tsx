import { Hero } from "@/components/hero/Hero";
import { StatsNewsSection } from "@/components/home/StatsNewsSection";
import { AudiencePathways } from "@/components/home/AudiencePathways";
import { GrowthHighlights } from "@/components/home/GrowthHighlights";

// HOME-03/HOME-04/HOME-06/HOME-07/HOME-11 are built. Leadership Strip
// (HOME-05) is unchanged/carried-forward per the UI-SPEC but not part of
// this build pass — still pending.
export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsNewsSection />
      <AudiencePathways />
      <GrowthHighlights />
    </>
  );
}
