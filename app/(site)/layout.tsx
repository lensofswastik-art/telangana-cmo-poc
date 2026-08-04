import { SiteChrome } from "@/components/nav/SiteChrome";

// Route group — scopes the persistent navbar chrome (ticker/header/hamburger/
// primary nav) to the actual site pages, without wrapping Phase 1's
// /design-system preview tool in it.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteChrome>{children}</SiteChrome>;
}
