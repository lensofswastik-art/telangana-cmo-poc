# Telangana State Portal — Redesign Guideline
**Purpose:** the working reference to design against for the homepage POC. Where the earlier `telangana-portal-redesign-direction.md` explained *why*, this doc specifies *what to build*.
**Covers:** Information Architecture · Visual Direction · Homepage Section Order · Brand & Identity Constraints · Language Switcher · Type System Audit

---

## A correction from the last doc, upfront

The previous doc referenced "Telangana flag colors (red/black/white)" as a basis for the accent palette. That doesn't hold up — India follows a one-national-flag policy, and there is no separately notified Telangana *state* flag (party flags, e.g. the pink BRS flag, aren't state symbols). What Telangana does have officially is the **state emblem**, adopted June 2, 2014: the Kakatiya Kala Thoranam arch with the Charminar inside it, the Sarnath Lion Capital above, and a **green border**, designed by Laxman Aelay. Section E below rebuilds the color direction on that actual fact instead of an invented one. Flagging this correction directly rather than letting it stand. [Source: Emblem of Telangana, Wikipedia]

---

## B. Information architecture

### B.1 Primary navigation (audience-first)

```
Utility bar (always visible):  [Search]     [EN | TE | HI | UR]     [Accessibility]     [Emergency numbers]
Header:  [State emblem]  [Telangana Rising logo]  [Telangana State Portal — wordmark]

Primary nav:
├── Citizens
├── Business & Investment
├── Visiting Telangana
└── Government  (mega-menu ▾)
     ├── Legislature
     ├── Judiciary
     ├── Departments
     ├── RTI
     └── About Telangana (history, culture, language — moved out of the hero)
```

Every item on the *current* site's flat nav (Home / About / Government / Legislature / Judiciary / Departments / Services / Contacts / RTI) still exists — nothing is deleted. It's reorganized so a first-time visitor lands on an intent, not a civic-structure term they may not know how to parse.

### B.2 Homepage sitemap (what links out from the homepage)

| Homepage block | Links to |
|---|---|
| Hero search | Sitewide search results, or direct deep-link if a service match is found |
| Hero outcome tiles (3–4) | Citizens / Business / Visiting / Government landing pages |
| Audience pathway cards | Same four landing pages, larger entry point |
| Leadership strip | Governor's Office page, CM's Office page |
| "What's happening now" feed | Individual news/press items, full News & Press Releases index |
| Numbers band | Budget page, Industrial Policy page, Tourism page, Digital Services index |
| Trust & transparency strip | RTI portal, Open Data Telangana, data.gov.in, Grievance redressal |
| Footer | Directory links, Media, Emergency Contacts, Social, Sitemap, compliance/legal pages |

### B.3 Naming convention

Use plain, task-oriented labels over department-speak wherever the homepage links out: "Find a service" not "e-Governance Initiatives"; "Start a business" not "Industries & Commerce Department." Save formal department names for the Government mega-menu, where a visitor is already looking for civic structure, not a task.

---

## C. Homepage section order

Nine sections, each with one job. If a proposed addition doesn't clearly serve the job listed, it doesn't belong in that section.

| # | Section | Job | Content | Layout notes |
|---|---|---|---|---|
| 1 | Utility bar | Orientation | Search, language switcher, accessibility tools, emergency contacts | Slim, persistent, same on every page — not just homepage |
| 2 | Header | Identity | State emblem + Telangana Rising logo (both fixed assets, untouched) + wordmark | Official marks per Section E placement rules |
| 3 | Hero | State the capability | One headline naming what Telangana enables (not a history line) + 3–4 numbers-backed outcome tiles + a real search field | No carousel. One static, confident statement beats five rotating banners nobody reads past the first |
| 4 | Audience pathways | Route the visitor | 4 equal-weight cards: Citizens / Business / Visiting / Government | This is the promoted green-pill concept from the old site — now doing real navigational work, not decoration |
| 5 | Leadership strip | Institutional presence | Governor + CM, one compact row | Not two large stacked cards competing with the hero |
| 6 | What's happening now | Show the state is active | 4–6 items, one unified card format regardless of whether the source is a press release, event photo, or video | Replaces four separate old formats (What's New / News / Photo Gallery / Video Gallery) with one |
| 7 | Numbers that build confidence | Evidence of capability | Compact stat band: budget outlay, industrial policy headline figures, tourism footfall, digitized-services count | One visual treatment, not three different card styles as today |
| 8 | Trust & transparency | Evidence of accountability | RTI, Open Data Telangana, data.gov.in, Grievance redressal | Promoted from footer-basement to its own visible band — this is what "confidence" is actually made of |
| 9 | Footer | Everything else, findable | Directory links, Media, Emergency Contacts, Social, compliance badges (WCAG/GIGW/NIC/W3C retained), sitemap | Same information as today, one grid/type system |

**Cut from the current homepage entirely (relocated, not deleted):** CM Relief Fund donation block → Citizens landing page. Decorative Telangana-map graphic → removed, does no IA work. Duplicate "About Telangana" pill module → merged into section 4.

---

## D. Visual direction

### D.1 Color

Built on the one fact available (the emblem's green), not an invented palette.

| Token | Role | Starting hex (verify against emblem asset at implementation) | Notes |
|---|---|---|---|
| `color-primary` | Institutional green, echoes the emblem border | `#1B5E3C` (deep, muted — not a bright "app" green) | The only officially-grounded color choice available; safe to defend in a ministry review |
| `color-accent` | Warm highlight, secondary CTA emphasis | `#C68A2E` (ochre/gold, referencing Charminar sandstone and Kakatiya-era architecture) | Used sparingly — the pmo.gov.sg lesson: one accent, used rarely, reads as more confident than several used often |
| `color-ink` | Body text, headers | `#1A1F1C` (near-black, warm-neutral rather than pure black) | |
| `color-surface` | Page background | `#FFFFFF` / `#F7F6F3` (warm off-white) | Avoid stark clinical white — small warmth keeps it from feeling like a SaaS product |
| `color-footer` | Footer background | `#12241C` (dark, derived from `color-primary`, not an unrelated navy) | Current site's footer is a disconnected blue; this ties the footer back to the one grounded brand color |

**Retired from the current site's palette:** the navy/blue panels and the separate green-pill-button green (unrelated to the emblem green) — both replaced by the single grounded system above. Orange/saffron nav text is also retired; it read as a generic "Indian government" cue rather than anything specifically Telangana.

**Open decision, flagged for sign-off:** whether `color-primary` (green) or `color-accent` (gold) should carry the *primary* CTA weight. Recommendation: green for primary actions (search, main CTAs — ties to the official mark), gold reserved for secondary emphasis and small highlight moments (numbers band, active states). Swastik's call.

### D.2 Typography

See Section F for the full audit. Summary: **Hind** (Latin + Devanagari/Hindi) + **Hind Guntur** (Latin + Telugu) as the primary UI pairing, **Noto Nastaliq Urdu** for Urdu editorial content, with a compact Arabic-script fallback for dense UI chrome. Three-level hierarchy: Display (hero headline, ~40–56px) / Heading (section titles, ~24–32px) / Body (~16–18px), consistent across all four languages even though the point-size-to-visual-weight ratio differs per script (see F.5).

### D.3 Grid & spacing

8px base spacing unit. 12-column grid, max content width ~1280px, generous section padding (96–120px vertical between major sections) — the current site's sections run edge-to-edge with barely any breathing room, which is part of why it reads as cluttered. Consistent gutter and card padding across every card type (audience pathway cards, news cards, stat tiles) — same radius, same shadow (or no shadow — flat with a 1px border is more "government," less "app").

### D.4 Components

One card shape. One button system: primary (filled green), secondary (outlined), tertiary (text link with arrow) — no third or fourth button color sneaking in anywhere. One icon set, single weight, line-based. This is a discipline rule more than a style rule — the guideline's job is to make sure nobody adds a fifth button color six months into build.

### D.5 Imagery

Real photography only, consistent crop ratio (recommend 3:2 or 16:9, pick one and hold it everywhere), consistent color grade (slightly warm, slightly desaturated — avoid the oversaturated event-photography look visible in the current site's galleries). No stock photography, no decorative illustration, no emoji-style icons.

---

## E. Brand & identity constraints

These are fixed inputs, not design decisions — confirmed non-negotiable.

- **State emblem:** used exactly as provided, never recolored, never simplified, never placed on a busy background. Minimum clear space around it equal to the height of the Charminar element within the mark. Minimum digital size: large enough that the Telugu/English/Urdu/Sanskrit text ringing the seal stays legible (do not shrink below the point where that text becomes a gray smudge — test at actual header height, not just "looks fine zoomed in").
- **"Telangana Rising" logo:** retained as-is, positioned per current header convention (alongside, not behind, the emblem).
- **Emblem's own green border:** the one legitimately "official" color available — used as the basis for `color-primary` (Section D.1). Do not introduce a second, unrelated "brand green" alongside it — that duplication is part of what makes the current site's palette feel accidental rather than designed.
- **Cultural/architectural motif (Kakatiya arch / Charminar silhouette):** usable as a subtle, low-opacity background or divider element — e.g., a faint arch silhouette behind the hero, or a thin divider pattern between sections. Never as a repeated decorative graphic competing with content. This is the one place regional visual character shows up beyond the fixed logo marks, matching how Elysee references French symbols through restraint rather than repetition.
- **Compliance badges (WCAG, GIGW, NIC, W3C) and RTI mark:** retained exactly, promoted to the Trust & Transparency band (Section C, row 8) instead of footer-basement placement.
- **What NOT to touch:** don't attempt a "modernized" or simplified redraw of the state emblem itself as part of this POC. That's a government-identity decision several levels above a portal redesign, and Section 8.2 of the amendment history (the 2014 correction requiring "Satyameva Jayate" be added back in) is a reminder that this mark went through a formal approval process — treat it as fixed input, not a design surface.

---

## F. Language switcher — spec

### F.1 Placement & interaction

- Persistent in the utility bar (Section C, row 1), visible on every page — header *and* footer, following the elysee.fr pattern of never burying it in a menu.
- Text toggle, not flag icons: `EN · TE · HI · UR`. Flags represent countries, not languages, and Telugu/Hindi/Urdu are all spoken across multiple states — the wrong metaphor here.
- Selection persists across the session (don't force re-selection on every page navigation).

### F.2 RTL handling for Urdu

This is a layout-engineering requirement, not just a text-swap:

- Full mirrored layout when Urdu is active: nav order, icon direction (back arrows, chevrons), text alignment, card layouts that have an implied reading direction (e.g., image-left-text-right patterns flip).
- Use CSS logical properties (`margin-inline-start`, not `margin-left`) from the start of build — retrofitting RTL onto a Latin-first-assumption codebase is the expensive way to do this.
- Numbers and any embedded English/Telugu terms within Urdu text stay LTR *within* the RTL flow (standard bidi behavior) — verify this renders correctly, it's a common breakage point.

### F.3 Content strategy (phased, recommended)

Full four-language content parity on day one is a content-operations commitment, not just a design one. Recommended phasing:

- **Phase 1 (POC / launch):** Navigation, service names, hero copy, and critical citizen-facing information (emergency contacts, how to access a service) fully translated in all four languages. This is also the phase that should be functionally demonstrated in the pitch — Swastik flagged this as something that needs to visibly work, not just be described.
- **Phase 2:** News & press content translated as capacity allows — likely stays Telugu/English-first given that's the current content team's real output pattern, with Hindi/Urdu added progressively rather than blocking launch.

This is a recommendation, not a decision Swastik or the ministry has confirmed — flagged as open in the previous doc and still open.

---

## G. Type system audit — English, Telugu, Hindi, Urdu

### G.1 What was evaluated

Government-site typography needs three things simultaneously: full, correct Unicode glyph coverage per script (GIGW-compliant Indian government sites are expected to be Unicode-compliant — see [guidelines.india.gov.in](https://guidelines.india.gov.in/gigw3/); the detailed typography clause sits inside the GIGW 3.0 Compliance Handbook PDF and is worth a dedicated compliance pass before build, flagged below), visual coherence across scripts so the site doesn't look like four unrelated fonts stapled together when the switcher is used, and free/open licensing suitable for web embedding at scale.

### G.2 Recommendation: Hind superfamily (English + Hindi + Telugu) + Noto Nastaliq Urdu (Urdu)

| Script | Font | Why |
|---|---|---|
| **Latin (English)** | **Hind** | Same family as the Hindi option below — this is the key move. Hind was purpose-built by the Indian Type Foundry as a matched Latin + Devanagari pairing (originally commissioned for large-scale UI use), so English and Hindi share consistent x-height, stroke weight, and proportion by design, not by coincidence. |
| **Hindi (Devanagari)** | **Hind** | Same file/family as above — Devanagari glyphs ship in the same font. Free, Google Fonts–hosted, wide adoption. |
| **Telugu** | **Hind Guntur** | Sibling family in the same Indian Type Foundry superfamily (Hind, Hind Guntur, Hind Vadodara, Hind Siliguri, Hind Madurai...) — deliberately drawn to match Hind's weight and proportions across scripts. This is the actual answer to "consistency": when the switcher flips EN→TE, the site's *typographic voice* doesn't change even though the script does. |
| **Urdu** | **Noto Nastaliq Urdu**, for headlines and body/editorial content | Nastaliq is the script style Urdu readers actually expect (unlike Arabic-language content, which typically uses Naskh) — using a non-Nastaliq style for Urdu reads as "Arabic," not "Urdu," to a Nastaliq-literate reader. Free, Google-maintained, full Unicode coverage. |
| **Urdu, compact UI only** | **Noto Sans Arabic**, for nav labels/buttons/dense chrome | Nastaliq's diagonal, cascading letterforms need roughly 1.6–2× the line-height of Latin/Devanagari and don't stay crisp at small UI sizes (12–14px nav labels). Reserve true Nastaliq for headlines and reading-length body copy where its character matters; use the more horizontal, geometric Noto Sans Arabic for compact interface chrome where legibility at small size wins over calligraphic authenticity. |

### G.3 Fallback stack (implementation reference)

```css
/* Default (EN/TE/HI contexts) */
font-family: 'Hind', 'Hind Guntur', 'Noto Sans', sans-serif;

/* Urdu context (RTL, editorial) */
font-family: 'Noto Nastaliq Urdu', 'Noto Sans Arabic', 'Noto Sans', sans-serif;

/* Urdu context (compact UI chrome) */
font-family: 'Noto Sans Arabic', 'Noto Sans', sans-serif;
```

### G.4 Weight & variable font notes

Hind and Hind Guntur ship in a limited static weight set (Light/Regular/Medium/SemiBold/Bold) rather than as a variable font — fine for the three-level hierarchy in Section D.2, but don't design a fourth in-between weight expecting it to exist. Noto Nastaliq Urdu has more limited weight range than the Latin/Devanagari/Telugu options (historically closer to a single default weight with a bold), which is a real constraint: don't plan an Urdu type hierarchy that depends on five weight steps the font doesn't have — lean on size and spacing for hierarchy in Urdu contexts instead of weight.

### G.5 Line-height per script (why one universal line-height breaks this)

Devanagari and Telugu both carry more vertical complexity per line than Latin (conjunct consonants, vowel marks above/below the baseline) and read better at a slightly taller line-height than Latin body text typically uses. Urdu Nastaliq needs more still, for the reasons in G.2. Recommend script-specific line-height tokens rather than one fixed value applied everywhere:

| Script | Suggested line-height (body text) |
|---|---|
| Latin (EN) | 1.5 |
| Devanagari (HI) | 1.6 |
| Telugu (TE) | 1.65 |
| Urdu Nastaliq (UR, editorial) | 1.9–2.0 |
| Urdu Arabic/UI (UR, compact) | 1.6 |

### G.6 Before this ships: one open compliance item

GIGW 3.0's full typography/Unicode-compliance clauses live inside the Compliance Handbook PDF, not the guidelines landing page — worth a dedicated 30-minute compliance read against these font choices before final sign-off, rather than assuming the recommendation above is automatically compliant. Flagging this as a to-do, not asserting it's already cleared.

---

## H. Summary of what's still open (carried + updated from the direction doc)

1. Green vs. gold as primary CTA color (Section D.1) — recommendation given, needs Swastik's sign-off.
2. Translation phasing for the POC vs. full launch (Section F.3) — recommendation given, needs ministry input on content-ops capacity.
3. GIGW 3.0 Compliance Handbook typography clause — needs a direct read against Section G's font choices before final sign-off.
4. Kakatiya arch/Charminar motif treatment (Section E) — direction given (low-opacity, restrained), exact application still a visual-design-stage call.
