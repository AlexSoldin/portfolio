# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development
pnpm dev              # Start Astro dev server
pnpm build            # Build for production
pnpm preview          # Preview production build locally

# Code quality
pnpm lint             # Check ESLint errors (max-warnings: 0)
pnpm lint:fix         # Auto-fix ESLint errors
pnpm format           # Format with Prettier
pnpm type-check       # TypeScript validation (astro check + tsc)
pnpm validate         # Run all checks (lint + type-check + format:check)

# Cloudflare deployment
pnpm cf:deploy        # Build and deploy via Wrangler CLI
pnpm cf:preview       # Build and preview with Wrangler
```

## Architecture

This is an Astro 6 portfolio site deployed to Cloudflare Workers. It ships no client framework: every component is `.astro`, and the only client JS is three small scripts: the theme toggle in `Header.astro`, the copy button in `CopyButton.astro` and the tap-to-fill caterpillar in `Caterpillar.astro`.

**Tech stack:** Astro 6, TypeScript (strict), Tailwind CSS 4, plain CSS for motion.

### Source Structure

```
src/
├── pages/         # Astro pages (index, about, contact, projects/<slug>)
├── layouts/       # BaseLayout.astro
├── components/
│   ├── ui/        # Shared Astro components (Icon, PageHero, TabLabel, ...)
│   ├── layout/    # Header.astro, Footer.astro
│   └── features/  # Feature-specific components (home/, about/, projects/)
├── styles/        # globals.css, typography.css, features/*.css
└── data/          # Static content (about, socials, projects)
```

### Key Patterns

- **Astro only** - no React/UI framework. Reach for an island only if a feature genuinely needs client state, and add the integration back deliberately.
- **Fonts** - self-hosted via Astro's `fonts` config in `astro.config.mjs`, loaded with `<Font />` in `BaseLayout.astro`. Load only the weights actually used.
- **Icons** - inline SVG through `components/ui/Icon.astro`; add new paths to its `paths` map. No icon fonts.
- **Tabs** - the About page tabs are CSS-only (visually hidden radios + `:checked` sibling selectors in `styles/features/about.css`). All panels of a set share one grid cell (`.tab-panels`), so switching never moves the page; the inactive ones are hidden with `visibility` and crossfade. The underline slides with CSS anchor positioning where supported.
- **Page transitions** - native cross-document view transitions (`@view-transition` in `globals.css`); the theme switch uses `document.startViewTransition`, with the new theme growing out of the toggle as a circle. Choosing the system's own theme clears the stored choice, so the site follows the system again.
- **Home tiles** - the home page is a grid of four `Tile`s (hero line, Sleeps, now, contact) styled in `styles/features/home.css`. Tile fills are translucent so the paper grain shows through.
- **Home intro** - the tile entrance plays once per visit (`sessionStorage`), not on every return to home.
- **Projects** - side projects live in `src/data/projects.ts` and each gets a page at `/projects/<slug>`. There is no `/projects` index yet; its design is kept in `docs/design/`. The app icon shares a `view-transition-name` with its home tile so it morphs between pages.
- **Caterpillar** - the Sleeps motif, drawn with roughjs the way the Sleeps app draws it (`drawCaterpillar.ts`, ported from the Sleeps repo's `domain/caterpillar`). It runs at build time, so roughjs never reaches the browser. Its count is set in Patrick Hand, loaded only for this. Don't give SVG parts class names that are also Tailwind utilities (`outline`, `ring`, ...): they get styled.
- **Tap targets** - add `.tap-target` to small links and controls: it gives them an invisible hit area of at least 44×44px.
- **Link previews** - `public/og.png` (1200×630) is the picture every page shares; regenerate it if the hero line changes.

### Motion

- Use the tokens in `globals.css`: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` for enter/exit, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` for on-screen movement, plain `ease` for colour/hover.
- UI animations stay under 300ms; animate `transform`/`opacity` only; never `transition: all`.
- Gate custom-CSS hover effects with `@media (hover: hover) and (pointer: fine)` (Tailwind v4 `hover:` already does this).
- Every movement needs a `prefers-reduced-motion` fallback (fade instead of move, not nothing).

## Conventions

### Text Capitalization (Critical)

Use **sentence case** for all user-facing text:
- "Send a message", "About me", "More projects"
- Exceptions: "Alex Soldin" (always both caps), proper nouns (Django, React, TypeScript, API)

### Code Style

- Functional components with TypeScript interfaces for props
- No enums; use const objects or literal unions
- Descriptive variable names with auxiliary verbs (`isLoading`, `hasError`)
- Named exports (avoid default exports except for pages)
- Components ~100 lines max; prefer composition over configuration
- Path alias: `@/*` maps to `./src/*`

### Naming

- Directories: lowercase with dashes (`components/auth-wizard`)
- Component files: PascalCase for React (`AuthWizard.tsx`), PascalCase for Astro (`AuthWizard.astro`)
- Utility files: camelCase (`formatDate.ts`)

### Styling

- Tailwind CSS utility classes; CSS variables in `globals.css` for theming
- Mobile-first responsive design with Tailwind breakpoints

### Git

- Conventional commits required (feat, fix, docs, style, refactor, perf, test, build, ci, chore, revert)
- All lowercase subjects, max 100 characters
- Pre-commit hooks auto-run ESLint + Prettier on staged files
