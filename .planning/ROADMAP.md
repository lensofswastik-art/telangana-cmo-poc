# Roadmap: Telangana State Portal — Homepage POC

## Overview

Four vertical-MVP phases carry this from an unused Astryx install to a ministry-presentable, live-demoable homepage. Because the pitch is imminent, phases are sequenced to surface something visually demoable as early as possible rather than finishing one horizontal layer (all theming, then all components, then all pages) before anything can be shown. Phase 1 proves the themed design system itself is correct — colors, four scripts, six atoms, AA contrast, and RTL — on a standalone preview page. Phases 2 and 3 assemble the nine-section homepage in two narrative beats (identity/capability/routing, then evidence/trust), so the top of the page is reviewable before the rest is finished. Phase 4 isolates the highest-risk, highest-stakes piece — the live EN/TE/HI/UR switcher with full Urdu RTL mirroring — as its own dedicated phase, since the project's Core Value explicitly treats this as the thing that can sink the pitch if it doesn't work live.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [ ] **Phase 1: Design System Foundation** - Astryx themed to guideline tokens; six atoms styled; four scripts loaded; proven live on an atom preview page in both default and Urdu/RTL contexts
- [ ] **Phase 2: Homepage — Identity, Capability & Routing** - Utility bar through leadership strip assembled and live: the page's opening pitch narrative
- [ ] **Phase 3: Homepage — Evidence & Trust** - News feed, numbers band, trust & transparency band, and footer complete the full nine-section homepage
- [ ] **Phase 4: Working Language Switcher & RTL Live Demo** - EN/TE/HI/UR switcher live across the assembled homepage, full Urdu RTL mirroring, session persistence

## Phase Details

### Phase 1: Design System Foundation
**Goal**: The Astryx design system is themed against the guideline's tokens and provably correct — colors, typography, spacing, and six core atoms — verified live in a browsable preview page in both the default (EN/TE/HI) and Urdu/RTL contexts, so the underlying visual system can be shown to stakeholders even before the homepage exists.
**Mode:** mvp
**Depends on**: Nothing (first phase)
**Requirements**: THEME-01, THEME-02, THEME-03, THEME-04, THEME-05, THEME-06, FONT-01, FONT-02, FONT-03, FONT-04, FONT-05, FONT-06, ATOM-01, ATOM-02, ATOM-03, ATOM-04, ATOM-05, ATOM-06, ATOM-07, ATOM-08, ATOM-09, ATOM-10
**Success Criteria** (what must be TRUE):
  1. A live atom preview route renders all six themed atoms — Button, TextInput, Card, Icon, Badge, Link — in every documented variant, using the guideline's green/gold/ink/surface tokens.
  2. The same preview route, switched to Urdu, renders every atom mirrored (RTL) and set in Noto Nastaliq Urdu / Noto Sans Arabic, with no visual breakage.
  3. Every text/background color pairing shown on the preview page measures at or above WCAG 2.1 AA contrast (4.5:1 body, 3:1 large text/UI) against computed values, not eyeballed.
  4. Button, TextInput, and Link show a visible keyboard-focus outline on tab, and every clickable atom (including icon-buttons) measures at least 44×44px.
  5. Hind, Hind Guntur, Noto Nastaliq Urdu, and Noto Sans Arabic all load and render their respective scripts with the guideline's per-script line-heights (EN 1.5 / HI 1.6 / TE 1.65 / UR-Nastaliq 1.9–2.0 / UR-Arabic-UI 1.6).
**Plans**: TBD
**UI hint**: yes

Plans:
- [ ] TBD (populated by /gsd-plan-phase)

### Phase 2: Homepage — Identity, Capability & Routing
**Goal**: A visitor landing on the homepage immediately sees who this is (state identity), what Telangana enables (hero statement + real search), and where to go next (audience pathways + institutional leadership) — the part of the page that carries the pitch's opening narrative.
**Mode:** mvp
**Depends on**: Phase 1
**Requirements**: MOL-01, MOL-02, HOME-01, HOME-02, HOME-03, HOME-04, HOME-05
**Success Criteria** (what must be TRUE):
  1. The utility bar (search, language-toggle slot, accessibility tools, emergency numbers) is visible and persistent at the top of the page.
  2. The header shows the state emblem and "Telangana Rising" logo (untouched, at legible size) alongside the portal wordmark, per official placement rules.
  3. The hero states one static capability headline, shows 3–4 numbers-backed outcome tiles, and includes a real (POC-scoped) search field — no carousel.
  4. Four equal-weight audience pathway cards (Citizens / Business & Investment / Visiting Telangana / Government) are visible and route to their intended destinations.
  5. A single compact leadership strip row shows Governor + CM together — not two large stacked cards.
**Plans**: TBD
**UI hint**: yes

Plans:
- [ ] TBD (populated by /gsd-plan-phase)

### Phase 3: Homepage — Evidence & Trust
**Goal**: Scrolling further, a visitor sees proof the state is active and accountable — recent activity, headline numbers, transparency commitments, and a complete, navigable footer — completing the full nine-section homepage from the guideline's Section C.
**Mode:** mvp
**Depends on**: Phase 2
**Requirements**: MOL-03, MOL-04, HOME-06, HOME-07, HOME-08, HOME-09
**Success Criteria** (what must be TRUE):
  1. A "What's happening now" feed shows 4–6 items in one unified card format regardless of source type (press release / event photo / video).
  2. A numbers band shows compact stats (budget outlay, industrial policy figures, tourism footfall, digitized-services count) in one consistent visual treatment.
  3. A Trust & Transparency band is visible as its own section — not buried in the footer — linking RTI, Open Data Telangana, data.gov.in, and Grievance redressal.
  4. The footer contains directory links, Media, Emergency Contacts, Social, the four compliance badges (WCAG/GIGW/NIC/W3C), and a sitemap, in one consistent grid/type system.
  5. The full homepage scrolls top-to-bottom as one coherent nine-section page, matching the guideline's Section C order.
**Plans**: TBD
**UI hint**: yes

Plans:
- [ ] TBD (populated by /gsd-plan-phase)

### Phase 4: Working Language Switcher & RTL Live Demo
**Goal**: The homepage genuinely works in all four languages, live — a stakeholder can click EN/TE/HI/UR in the utility bar during the pitch and watch the entire assembled page (including full RTL mirroring for Urdu) respond correctly, with the selection persisting across navigation.
**Mode:** mvp
**Depends on**: Phase 3
**Requirements**: I18N-01, I18N-02, I18N-03, I18N-04, I18N-05
**Success Criteria** (what must be TRUE):
  1. Clicking EN, TE, HI, or UR in the utility bar switches all Phase-1-scope content (nav, service names, hero copy, emergency contacts, "how to access a service") live, with no page reload.
  2. Switching to Urdu mirrors the entire homepage layout — nav order, chevron/back-arrow direction, text alignment, and image/text card layouts all flip — via CSS logical properties, not a text-only swap.
  3. Numbers and any embedded English/Telugu terms inside Urdu content stay left-to-right within the mirrored RTL flow.
  4. The selected language persists across page navigation/reload within the session — no forced re-selection.
  5. All four languages are demonstrated live end-to-end on the fully assembled homepage — the exact scenario walked through in the pitch.
**Plans**: TBD
**UI hint**: yes

Plans:
- [ ] TBD (populated by /gsd-plan-phase)

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Design System Foundation | 0/TBD | Not started | - |
| 2. Homepage — Identity, Capability & Routing | 0/TBD | Not started | - |
| 3. Homepage — Evidence & Trust | 0/TBD | Not started | - |
| 4. Working Language Switcher & RTL Live Demo | 0/TBD | Not started | - |
