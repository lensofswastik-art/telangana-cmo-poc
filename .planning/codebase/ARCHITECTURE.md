<!-- refreshed: 2026-08-02 -->
# Architecture

**Analysis Date:** 2026-08-02

## System Overview

```text
┌─────────────────────────────────────────────────────────────┐
│                    Browser / Client                          │
│  (Next.js App Router - Server Components + Client Components)│
└────────────┬────────────────────────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────────────────────────┐
│              Presentation Layer (React Components)           │
│              `app/layout.tsx` (Root Layout)                  │
│              `app/page.tsx` (Homepage)                       │
│              [Future: app/[route]/* for subpages]            │
└────────────┬────────────────────────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────────────────────────┐
│              Styling Layer (Tailwind CSS v4)                 │
│              `app/globals.css` (CSS Variables + Tailwind)    │
│              PostCSS Configuration: `postcss.config.mjs`     │
└────────────┬────────────────────────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────────────────────────┐
│         Static Assets & Public Resources                     │
│         `public/` (images, icons, static files)              │
│         `app/favicon.ico`                                    │
└─────────────────────────────────────────────────────────────┘
```

## Component Responsibilities

| Component | Responsibility | File |
|-----------|----------------|------|
| Root Layout | Sets up HTML structure, fonts, metadata, and body styling | `app/layout.tsx` |
| Homepage | Renders the Telangana State Portal homepage with sections as per redesign guidelines | `app/page.tsx` |
| Global Styles | Tailwind CSS imports and CSS custom properties for theming (colors, fonts) | `app/globals.css` |
| Static Assets | SVG files, icons, and images used throughout the site | `public/` |

## Pattern Overview

**Overall:** Next.js App Router Pattern

**Key Characteristics:**
- Server-side rendering (SSR) by default for all routes
- React Server Components for data fetching and layout
- Client Components where interactivity is needed (marked with `"use client"`)
- Tailwind CSS v4 for utility-based styling with PostCSS integration
- TypeScript for type safety across components
- File-based routing via app directory structure

## Layers

**Presentation Layer:**
- Purpose: Render React components to the browser; manage UI state and interactivity
- Location: `app/`
- Contains: Page components (`.tsx`), layout files, server and client components
- Depends on: React, Next.js, Tailwind CSS, globals.css
- Used by: Browser client

**Styling Layer:**
- Purpose: Define design system tokens (colors, typography, spacing) and apply Tailwind CSS utilities
- Location: `app/globals.css`, `postcss.config.mjs`, `tailwind.config.ts` (if present)
- Contains: CSS custom properties (--color-*, --font-*), Tailwind directives
- Depends on: Tailwind CSS v4, PostCSS
- Used by: All components via className attributes

**Static Assets:**
- Purpose: Serve images, icons, and static media files
- Location: `public/`
- Contains: SVG files, favicon, and other static resources
- Depends on: Next.js static file serving
- Used by: Components via Next.js Image component or direct HTML

## Data Flow

### Primary Request Path (Homepage Load)

1. Browser requests `/` → Next.js App Router matches to `app/page.tsx` (`app/page.tsx:3`)
2. Root layout wraps page component, applies fonts and metadata (`app/layout.tsx:20-32`)
3. Globals CSS loads, Tailwind utilities and custom properties are available (`app/globals.css:1-26`)
4. React Server Component renders initial HTML on the server
5. Geist font families are injected into the HTML head (`app/layout.tsx:5-13`)
6. Page is streamed to browser and displayed
7. Browser applies Tailwind styles via loaded CSS

**State Management:**
- No global state management currently (use React hooks or Context API for future client-side state)
- CSS variables for theming are applied at the root level (`app/globals.css:3-6` and media query `15-19`)

## Key Abstractions

**CSS Custom Properties:**
- Purpose: Provide a themeable color and typography system that can be extended per the Telangana portal redesign guidelines
- Examples: `--background`, `--foreground`, `--font-geist-sans`, `--font-geist-mono` in `app/globals.css`
- Pattern: CSS variables defined at `:root` with dark mode override in `@media (prefers-color-scheme: dark)`

**Layout Component:**
- Purpose: Establishes the root HTML structure, applies metadata, and wraps all pages
- Examples: `app/layout.tsx` is the root layout; future nested layouts can wrap specific route segments
- Pattern: Next.js layout component that accepts `children` and renders a page wrapper

**Page Components:**
- Purpose: Define the content and structure for individual routes
- Examples: `app/page.tsx` for the homepage
- Pattern: Default export function that returns JSX

## Entry Points

**Homepage:**
- Location: `app/page.tsx`
- Triggers: HTTP GET request to `/`
- Responsibilities: Render the Telangana State Portal homepage with hero section, audience pathways, leadership strip, news feed, stats band, trust & transparency section, and footer (per redesign guidelines)

**Root Layout:**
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

**What happens:** Attempting to use browser-only APIs (e.g., `window`, `document`) in Server Components will cause errors
**Why it's wrong:** Server Components run only on the server and don't have access to the browser environment
**Do this instead:** Use `"use client"` directive at the top of files that need browser APIs. Example: for interactive components that need event listeners or local state, add `"use client"` before the import statements in `app/page.tsx` if interactivity is needed

### Inline Styling Instead of Tailwind

**What happens:** Using inline `style={{}}` attributes instead of Tailwind CSS classes
**Why it's wrong:** Defeats the purpose of a utility-first CSS framework; makes styles harder to maintain and theme
**Do this instead:** Use Tailwind utility classes in `className` attributes. Example: use `className="bg-zinc-50 dark:bg-black"` instead of `style={{ background: isDark ? 'black' : '#f4f4f4' }}`

## Error Handling

**Strategy:** Currently minimal. For future development, implement error boundaries and error pages via Next.js error handling.

**Patterns:**
- Create `app/error.tsx` for error boundary at the app level
- Create `app/not-found.tsx` for 404 pages
- Use try-catch in server-side data fetching or API routes
- Client-side error handling via React error boundaries (future)

## Cross-Cutting Concerns

**Logging:** No logging infrastructure present. For production, consider integrating Vercel Analytics or a logging service.

**Validation:** No input validation currently. Future forms or API routes should validate inputs using a library like Zod or Yup.

**Authentication:** No authentication present. If needed in future, use a Next.js Auth library (NextAuth.js or similar).

---

*Architecture analysis: 2026-08-02*
