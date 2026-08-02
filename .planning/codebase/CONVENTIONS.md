# Coding Conventions

**Analysis Date:** 2026-08-02

## Naming Patterns

**Files:**
- Page/layout files: PascalCase with descriptive names - `page.tsx`, `layout.tsx`
- Component files: PascalCase matching component name - `RootLayout` in `layout.tsx`
- CSS files: kebab-case - `globals.css`

**Functions:**
- Components: PascalCase starting with capital letter - `RootLayout()`, `Home()`
- Constants: camelCase - `geistSans`, `geistMono`
- Exported named constants: lowercase or camelCase - `metadata`

**Variables:**
- camelCase for variable declarations - `geistSans`, `geistMono`
- Constants and configuration objects: lowercase/camelCase - `metadata`, `eslintConfig`

**Types:**
- PascalCase for type definitions - `Metadata`, `NextConfig`
- Import type declarations: `import type { TypeName } from "source"`

## Code Style

**Formatting:**
- No Prettier configuration present - uses ESLint default formatting
- 2-space indentation (inferred from existing code)
- Semicolons required (ESLint default)
- Single/double quotes: Mixed (no enforced preference in current config)

**Linting:**
- ESLint v9 with `eslint-config-next` and `@eslint/config-next/typescript`
- Configuration file: `eslint.config.mjs` (flat config format)
- Run with: `npm run lint`
- ESLint config ignores: `.next/**`, `out/**`, `build/**`, `next-env.d.ts`

## Import Organization

**Order:**
1. Next.js built-in imports - `import type { Metadata } from "next"`
2. Next.js utilities - `import { Geist, Geist_Mono } from "next/font/google"`
3. Next.js components - `import Image from "next/image"`
4. Internal CSS/styles - `import "./globals.css"`

**Path Aliases:**
- `@/*` configured in `tsconfig.json` but not actively used in current minimal codebase
- When used, import from project root: `import Component from "@/components/Component"`

**Type Imports:**
- Use `import type` for TypeScript type imports: `import type { Metadata } from "next"`
- Keeps runtime bundle clean by excluding type-only imports

## Error Handling

**Patterns:**
- Current codebase has minimal error handling as it's a fresh scaffolded project
- No try-catch blocks, error boundaries, or error state management observed
- Error handling should be added as features are developed
- For API routes and server components: Use proper error responses
- For client components: Implement error boundaries for React components

## Logging

**Framework:** Not configured

**Patterns:**
- No logging setup currently in place
- When adding logging: Consider using `console` for development or integrate Winston/Pino for production
- Log level guidelines to follow when adding logging infrastructure:
  - ERROR: Application errors, exceptions
  - WARN: Warnings about deprecated usage or recoverable issues
  - INFO: Important application events
  - DEBUG: Detailed debugging information

## Comments

**When to Comment:**
- Minimal comments observed in this scaffold
- Add comments for:
  - Complex logic or non-obvious algorithms
  - Business logic reasoning
  - Workarounds for browser/library quirks
- Avoid comments that restate code intent

**JSDoc/TSDoc:**
- Not currently used in the project
- When adding: Document exported functions, components, and types with JSDoc for better IDE support
- Example pattern:
  ```typescript
  /**
   * Renders the main home page
   * @returns React component
   */
  export default function Home() { }
  ```

## Function Design

**Size:** 
- Keep functions focused and small (single responsibility)
- Current components are simple - as complexity grows, break into sub-components

**Parameters:**
- Use destructuring for component props - `({ children }: Readonly<{ children: React.ReactNode }>)`
- Provide types for all parameters in TypeScript

**Return Values:**
- Components return JSX.Element
- Ensure explicit return types for better type safety

## Module Design

**Exports:**
- Default export for page and layout components in Next.js app directory
- Named exports for utilities and types
- Pattern: `export default function ComponentName() { }`

**Barrel Files:**
- Not currently used in this minimal project
- When organizing features: Consider barrel exports from index.ts files for cleaner imports

## Spacing and Whitespace

**Conventions observed:**
- Single blank line between logical sections in components
- Consistent spacing around JSX attributes
- className attributes use template literals for conditional classes

## TypeScript Configuration

**Strict Mode:** Enabled - all TypeScript strictness options active in `tsconfig.json`
- `strict: true`
- `noEmit: true` - TypeScript is used for type checking only, not compilation
- `isolatedModules: true` - Each file can be transpiled independently

**Module Resolution:** `bundler` - optimized for bundlers like webpack, Turbopack

**JSX Handling:** `react-jsx` - uses React 19 JSX transform without importing React

---

*Convention analysis: 2026-08-02*
