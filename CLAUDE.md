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

This is an Astro 6 portfolio site deployed to Cloudflare Workers. Every page is prerendered (static output; the Cloudflare adapter stays for any future `prerender = false` route), so pages and optimised images are served as static assets. Response headers live in `public/_headers`, not middleware. It ships no client framework: every component is `.astro`, and the only client JS is four small scripts: the theme toggle in `Header.astro`, the copyright year in `Footer.astro`, the copy button in `CopyButton.astro` and the tap-to-fill caterpillar in `Caterpillar.astro`.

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
- **About page** - the story, then a ledger (`AboutDetails.astro`, built from `LedgerSection` and `LedgerRow`) on the same 3/9 grid: where I've been, what I use and off the clock. Tools are grouped by where I use them (`tools` in `data/about.ts`), not by category; a row with a `project` links to it with its icon. There are no tabs: use them only for views of the same thing. The decision is in `docs/design/about-ledger.md`.
- **Page transitions** - native cross-document view transitions (`@view-transition` in `globals.css`), started instantly because speculation rules in `BaseLayout.astro` prerender the destination after a short hover (`eager`, so quick clicks on small links are covered too). Home is only prefetched, so its intro check isn't spent. The theme switch uses `document.startViewTransition`, with the new theme growing out of the toggle as a circle. Choosing the system's own theme clears the stored choice, so the site follows the system again.
- **Home tiles** - the home page is a grid of four `Tile`s (hero line, Sleeps, now, contact) styled in `styles/features/home.css`. Tile fills are translucent so the paper grain shows through.
- **Home intro** - the tile entrance plays once per visit (`sessionStorage`), and never when arriving from another page of the site (the page transition carries that arrival).
- **Projects** - side projects live in `src/data/projects.ts` and each gets a page at `/projects/<slug>`. There is no `/projects` index yet; its design is kept in `docs/design/`. The Sleeps tile links to its page with the same crossfade as every other page.
- **Caterpillar** - the Sleeps motif, drawn with roughjs the way the Sleeps app draws it (`drawCaterpillar.ts`, ported from the Sleeps repo's `domain/caterpillar`). It runs at build time, so roughjs never reaches the browser. Its count is set in Patrick Hand, loaded only for this. Don't give SVG parts class names that are also Tailwind utilities (`outline`, `ring`, ...): they get styled.
- **Internal links** - end every internal `href` in `/` (`/about/`, `/projects/sleeps/`), matching the built pages, canonical URLs and sitemap. Without it Cloudflare answers with a redirect, which delays every click and the prerender.
- **Tap targets** - add `.tap-target` to small links and controls: it gives them an invisible hit area of at least 44×44px.
- **Link previews** - `public/og.png` (1200×630) is the picture every page shares; regenerate it if the hero line changes.

### Motion

- Use the tokens in `globals.css`: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` for enter/exit, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` for on-screen movement, plain `ease` for colour/hover.
- UI animations stay under 300ms; animate `transform`/`opacity` only; never `transition: all`.
- Gate custom-CSS hover effects with `@media (hover: hover) and (pointer: fine)` (Tailwind v4 `hover:` already does this).
- Under `prefers-reduced-motion: reduce`, turn every animation off, fades and colour changes included (Emil's animations skill: "no exceptions"). Handle it per element with `animation: none` / `transition: none` (no `!important`), turn cross-document view transitions off with `@view-transition { navigation: none; }`, and skip JS-driven motion (e.g. the theme circle) entirely.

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
