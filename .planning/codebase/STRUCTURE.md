# Codebase Structure

**Analysis Date:** 2026-08-02

## Directory Layout

```
telangana-cmo-website/
├── app/                        # Next.js App Router directory
│   ├── layout.tsx             # Root layout (HTML structure, metadata, fonts)
│   ├── page.tsx               # Homepage component
│   ├── globals.css            # Global styles, CSS variables, Tailwind imports
│   └── favicon.ico            # Favicon
├── public/                     # Static assets
│   ├── next.svg               # Next.js logo (template default)
│   ├── vercel.svg             # Vercel logo (template default)
│   ├── file.svg               # SVG asset
│   ├── globe.svg              # SVG asset
│   └── window.svg             # SVG asset
├── .planning/                  # Planning and analysis documents
│   └── codebase/              # Codebase analysis docs
│       ├── ARCHITECTURE.md    # System design and layers
│       └── STRUCTURE.md       # Directory layout and file organization (this file)
├── .claude/                    # Claude Code configuration
│   └── skills/                # Claude Code project-specific skills
├── .agents/                    # Agent-specific configurations
│   └── skills/                # Agent skill definitions
├── node_modules/              # Dependencies (npm install output)
├── .next/                      # Next.js build output (generated, not committed)
├── .git/                       # Git repository metadata
├── package.json               # Project metadata and dependencies
├── package-lock.json          # Dependency lock file
├── tsconfig.json              # TypeScript compiler configuration
├── next.config.ts             # Next.js build and runtime configuration
├── postcss.config.mjs          # PostCSS configuration (Tailwind integration)
├── eslint.config.mjs           # ESLint linting rules
├── next-env.d.ts              # Auto-generated TypeScript declarations for Next.js
├── .gitignore                  # Git ignore rules
├── README.md                   # Standard Next.js README
├── telangana-portal-redesign-guideline.md  # Design and IA guidelines
└── skills-lock.json           # Skills dependency lock file
```

## Directory Purposes

**`app/`:**
- Purpose: Next.js App Router directory containing all pages, layouts, and components
- Contains: React components, page definitions, layout files, and styles
- Key files: `layout.tsx` (root structure), `page.tsx` (homepage)

**`public/`:**
- Purpose: Static assets served directly by the web server
- Contains: Images, SVGs, icons, and other static files
- Key files: `favicon.ico`, SVG assets for the homepage

**`.planning/codebase/`:**
- Purpose: Generated analysis and planning documents for the codebase
- Contains: ARCHITECTURE.md, STRUCTURE.md, CONVENTIONS.md (future), TESTING.md (future)
- Key files: Architecture and structure reference documents

**`.claude/` and `.agents/`:**
- Purpose: Claude Code and agent-specific configuration and skill definitions
- Contains: Project skills, agent workflows, and custom commands
- Key files: Skill YAML/MD files defining project-specific tasks

**`.next/`:**
- Purpose: Next.js build output and cache
- Generated: Yes (created during `npm run build`)
- Committed: No (in .gitignore)

## Key File Locations

**Entry Points:**
- `app/layout.tsx`: Root layout that wraps all pages; sets up HTML structure, metadata, and fonts
- `app/page.tsx`: Homepage component; currently displays default create-next-app template

**Configuration:**
- `package.json`: Project metadata, scripts (dev, build, start, lint), and dependencies
- `tsconfig.json`: TypeScript compiler options and path aliases (@/* → root directory)
- `next.config.ts`: Next.js build configuration and runtime options
- `postcss.config.mjs`: PostCSS configuration for Tailwind CSS v4 integration
- `eslint.config.mjs`: ESLint configuration with Next.js and TypeScript support

**Core Logic:**
- `app/page.tsx`: Homepage logic (currently minimal default template)
- `app/layout.tsx`: Root layout logic and metadata setup

**Styling:**
- `app/globals.css`: Tailwind imports, CSS custom properties for theming, and dark mode overrides

**Documentation:**
- `telangana-portal-redesign-guideline.md`: Design system, IA, component specs, and brand guidelines for the portal redesign

## Naming Conventions

**Files:**
- `layout.tsx`: Root and nested layouts (Next.js convention)
- `page.tsx`: Route components (Next.js convention)
- `*.tsx`: React components with TypeScript
- `*.ts`: TypeScript utilities and non-component files
- `*.css`: Stylesheet files (globals.css for global styles)

**Directories:**
- Lowercase, kebab-case: `public/`, `.planning/`, `.claude/`
- `app/[route]`: Dynamic route segments (brackets indicate dynamic segments in Next.js)
- Nested routes follow file-system routing (e.g., `app/services/page.tsx` → `/services`)

## Where to Add New Code

**New Feature / Page:**
- Primary code: Create a new directory under `app/` with a `page.tsx` file
  - Example: `app/services/page.tsx` for a Services page
  - Nested route example: `app/citizens/services/page.tsx` → `/citizens/services`
- Tests: Create a `.test.tsx` or `.spec.tsx` file in the same directory (when testing is configured)

**New Component/Module:**
- Implementation: Create a `components/` directory under `app/` or at the root
  - Example: `app/components/HeroSection.tsx` for a reusable component
  - Or: `components/HeroSection.tsx` for shared components used across routes
- Import: Use the path alias `@/components/HeroSection` based on tsconfig.json alias `"@/*": ["./*"]`

**Utilities / Helpers:**
- Shared helpers: Create a `lib/` directory at the root
  - Example: `lib/utils.ts` for utility functions, `lib/api.ts` for API helpers
- Import: Use `@/lib/utils` with the path alias

**Layout for Grouped Routes:**
- Use nested layouts by creating `layout.tsx` files in subdirectories
  - Example: `app/citizens/layout.tsx` can wrap all routes under `/citizens/*`

## Special Directories

**`.next/`:**
- Purpose: Next.js build artifacts and cache
- Generated: Yes (automatically created during `npm run build` and dev server)
- Committed: No (in .gitignore)

**`node_modules/`:**
- Purpose: Installed npm dependencies
- Generated: Yes (created by `npm install`)
- Committed: No (in .gitignore)

**`.git/`:**
- Purpose: Git version control metadata
- Generated: Yes (created by `git init`)
- Committed: N/A (system directory)

**`.planning/`:**
- Purpose: Project planning and analysis documents
- Generated: No (created manually or by analysis tools)
- Committed: Yes (check in for team reference)

---

## File Organization Summary for Future Development

Based on the Telangana portal redesign guidelines, the following structure is recommended as the portal expands:

```
app/
├── layout.tsx                    # Root layout
├── page.tsx                      # Homepage with hero, sections, footer
├── globals.css                   # Global styles and design tokens
├── components/
│   ├── HeroSection.tsx           # Hero section with search + outcome tiles
│   ├── AudiencePathways.tsx      # Citizens / Business / Visiting / Government cards
│   ├── LeadershipStrip.tsx       # Governor + CM section
│   ├── WhatsHappeningNow.tsx     # News/press feed with unified card format
│   ├── NumbersBand.tsx           # Statistics section
│   ├── TrustTransparency.tsx     # RTI, Open Data, Grievance links
│   ├── Footer.tsx                # Footer with directory, social, compliance
│   ├── UtilityBar.tsx            # Search, language switcher, accessibility, emergency
│   └── Header.tsx                # State emblem, Telangana Rising logo, wordmark
├── citizens/
│   ├── layout.tsx                # Layout for citizens section
│   ├── page.tsx                  # Citizens landing page
│   └── services/
│       └── page.tsx              # Services directory
├── business/
│   ├── layout.tsx
│   └── page.tsx
├── visiting/
│   ├── layout.tsx
│   └── page.tsx
├── government/
│   ├── layout.tsx
│   ├── page.tsx                  # Government landing with mega-menu content
│   ├── legislature/
│   │   └── page.tsx
│   ├── judiciary/
│   │   └── page.tsx
│   └── departments/
│       └── page.tsx
├── api/                          # (Future) API routes for search, language switching
│   └── search/
│       └── route.ts
└── lib/
    ├── utils.ts                  # Shared utility functions
    ├── data.ts                   # Static data (service listings, statistics)
    └── types.ts                  # TypeScript interfaces and types
```

*Structure analysis: 2026-08-02*
