# Technology Stack

**Analysis Date:** 2026-08-02

## Languages

**Primary:**
- TypeScript 5.x - All application code in `app/` directory

**Secondary:**
- JavaScript (ES2017+) - Configuration files (`.mjs` format for ESM compatibility)

## Runtime

**Environment:**
- Node.js (version not explicitly pinned)

**Package Manager:**
- npm - with lockfile present at `package-lock.json`

## Frameworks

**Core:**
- Next.js 16.2.12 - Full-stack React framework with built-in routing, server components, and image optimization
  - App Router (Next.js app directory pattern)
  - Location: `app/` directory

**Frontend:**
- React 19.2.4 - UI library
- Tailwind CSS 4 - Utility-first CSS framework for styling
- @tailwindcss/postcss 4.x - PostCSS plugin for Tailwind CSS v4

**Testing:**
- Not configured - No test framework or library present in dependencies

**Build/Dev:**
- PostCSS 4 - CSS processing pipeline via `postcss.config.mjs`
- Next.js Built-in Build System - Webpack-based bundler and development server
- TypeScript Compiler (tsc) - Handled by Next.js

## Key Dependencies

**Critical:**
- next 16.2.12 - React framework and build toolchain
  - Provides server-side rendering, static generation, API routes, and development server
- react 19.2.4 - UI rendering library
- react-dom 19.2.4 - React DOM bindings

**Styling:**
- tailwindcss 4.x - Utility-first CSS framework
- @tailwindcss/postcss 4.x - Tailwind CSS PostCSS integration
- postcss - CSS processing pipeline

**Development Tools:**
- @types/node 20.x - TypeScript type definitions for Node.js
- @types/react 19.x - TypeScript type definitions for React
- @types/react-dom 19.x - TypeScript type definitions for React DOM
- eslint 9.x - Linting and code quality
- eslint-config-next 16.2.12 - ESLint configuration for Next.js best practices
- typescript 5.x - TypeScript compiler and language support

## Configuration

**Environment:**
- Environment variables: Not explicitly configured (`.env*` files listed in `.gitignore`)
- No configuration management library in use

**Build:**
- `next.config.ts` - Next.js configuration file (currently minimal/empty)
- `tsconfig.json` - TypeScript compiler configuration
  - Target: ES2017
  - Module resolution: Bundler (Next.js)
  - Path aliases: `@/*` maps to project root
- `postcss.config.mjs` - PostCSS configuration for Tailwind CSS
- `eslint.config.mjs` - ESLint configuration using flat config format
- `.gitignore` - Standard Node.js and Next.js exclusions

## Platform Requirements

**Development:**
- Node.js with npm
- TypeScript knowledge recommended
- Modern browser with ES2017+ support

**Production:**
- Deployment target: Vercel (recommended per README)
- Alternatively: Any Node.js compatible hosting (Netlify, self-hosted, etc.)
- Build command: `npm run build`
- Start command: `npm run start`
- Development server: `npm run dev` (localhost:3000)

---

*Stack analysis: 2026-08-02*
