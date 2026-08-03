# Requirements: Telangana State Portal — Homepage POC

**Defined:** 2026-08-03
**Core Value:** A demoable, ministry-presentable homepage — themed, accessible (WCAG 2.1 AA), and with a genuinely working language switcher (including Urdu RTL) — ready in time for the pitch.

## v1 Requirements

### Theme & Design Tokens

- [ ] **THEME-01**: Astryx theme configured with color tokens — primary green `#1B5E3C`, secondary gold `#C68A2E` (sparing use), ink `#1A1F1C`, surface `#FFFFFF`/`#F7F6F3`, footer `#12241C` — mechanism (accent slot vs token override) verified against the real `defineTheme` signature via CLI, not assumed
- [ ] **THEME-02**: Every color pairing used for text meets WCAG 2.1 AA contrast (4.5:1 body text, 3:1 large text/UI) — verified against computed values, not eyeballed
- [ ] **THEME-03**: `neutralStyle: 'warm'` set; `contrast` mode (`standard` vs `high`) chosen based on verified AA compliance for green-on-white and gold-on-white
- [ ] **THEME-04**: Typography scale (`base`/`ratio`) configured so the generated scale lands in Body 16–18px / Heading 24–32px / Display 40–56px
- [ ] **THEME-05**: Border radius small and conservative (~4–6px starting point), tuned against a design-depth reference once available — restrained "government feel," not consumer-app rounded/pill shapes
- [ ] **THEME-06**: Motion tokens minimal and fast — no expressive transitions on atoms

### Fonts (Four Scripts)

- [ ] **FONT-01**: Hind loaded for Latin (EN) and Devanagari (HI) body/heading text
- [ ] **FONT-02**: Hind Guntur loaded for Telugu (TE) body/heading text
- [ ] **FONT-03**: Noto Nastaliq Urdu loaded for Urdu editorial/headline content
- [ ] **FONT-04**: Noto Sans Arabic loaded for Urdu compact UI chrome (nav labels, buttons, dense chrome)
- [ ] **FONT-05**: Per-script line-height applied as overrides — EN 1.5, HI 1.6, TE 1.65, UR-Nastaliq 1.9–2.0, UR-Arabic-UI 1.6
- [ ] **FONT-06**: Locale-conditional font-switching mechanism verified against Astryx's actual capability (native theme support vs. app-shell theme-variant swap keyed off the language switcher) and documented before the switcher is built

### Atoms

- [ ] **ATOM-01**: Button themed — primary (filled green), secondary (outlined), tertiary (text + arrow, no fill/border) — real prop/variant names pulled from Astryx CLI before styling
- [ ] **ATOM-02**: TextInput themed and configured as the site search field (placeholder: "Find a service, department, or scheme")
- [ ] **ATOM-03**: Card themed as a base shell only (no content variant) — extended later by pathway/news/stat molecules
- [ ] **ATOM-04**: Icon wrapper/registry set up with a single-weight line icon set, registered per Astryx's documented custom-icon-set mechanism
- [ ] **ATOM-05**: Badge themed for tags/status labels (e.g. "New," news category tags)
- [ ] **ATOM-06**: Link themed with in-body and nav-style variants
- [ ] **ATOM-07**: Design-depth decided per atom (Card: shadow vs. flat 1px border; Button hover/pressed elevation) and translated into concrete shadow/border tokens
- [ ] **ATOM-08**: Visible keyboard focus states on Button, TextInput, Link — not just mouse-hover states
- [ ] **ATOM-09**: Minimum 44×44px touch target on Button and any icon-button variant
- [ ] **ATOM-10**: Atom preview page rendering all six atoms in all variants, once in default (EN/TE/HI) theme and once in Urdu/RTL theme

### Molecules

- [ ] **MOL-01**: Nav item molecule (primary nav row + ticker item entries) built on Link/Icon atoms — supersedes earlier "utility bar" framing, retired in favor of the ticker + hamburger + centered header structure below
- [ ] **MOL-02**: Audience pathway card — 4 equal-weight cards (Citizens / Business & Investment / Visiting Telangana / Government) built on the Card atom
- [ ] **MOL-03**: News/feed item card — one unified format regardless of source (press release, event photo, video) built on the Card atom
- [ ] **MOL-04**: Stat tile (numbers band: budget outlay, industrial policy figures, tourism footfall, digitized-services count) built on the Card atom
- [ ] **MOL-05**: Hamburger off-canvas menu — Legislature, Judiciary, Departments, RTI, About Telangana, plus language switcher and accessibility tools; keyboard-operable (Tab/Enter open, Escape close, focus trapped while open); each destination routes to a real minimal stub page (same established pattern as the pathway/leadership stubs — not a re-opening of the landing-page/subpage exclusion)

### Homepage Assembly

**Superseded (2026-08-03):** the original utility-bar-based header (search/language/accessibility/emergency in one persistent bar, no primary nav row) is retired in favor of a whitehouse.gov-structurally-modeled navbar system: ticker strip → centered header (hamburger/emblem+logo/search) → full primary nav row, with civic content and the locked green/gold tokens (no red, no new colors). HOME-01/02/03 below reflect the new decision; HOME-04/05 are unchanged.

- [ ] **HOME-01**: Ticker/announcement strip — persistent above the header on every page; rotates real civic announcements (service/scheme deadlines, status-tracking, emergency helpline), sentence case; ink/surface tokens for background, primary green for accent text/separators (no red); auto-rotates or auto-scrolls but is pausable/dismissible (WCAG 2.2.2 — no unstoppable motion); 44×44px pause control
- [ ] **HOME-02**: Header — centered lockup: hamburger/menu trigger (left) + state emblem + "Telangana Rising" logo + wordmark (center, fixed assets, untouched, per guideline Section E clear-space rules) + search icon (right, expands inline into the TextInput/SearchInput atom, focus moves into field, Escape collapses); persistent every page
- [ ] **HOME-03**: Hero — homepage only. Full-bleed video background (muted, autoplay, loop, poster-frame fallback for slow/blocked autoplay, freezes on poster under `prefers-reduced-motion` per WCAG 2.3.3, poster-only on constrained/mobile connections) with a scrim gradient (dark, strongest near top, fading toward the CTA pills) guaranteeing WCAG AA contrast for all overlaid text/icons regardless of video content; static headline + real search field over the scrim; no carousel. Floating CTA pills lower in the hero (green/gold fills only, gold always paired with dark ink text, never white-on-gold); ticker/header/primary-nav render transparent-over-video on the homepage only, transitioning to solid background on scroll past the hero (sticky). Inner pages (no video) render ticker/header/nav solid from the start — the transparent treatment and CTA pills never appear off the homepage.
- [ ] **HOME-04**: Audience pathways section — 4 equal-weight routing cards to Citizens/Business/Visiting/Government
- [ ] **HOME-10**: Primary nav row — Citizens / Business & Investment / Visiting Telangana / Government, full-width row directly below the header, persistent every page (not homepage-only); Government is a plain nav item routing to its own stub page (no mega-menu — Legislature/Judiciary/Departments/RTI/About Telangana live in the hamburger's secondary menu instead, per MOL-05, to avoid two paths to the same content)
- [ ] **HOME-11**: Hero CTA pills — "Apply for a Service" / "Track Application Status" / "Report an Issue", floating over the hero video+scrim, homepage only, 44×44px minimum touch target
- [ ] **HOME-12**: Sticky scroll behavior — header + primary nav row stay sticky on scroll and transition from transparent-over-video (homepage hero only) to solid background once scrolled past the hero; ticker is not sticky, scrolls away with the page
- [ ] **HOME-05**: Leadership strip — Governor + CM, one compact row (not two large stacked cards)
- [ ] **HOME-06**: "What's happening now" feed — 4–6 items, one unified card format
- [ ] **HOME-07**: Numbers band — compact stat band, one visual treatment across all stats
- [ ] **HOME-08**: Trust & transparency band — RTI, Open Data Telangana, data.gov.in, Grievance redressal, promoted out of the footer
- [ ] **HOME-09**: Footer — directory links, Media, Emergency Contacts, Social, compliance badges (WCAG/GIGW/NIC/W3C), sitemap, one grid/type system

### Language & Accessibility

- [ ] **I18N-01**: Language switcher — `EN · TE · HI · UR` text toggle (not flag icons), persistent in the utility bar, visible on every page
- [ ] **I18N-02**: Selection persists across session (no forced re-selection on navigation)
- [ ] **I18N-03**: Full RTL layout mirroring for Urdu — nav order, icon direction (chevrons/back arrows), text alignment, image/text card layouts flipped — using CSS logical properties (`margin-inline-start`, not `margin-left`) from the start. Extends to the navbar system: hamburger/search swap sides, ticker scroll direction mirrors, primary nav row order mirrors, hero CTA pills reposition consistently (not just text-flip). The hero video and its scrim gradient are not mirrored, only the UI layered on top.
- [ ] **I18N-04**: Numbers and embedded English/Telugu terms stay LTR within Urdu's RTL flow (bidi correctness verified, not assumed)
- [ ] **I18N-05**: Phase-1 translation coverage — navigation, service names, hero copy, and critical citizen-facing info (emergency contacts, how to access a service) fully translated in all four languages, and demonstrated working live for the pitch

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Content

- **CONTENT-01**: Full News & Press Releases content translated across all four languages (stays Telugu/English-first initially per content-ops capacity)

### Pages

- **PAGES-01**: Citizens landing page (includes relocated CM Relief Fund donation block)
- **PAGES-02**: Business & Investment landing page
- **PAGES-03**: Visiting Telangana landing page
- **PAGES-04**: Government landing page with mega-menu (Legislature, Judiciary, Departments, RTI, About Telangana)

### Backend

- **BACKEND-01**: Real sitewide search indexing (hero search currently POC-scoped)
- **BACKEND-02**: Live news/press CMS feed integration

## Out of Scope

Explicitly excluded. Documented to prevent scope creep.

| Feature | Reason |
|---------|--------|
| State emblem redesign or simplification | Fixed government-identity input, several approval levels above a portal redesign (guideline Section E) |
| Any subpages beyond the homepage | Confirmed homepage-POC-only scope; landing pages/RTI portal are separate future work. Exception, consistent with the pathway/leadership stub pattern: hamburger destinations (Legislature/Judiciary/Departments/RTI/About Telangana) and the primary-nav Government item get minimal one-screen "coming soon" stubs so the live pitch demo never 404s — not full landing pages. |
| Full mega-menu for Government (submenu of Legislature/Judiciary/Departments/RTI/About Telangana within the primary nav row) | Decided: those five destinations live in the hamburger's secondary menu instead (MOL-05) — avoids two navigation paths to the same content |
| Full four-language content parity for news/press | Content-operations commitment deferred to Phase 2 per guideline F.3 |
| Real backend/CMS/search integration | POC uses representative content; live pitch demo doesn't require production data plumbing |
| Decorative Telangana-map graphic, duplicate "About Telangana" pill module | Guideline explicitly cuts these — no IA value, or merged into audience pathways |
| A second unrelated "brand green" or navy footer | Guideline retires these — single grounded green system only |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| THEME-01 | Phase 1 | Pending |
| THEME-02 | Phase 1 | Pending |
| THEME-03 | Phase 1 | Pending |
| THEME-04 | Phase 1 | Pending |
| THEME-05 | Phase 1 | Pending |
| THEME-06 | Phase 1 | Pending |
| FONT-01 | Phase 1 | Pending |
| FONT-02 | Phase 1 | Pending |
| FONT-03 | Phase 1 | Pending |
| FONT-04 | Phase 1 | Pending |
| FONT-05 | Phase 1 | Pending |
| FONT-06 | Phase 1 | Pending |
| ATOM-01 | Phase 1 | Pending |
| ATOM-02 | Phase 1 | Pending |
| ATOM-03 | Phase 1 | Pending |
| ATOM-04 | Phase 1 | Pending |
| ATOM-05 | Phase 1 | Pending |
| ATOM-06 | Phase 1 | Pending |
| ATOM-07 | Phase 1 | Pending |
| ATOM-08 | Phase 1 | Pending |
| ATOM-09 | Phase 1 | Pending |
| ATOM-10 | Phase 1 | Pending |
| MOL-01 | Phase 2 | Pending |
| MOL-02 | Phase 2 | Pending |
| MOL-05 | Phase 2 | Pending |
| HOME-01 | Phase 2 | Pending |
| HOME-02 | Phase 2 | Pending |
| HOME-03 | Phase 2 | Pending |
| HOME-04 | Phase 2 | Pending |
| HOME-05 | Phase 2 | Pending |
| HOME-10 | Phase 2 | Pending |
| HOME-11 | Phase 2 | Pending |
| HOME-12 | Phase 2 | Pending |
| MOL-03 | Phase 3 | Pending |
| MOL-04 | Phase 3 | Pending |
| HOME-06 | Phase 3 | Pending |
| HOME-07 | Phase 3 | Pending |
| HOME-08 | Phase 3 | Pending |
| HOME-09 | Phase 3 | Pending |
| I18N-01 | Phase 4 | Pending |
| I18N-02 | Phase 4 | Pending |
| I18N-03 | Phase 4 | Pending |
| I18N-04 | Phase 4 | Pending |
| I18N-05 | Phase 4 | Pending |

**Coverage:**
- v1 requirements: 44 total (THEME×6, FONT×6, ATOM×10, MOL×5, HOME×12, I18N×5) — up from 40 after the navbar-system supersession added MOL-05, HOME-10, HOME-11, HOME-12 (2026-08-03)
- Mapped to phases: 44/44 ✓
- Unmapped: 0 ✓

---
*Requirements defined: 2026-08-03*
*Last updated: 2026-08-03 after Phase 2 navbar-system supersession (whitehouse.gov-modeled ticker/header/nav/hero-video structure; utility-bar/no-nav-row/static-hero decisions retired; MOL-05, HOME-10, HOME-11, HOME-12 added; count corrected from 40 to 44)*
