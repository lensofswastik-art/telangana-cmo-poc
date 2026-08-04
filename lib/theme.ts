import { defineTheme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral";

// Telangana State Portal theme — Phase 1 (Design System Foundation).
// Every token value here traces to .planning/phases/01-design-system-foundation/01-UI-SPEC.md.
export const telanganaTheme = defineTheme({
  name: "telangana-default",
  extends: neutralTheme,
  color: {
    accent: "#1B5E3C", // guideline color-primary (green) — the only accent slot
    neutralStyle: "warm", // THEME-03
    contrast: "standard", // THEME-03 — explicit overrides below are already AA-verified
  },
  typography: {
    scale: { base: 16, ratio: 1.2 }, // THEME-04 -> Body 16 / Heading 28 / Display 48
    body: { family: "Hind", fallbacks: "'Hind Guntur', 'Noto Sans', sans-serif" },
    heading: { family: "Hind", fallbacks: "'Hind Guntur', 'Noto Sans', sans-serif" },
  },
  radius: { base: 4, multiplier: 0.75 }, // THEME-05 -> 3 / 6 / 9px
  tokens: {
    // Runtime-verified correction (found via computed-style inspection on the live preview,
    // not caught by the UI-SPEC): `color.accent` is a SEED fed through Astryx's own
    // expandColorScale normalization, not a literal passthrough — with accent: "#1B5E3C" the
    // rendered `--color-accent` computed to #006E3C, a different green than the guideline's
    // hand-picked, emblem-derived hex. Contrast still cleared AA either way (6.37:1 vs the
    // literal color's 7.74:1), but the guideline is explicit that this is "the one
    // officially-grounded color choice... safe to defend in a ministry review" — pixel-exact
    // fidelity matters here, so it's forced via an explicit token override, which always wins
    // over scale-generated values.
    "--color-accent": ["#1B5E3C", "#1B5E3C"],
    "--color-text-primary": ["#1A1F1C", "#1A1F1C"], // guideline color-ink
    "--color-background-surface": ["#FFFFFF", "#FFFFFF"], // guideline color-surface
    "--color-background-body": ["#F7F6F3", "#F7F6F3"], // guideline color-surface (warm off-white)
    // Runtime-verified correction: Card's fill reads `--color-background-card`, a token
    // distinct from `--color-background-surface` that neutralStyle auto-generates from the
    // accent hue (computed to #F1FFF6, a minty tint) — exactly the kind of auto-generated
    // neutral-scale pairing the UI-SPEC flagged as unverified and requiring a spot-check.
    // Locked to the guideline's dominant surface color instead.
    "--color-background-card": ["#FFFFFF", "#FFFFFF"],
    "--size-element-lg": ["44px", "44px"], // ATOM-09 — Astryx's native lg (36px) undershoots WCAG's 44px minimum

    // CLI-verified correction vs. UI-SPEC assumption (flagged back — see implementation report):
    // the real per-role weight token is `--text-label-weight` (not the UI-SPEC's guessed
    // `--font-weight-label`), confirmed via `astryx docs tokens`. Collapses Label onto the
    // locked 2-weight budget (400/600) on every script.
    "--text-label-weight": "var(--font-weight-normal)",

    // CLI-verified correction vs. UI-SPEC assumption: `astryx docs tokens` shows the neutral
    // theme's real default `--text-body-leading` is 1.4286, not the 1.5 the UI-SPEC assumed
    // needed "no override". Explicit override so EN body copy actually renders at the
    // guideline's 1.5, per FONT-05.
    "--text-body-leading": "1.5",

    // Collapses heading-2's token onto heading-1's px value (both 28px) so a semantically
    // correct <Heading level={2}> section title (nested under an h1 page title) still renders
    // at the single locked "Heading" size — avoids silently reintroducing the 23px size the
    // UI-SPEC's typography revision explicitly dropped. Judgment call, flagged in report.
    "--text-heading-2-size": "var(--text-heading-1-size)",
    "--text-heading-2-leading": "var(--text-heading-1-leading)",

    // Gold placement (Color section) — Badge "New"/category tags only, remapped onto the
    // `yellow` categorical slot since defineTheme has no second brand-accent hue. Gold text
    // on a light surface fails AA (2.97:1) — never used directly; only the tinted-background
    // pairing below is used for text. Resolves the UI-SPEC's flagged backstop: computed
    // #6B4A18 text on #C68A2E at 20% opacity over white (~#F4E8D5 effective) = 6.64:1 (AA pass).
    "--color-background-yellow": ["#C68A2E33", "#C68A2E33"],
    "--color-border-yellow": ["#C68A2E", "#C68A2E"],
    "--color-icon-yellow": ["#C68A2E", "#C68A2E"],
    "--color-text-yellow": ["#6B4A18", "#6B4A18"],
  },
  // Restrained tactile-depth custom variants — new CSS variable names, not
  // overrides of an existing token, so they can't go in `tokens` (its type is
  // closed to Astryx's known TokenName union — confirmed by a `tsc` error when
  // first attempted here). Declared as plain :root custom properties in
  // globals.css instead (--color-{primary,secondary,surface}-{tint,shade});
  // referenced below via var(). Same-hue tint/shade (HSL lightness ±9%, same
  // hue+saturation as each base), NOT translucent white/black overlays. Used
  // for BORDER color only — flat/no-shadow stays locked per ATOM-07.
  //
  // Button is deliberately untouched here: runtime inspection showed every
  // Button variant (including "secondary") renders 0px border width in
  // Astryx's neutral theme — "outlined" is a tinted fill, not a real border —
  // so a border-color override on Button is inert, invisible, dead CSS. Left
  // out rather than shipped as no-op code.
  //
  // Card/TextInput originally used a two-tone split (shade one side, tint the
  // other) to suggest raised/recessed. Dropped after visual QA: at 1px width
  // the two-color miter join reads as a rendering artifact, not depth. Single
  // uniform shade border instead — same-hue-derived, still restrained, no
  // corner artifact.
  components: {
    card: {
      base: {
        borderColor: "var(--color-surface-shade)",
      },
    },
    "text-input": {
      base: {
        // Astryx's own status:error override (higher-specificity data-status
        // selector) still wins over this base rule, so the error border stays red.
        borderColor: "var(--color-surface-shade)",
      },
    },
    badge: {
      base: {
        // Astryx's native badge radius is a hardcoded 9999px full pill —
        // doesn't come from our radius scale at all, so it visually clashed
        // against Button/Card/TextInput's small 3-9px corners. Constrained to
        // match the same restrained system.
        borderRadius: "var(--radius-element)",
      },
    },
  },
});
