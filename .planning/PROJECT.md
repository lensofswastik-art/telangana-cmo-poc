# Telangana State Portal — Homepage POC

## What This Is

A redesigned homepage proof-of-concept for the Telangana State Portal, built in Next.js using Meta's Astryx design system (`@astryxdesign/*`, already installed). It replaces the current cluttered, inconsistent government homepage with a calm, audience-first, four-language (English/Telugu/Hindi/Urdu) homepage that a ministry can sign off on. Design and content direction come from `telangana-portal-redesign-guideline.md` in this repo — IA, section order, color/type system, and brand constraints are already specified there.

## Core Value

A demoable, ministry-presentable homepage — themed, accessible (WCAG 2.1 AA), and with a genuinely working language switcher (including Urdu RTL) — ready in time for the pitch. If the language switcher and the visual system don't both actually work live, the pitch fails regardless of what else is built.

## Requirements

### Validated

(None yet — ship to validate. Existing code is an unmodified `create-next-app` scaffold with Astryx packages installed but unused.)

### Active

- [ ] Astryx theme configured from guideline tokens (color, typography per script, radius, motion) — WCAG AA verified, not eyeballed
- [ ] Six core Astryx atoms themed: Button, TextInput, Card, Icon, Badge, Link — real APIs pulled from the Astryx CLI, not assumed
- [ ] Four-script font system wired (Hind / Hind Guntur / Noto Nastaliq Urdu / Noto Sans Arabic) with per-script line-height
- [ ] Atom preview page (EN/TE/HI theme + Urdu/RTL theme) for visual sanity check
- [ ] Molecules built on the atoms: nav items, audience pathway cards, news/feed cards, stat tiles
- [ ] Full homepage assembled per guideline Section C (9 sections: utility bar, header, hero, audience pathways, leadership strip, news feed, numbers band, trust & transparency, footer)
- [ ] Working language switcher: EN · TE · HI · UR text toggle, persistent across session, full RTL layout mirroring for Urdu
- [ ] Phase-1 translation coverage per guideline F.3: nav, service names, hero copy, critical citizen info (emergency contacts, service access) in all four languages
- [ ] Accessibility: visible keyboard focus states, 44×44px minimum touch targets, AA contrast on every color pairing

### Out of Scope

- Citizens / Business & Investment / Visiting Telangana / Government landing pages and all other subpages — homepage POC only, confirmed by user
- Full four-language content parity (News & Press content translation) — deferred to Phase 2 per guideline F.3, stays Telugu/English-first for now
- Backend/CMS integration, real search indexing, real news/press data feed — POC uses representative content
- Redrawing or modifying the state emblem itself — fixed input, not a design surface (guideline Section E)

## Context

- **Deadline is imminent** — pitch is tomorrow or the day after. Every phase decision should bias toward a demoable state early over completeness.
- **Guideline doc**: `telangana-portal-redesign-guideline.md` (repo root) is the source of truth for IA, section order, color/type tokens, and brand constraints. Treat its Section H recommendations (green as primary CTA color, phased translation, Kakatiya-arch motif as low-opacity background, GIGW handbook read still pending) as decided — don't re-litigate.
- **Design system**: Meta's Astryx (`@astryxdesign/core`, `@astryxdesign/cli`, `@astryxdesign/theme-neutral`) is already installed but unused. Astryx ships accessible primitives — theme and use them, don't build atoms from scratch or fork/wrap source. The CLI (`npm run astryx -- <cmd>`) is the source of truth for component APIs, theme config shape, and font-loading mechanism — verify against it rather than assuming from memory; if the CLI contradicts an assumption, the CLI wins and gets flagged.
- **Codebase state**: fresh `create-next-app` scaffold (Next.js 16.2, React 19.2, Tailwind 4) — `app/page.tsx`, `app/layout.tsx`, `app/globals.css` are all untouched defaults. Full mapping in `.planning/codebase/`.
- **Brand facts**: no separate Telangana state flag exists (one-national-flag policy). The only officially-grounded color source is the state emblem's green border. Emblem and "Telangana Rising" logo are fixed assets — used as-is, never recolored/simplified.
- **Compliance**: GIGW 3.0 (Government of India website guidelines) applies — Unicode compliance, WCAG 2.1 AA, retained compliance badges (WCAG/GIGW/NIC/W3C) and RTI mark in the Trust & Transparency band.
- **Aesthetic direction**: restrained and professional — "not too generic, not too fancy." Flat/1px-border over heavy shadow, small conservative border radius, minimal-to-no motion, one accent (gold) used sparingly. Avoid both generic-SaaS-template and over-decorated looks.

## Constraints

- **Timeline**: Pitch is tomorrow or the day after — extremely tight. Phase sizing and workflow config should minimize ceremony and maximize demoable progress per unit time.
- **Tech stack**: Next.js 16 / React 19 / Tailwind 4 / Meta's Astryx design system — locked, don't introduce a competing component library or CSS approach.
- **Design fidelity**: Must build against `telangana-portal-redesign-guideline.md` — don't invent colors, IA, or section structure not grounded in that doc or in verified Astryx capability.
- **Accessibility/Compliance**: WCAG 2.1 AA on every color pairing (4.5:1 body text, 3:1 large text/UI), GIGW 3.0 Unicode compliance, full RTL correctness for Urdu.
- **Brand assets**: State emblem and "Telangana Rising" logo are fixed, non-negotiable inputs — never recolored, resized below legibility, or redrawn.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Use Meta's Astryx design system instead of building components from scratch | Already installed; ships accessible, themeable primitives — faster path to a polished, compliant POC under time pressure | — Pending |
| Homepage-only scope (no subpages) | Confirmed by user — this is a pitch artifact, not the full portal | ✓ Good |
| Treat guideline Section H recommendations as decided (green primary CTA, phased translation, low-opacity arch motif) | User confirmed — no time to re-litigate open design questions before the pitch | ✓ Good |
| Green (`#1B5E3C`) as primary CTA color, gold (`#C68A2E`) as sparing secondary accent | Green is the only officially-grounded color (from the state emblem border); guideline recommendation | ✓ Good |
| Flat/1px-border-leaning aesthetic over heavy shadows, small conservative radius | "Restrained, not too fancy, government feel" per guideline and user's explicit taste direction | — Pending (design-depth reference image not yet provided) |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-08-03 after initialization*
