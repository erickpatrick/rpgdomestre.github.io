# AGENTS.md

Portuguese-language site for "RPG do Mestre", built with Next.js 16 (App Router, Turbopack), React 19, TypeScript, and Tailwind CSS v4.

## Commands

- `npm run dev` — dev server (Turbopack)
- `npm run build` — production build (currently succeeds with only the `/` route)
- `npm run lint` — ESLint 9 (`eslint .`); clean up warnings if you touch them
- No test suite, no `typecheck` script (use `npm run build` for TS checks). `tsconfig.json` has `strict: false`.

## Active code vs. legacy (read this first)

This repo is mid-migration, and most files are **not wired into the build**:

- **Active app:** `src/app/` only (`layout.tsx`, `page.tsx`, header/footer/navigation). Tailwind is imported in `src/app/global.css` via `@import "tailwindcss"` (Tailwind v4 CSS-first; `tailwind.config.js` is legacy and only read by the old setup).
- **Unrouted legacy pages:** `_pages/` (leading underscore means Next never routes it; Next only reads `pages/`). MDX articles/weeklies and legacy API routes live here. Do not add routes here.
- **Legacy components/libs:** `components/` and `lib/` are only referenced by `_pages/`. They depend on packages not in `package.json` (`@mdx-js/*`, `react-hook-form`, `graphql-request`, `lru-cache`) and `next/legacy/image`, which was removed in Next 16. Importing them into `src/app/` will break the build.
- **Broken scripts:** `scripts/generate-listing.mjs` and `scripts/fauna-test.mjs` reference the old `pages/` path and undeclared deps. The `npm run articles` script points to `scripts/generate-articles.mjs`, which does not exist. Don't rely on them.

## Conventions and gotchas

- Path aliases: `@/*` → `./src/*`; `@/app-locale/*` → `./src/app/[locale]/*` (despite the alias, there is no `[locale]` directory/routing currently).
- Site copy and article content are Brazilian Portuguese.
- `next.config.js` has a permanent redirect from `/weekly/:yearweek/:edition` to `/weekly/:edition`.
- Metadata in `src/app/layout.tsx` uses `NEXT_PUBLIC_VERCEL_ENV` / `NEXT_PUBLIC_VERCEL_URL` (production origin `https://www.erickpatrick.net`, fallback `http://localhost:3000`).
- ESLint config is `eslint.config.mjs`; `.eslintrc.json` is a stale leftover. Prettier config is `prettier.config.ts` (uses `prettier-plugin-tailwindcss`).
- `schema.gql` documents the legacy Fauna GraphQL contact form (`FAUNA_ADMIN_KEY` / `FAUNA_CLIENT_SECRET`); it is not used by the active app.
