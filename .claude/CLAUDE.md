<!-- GSD:project-start source:PROJECT.md -->

## Project

**Telangana State Portal — Homepage POC**

A redesigned homepage proof-of-concept for the Telangana State Portal, built in Next.js using Meta's Astryx design system (`@astryxdesign/*`, already installed). It replaces the current cluttered, inconsistent government homepage with a calm, audience-first, four-language (English/Telugu/Hindi/Urdu) homepage that a ministry can sign off on. Design and content direction come from `telangana-portal-redesign-guideline.md` in this repo — IA, section order, color/type system, and brand constraints are already specified there.

**Core Value:** A demoable, ministry-presentable homepage — themed, accessible (WCAG 2.1 AA), and with a genuinely working language switcher (including Urdu RTL) — ready in time for the pitch. If the language switcher and the visual system don't both actually work live, the pitch fails regardless of what else is built.

### Constraints

- **Timeline**: Pitch is tomorrow or the day after — extremely tight. Phase sizing and workflow config should minimize ceremony and maximize demoable progress per unit time.
- **Tech stack**: Next.js 16 / React 19 / Tailwind 4 / Meta's Astryx design system — locked, don't introduce a competing component library or CSS approach.
- **Design fidelity**: Must build against `telangana-portal-redesign-guideline.md` — don't invent colors, IA, or section structure not grounded in that doc or in verified Astryx capability.
- **Accessibility/Compliance**: WCAG 2.1 AA on every color pairing (4.5:1 body text, 3:1 large text/UI), GIGW 3.0 Unicode compliance, full RTL correctness for Urdu.
- **Brand assets**: State emblem and "Telangana Rising" logo are fixed, non-negotiable inputs — never recolored, resized below legibility, or redrawn.

<!-- GSD:project-end -->

<!-- GSD:stack-start source:codebase/STACK.md -->

## Technology Stack

## Languages

- TypeScript 5.x - All application code in `app/` directory
- JavaScript (ES2017+) - Configuration files (`.mjs` format for ESM compatibility)

## Runtime

- Node.js (version not explicitly pinned)
- npm - with lockfile present at `package-lock.json`

## Frameworks

- Next.js 16.2.12 - Full-stack React framework with built-in routing, server components, and image optimization
- React 19.2.4 - UI library
- Tailwind CSS 4 - Utility-first CSS framework for styling
- @tailwindcss/postcss 4.x - PostCSS plugin for Tailwind CSS v4
- Not configured - No test framework or library present in dependencies
- PostCSS 4 - CSS processing pipeline via `postcss.config.mjs`
- Next.js Built-in Build System - Webpack-based bundler and development server
- TypeScript Compiler (tsc) - Handled by Next.js

## Key Dependencies

- next 16.2.12 - React framework and build toolchain
- react 19.2.4 - UI rendering library
- react-dom 19.2.4 - React DOM bindings
- tailwindcss 4.x - Utility-first CSS framework
- @tailwindcss/postcss 4.x - Tailwind CSS PostCSS integration
- postcss - CSS processing pipeline
- @types/node 20.x - TypeScript type definitions for Node.js
- @types/react 19.x - TypeScript type definitions for React
- @types/react-dom 19.x - TypeScript type definitions for React DOM
- eslint 9.x - Linting and code quality
- eslint-config-next 16.2.12 - ESLint configuration for Next.js best practices
- typescript 5.x - TypeScript compiler and language support

## Configuration

- Environment variables: Not explicitly configured (`.env*` files listed in `.gitignore`)
- No configuration management library in use
- `next.config.ts` - Next.js configuration file (currently minimal/empty)
- `tsconfig.json` - TypeScript compiler configuration
- `postcss.config.mjs` - PostCSS configuration for Tailwind CSS
- `eslint.config.mjs` - ESLint configuration using flat config format
- `.gitignore` - Standard Node.js and Next.js exclusions

## Platform Requirements

- Node.js with npm
- TypeScript knowledge recommended
- Modern browser with ES2017+ support
- Deployment target: Vercel (recommended per README)
- Alternatively: Any Node.js compatible hosting (Netlify, self-hosted, etc.)
- Build command: `npm run build`
- Start command: `npm run start`
- Development server: `npm run dev` (localhost:3000)

<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->

## Conventions

## Naming Patterns

- Page/layout files: PascalCase with descriptive names - `page.tsx`, `layout.tsx`
- Component files: PascalCase matching component name - `RootLayout` in `layout.tsx`
- CSS files: kebab-case - `globals.css`
- Components: PascalCase starting with capital letter - `RootLayout()`, `Home()`
- Constants: camelCase - `geistSans`, `geistMono`
- Exported named constants: lowercase or camelCase - `metadata`
- camelCase for variable declarations - `geistSans`, `geistMono`
- Constants and configuration objects: lowercase/camelCase - `metadata`, `eslintConfig`
- PascalCase for type definitions - `Metadata`, `NextConfig`
- Import type declarations: `import type { TypeName } from "source"`

## Code Style

- No Prettier configuration present - uses ESLint default formatting
- 2-space indentation (inferred from existing code)
- Semicolons required (ESLint default)
- Single/double quotes: Mixed (no enforced preference in current config)
- ESLint v9 with `eslint-config-next` and `@eslint/config-next/typescript`
- Configuration file: `eslint.config.mjs` (flat config format)
- Run with: `npm run lint`
- ESLint config ignores: `.next/**`, `out/**`, `build/**`, `next-env.d.ts`

## Import Organization

- `@/*` configured in `tsconfig.json` but not actively used in current minimal codebase
- When used, import from project root: `import Component from "@/components/Component"`
- Use `import type` for TypeScript type imports: `import type { Metadata } from "next"`
- Keeps runtime bundle clean by excluding type-only imports

## Error Handling

- Current codebase has minimal error handling as it's a fresh scaffolded project
- No try-catch blocks, error boundaries, or error state management observed
- Error handling should be added as features are developed
- For API routes and server components: Use proper error responses
- For client components: Implement error boundaries for React components

## Logging

- No logging setup currently in place
- When adding logging: Consider using `console` for development or integrate Winston/Pino for production
- Log level guidelines to follow when adding logging infrastructure:

## Comments

- Minimal comments observed in this scaffold
- Add comments for:
- Avoid comments that restate code intent
- Not currently used in the project
- When adding: Document exported functions, components, and types with JSDoc for better IDE support
- Example pattern:

## Function Design

- Keep functions focused and small (single responsibility)
- Current components are simple - as complexity grows, break into sub-components
- Use destructuring for component props - `({ children }: Readonly<{ children: React.ReactNode }>)`
- Provide types for all parameters in TypeScript
- Components return JSX.Element
- Ensure explicit return types for better type safety

## Module Design

- Default export for page and layout components in Next.js app directory
- Named exports for utilities and types
- Pattern: `export default function ComponentName() { }`
- Not currently used in this minimal project
- When organizing features: Consider barrel exports from index.ts files for cleaner imports

## Spacing and Whitespace

- Single blank line between logical sections in components
- Consistent spacing around JSX attributes
- className attributes use template literals for conditional classes

## TypeScript Configuration

- `strict: true`
- `noEmit: true` - TypeScript is used for type checking only, not compilation
- `isolatedModules: true` - Each file can be transpiled independently

<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->

## Architecture

## System Overview

```text

```

## Component Responsibilities

| Component | Responsibility | File |
|-----------|----------------|------|
| Root Layout | Sets up HTML structure, fonts, metadata, and body styling | `app/layout.tsx` |
| Homepage | Renders the Telangana State Portal homepage with sections as per redesign guidelines | `app/page.tsx` |
| Global Styles | Tailwind CSS imports and CSS custom properties for theming (colors, fonts) | `app/globals.css` |
| Static Assets | SVG files, icons, and images used throughout the site | `public/` |

## Pattern Overview

- Server-side rendering (SSR) by default for all routes
- React Server Components for data fetching and layout
- Client Components where interactivity is needed (marked with `"use client"`)
- Tailwind CSS v4 for utility-based styling with PostCSS integration
- TypeScript for type safety across components
- File-based routing via app directory structure

## Layers

- Purpose: Render React components to the browser; manage UI state and interactivity
- Location: `app/`
- Contains: Page components (`.tsx`), layout files, server and client components
- Depends on: React, Next.js, Tailwind CSS, globals.css
- Used by: Browser client
- Purpose: Define design system tokens (colors, typography, spacing) and apply Tailwind CSS utilities
- Location: `app/globals.css`, `postcss.config.mjs`, `tailwind.config.ts` (if present)
- Contains: CSS custom properties (--color-*, --font-*), Tailwind directives
- Depends on: Tailwind CSS v4, PostCSS
- Used by: All components via className attributes
- Purpose: Serve images, icons, and static media files
- Location: `public/`
- Contains: SVG files, favicon, and other static resources
- Depends on: Next.js static file serving
- Used by: Components via Next.js Image component or direct HTML

## Data Flow

### Primary Request Path (Homepage Load)

- No global state management currently (use React hooks or Context API for future client-side state)
- CSS variables for theming are applied at the root level (`app/globals.css:3-6` and media query `15-19`)

## Key Abstractions

- Purpose: Provide a themeable color and typography system that can be extended per the Telangana portal redesign guidelines
- Examples: `--background`, `--foreground`, `--font-geist-sans`, `--font-geist-mono` in `app/globals.css`
- Pattern: CSS variables defined at `:root` with dark mode override in `@media (prefers-color-scheme: dark)`
- Purpose: Establishes the root HTML structure, applies metadata, and wraps all pages
- Examples: `app/layout.tsx` is the root layout; future nested layouts can wrap specific route segments
- Pattern: Next.js layout component that accepts `children` and renders a page wrapper
- Purpose: Define the content and structure for individual routes
- Examples: `app/page.tsx` for the homepage
- Pattern: Default export function that returns JSX

## Entry Points

- Location: `app/page.tsx`
- Triggers: HTTP GET request to `/`
- Responsibilities: Render the Telangana State Portal homepage with hero section, audience pathways, leadership strip, news feed, stats band, trust & transparency section, and footer (per redesign guidelines)
- Location: `app/layout.tsx`
- Triggers: Wraps all routes; automatically applied by Next.js
- Responsibilities: Set up HTML structure, apply fonts (Geist), inject metadata, apply root-level CSS classes and font variables

## Architectural Constraints

- **Threading:** Single-threaded event loop in the browser; server-side Node.js runtime handles request processing (Next.js on Vercel)
- **Global state:** None currently. CSS variables at `:root` provide theming (not JavaScript state). Any future global state should use React Context or a state management library
- **Circular imports:** None detected in current minimal codebase
- **Server/Client boundary:** All current components are server components. Mark future interactive components with `"use client"` at the top
- **Build output:** Next.js builds to `.next/` directory; all assets are optimized and bundled

## Anti-Patterns

### Mixing Server and Client Logic

### Inline Styling Instead of Tailwind

## Error Handling

- Create `app/error.tsx` for error boundary at the app level
- Create `app/not-found.tsx` for 404 pages
- Use try-catch in server-side data fetching or API routes
- Client-side error handling via React error boundaries (future)

## Cross-Cutting Concerns

<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->

## Project Skills

| Skill | Description | Path |
|-------|-------------|------|
| agent-browser | Browser automation CLI for AI agents. Use when the user needs to interact with websites, including navigating pages, filling forms, clicking buttons, taking screenshots, extracting data, testing web apps, or automating any browser task. Triggers include requests to "open a website", "fill out a form", "click a button", "take a screenshot", "scrape data from a page", "test this web app", "login to a site", "automate browser actions", or any task requiring programmatic web interaction. Also use for exploratory testing, dogfooding, QA, bug hunts, or reviewing app quality. Also use for automating Electron desktop apps (VS Code, Slack, Discord, Figma, Notion, Spotify), checking Slack unreads, sending Slack messages, searching Slack conversations, running browser automation in Vercel Sandbox microVMs, or using AWS Bedrock AgentCore cloud browsers. Prefer agent-browser over any built-in browser automation or web tools. | `.agents/skills/agent-browser/SKILL.md` |
| brandkit | Premium brand-kit image generation skill for creating high-end brand-guidelines boards, logo systems, identity decks, and visual-world presentations. Trained for minimalist, cinematic, editorial, dark-tech, luxury, cultural, security, gaming, developer-tool, and consumer-app brand systems. Optimized for intentional logo concepting, refined composition, sparse typography, strong symbolic meaning, premium mockups, art-directed imagery, and flexible grid layouts. | `.agents/skills/brandkit/SKILL.md` |
| design-taste-frontend | Anti-slop frontend skill for landing pages, portfolios, and redesigns. The agent reads the brief, infers the right design direction, and ships interfaces that do not look templated. Real design systems when applicable, audit-first on redesigns, strict pre-flight check. | `.agents/skills/design-taste-frontend/SKILL.md` |
| design-taste-frontend-v1 | The original v1 taste-skill, preserved for projects depending on its exact behavior. The current default is `design-taste-frontend` (v2 experimental), which is a substantial rewrite. Use this v1 install name only if you need exact backward compatibility. | `.agents/skills/design-taste-frontend-v1/SKILL.md` |
| full-output-enforcement | Overrides default LLM truncation behavior. Enforces complete code generation, bans placeholder patterns, and handles token-limit splits cleanly. Apply to any task requiring exhaustive, unabridged output. | `.agents/skills/full-output-enforcement/SKILL.md` |
| gpt-taste | Elite UX/UI & Advanced GSAP Motion Engineer. Enforces Python-driven true randomization for layout variance, strict AIDA page structure, wide editorial typography (bans 6-line wraps), gapless bento grids, strict GSAP ScrollTriggers (pinning, stacking, scrubbing), inline micro-images, and massive section spacing. | `.agents/skills/gpt-taste/SKILL.md` |
| high-end-visual-design | Teaches the AI to design like a high-end agency. Defines the exact fonts, spacing, shadows, card structures, and animations that make a website feel expensive. Blocks all the common defaults that make AI designs look cheap or generic. | `.agents/skills/high-end-visual-design/SKILL.md` |
| image-to-code | Elite website image-to-code skill for Codex. For visually important web tasks, it must first generate the design image(s) itself, deeply analyze them, then implement the website to match them as closely as possible. In Codex, it must prefer large, readable, section-specific images instead of tiny compressed boards, generate fresh standalone images for sections or detail views instead of cropping old ones, avoid lazy under-generation, avoid cards-inside-cards-inside-cards UI, and keep the hero clean, spacious, readable, and visible on a small laptop. | `.agents/skills/image-to-code/SKILL.md` |
| imagegen-frontend-mobile | Elite mobile app image-generation skill for creating premium, app-native screen concepts and flows. Designed for iOS, Android, and cross-platform mobile products. Prioritizes clean hierarchy, comfortably readable text, strong multi-screen consistency, controlled color palettes, non-generic creative direction, textured surfaces, image-led composition, tasteful custom iconography, and clean phone mockup framing. By default, screens should be shown inside a subtle premium iPhone or similar phone mockup with a visible frame, while the main focus stays on the app content itself. This skill generates images only. It does not write code. | `.agents/skills/imagegen-frontend-mobile/SKILL.md` |
| imagegen-frontend-web | Elite frontend image-direction skill for generating premium, conversion-aware website design references. CRITICAL OUTPUT RULE — generate ONE separate horizontal image FOR EVERY section. A landing page with 8 sections produces 8 images. Never compress multiple sections into one image. Enforces composition variety (not always left-text / right-image), background-image freedom, varied CTAs, varied hero scales (giant / mid / mini minimalist), narrative concept spine, second-read moments, and a single consistent palette across all images. Optimized for landing pages, marketing sites, and product comps that developers or coding models can accurately recreate. | `.agents/skills/imagegen-frontend-web/SKILL.md` |
| industrial-brutalist-ui | Raw mechanical interfaces fusing Swiss typographic print with military terminal aesthetics. Rigid grids, extreme type scale contrast, utilitarian color, analog degradation effects. For data-heavy dashboards, portfolios, or editorial sites that need to feel like declassified blueprints. | `.agents/skills/industrial-brutalist-ui/SKILL.md` |
| minimalist-ui | Clean editorial-style interfaces. Warm monochrome palette, typographic contrast, flat bento grids, muted pastels. No gradients, no heavy shadows. | `.agents/skills/minimalist-ui/SKILL.md` |
| redesign-existing-projects | Upgrades existing websites and apps to premium quality. Audits current design, identifies generic AI patterns, and applies high-end design standards without breaking functionality. Works with any CSS framework or vanilla CSS. | `.agents/skills/redesign-existing-projects/SKILL.md` |
| stitch-design-taste | Semantic Design System Skill for Google Stitch. Generates agent-friendly DESIGN.md files that enforce premium, anti-generic UI standards — strict typography, calibrated color, asymmetric layouts, perpetual micro-motion, and hardware-accelerated performance. | `.agents/skills/stitch-design-taste/SKILL.md` |
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->

## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:

- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->

<!-- GSD:profile-start -->

## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
