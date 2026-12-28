# AGENTS.md

Portuguese-language site for "RPG do Mestre", built with Next.js 16 (App Router, Turbopack), React 19, TypeScript, and Tailwind CSS v4.

## Commands

- `npm run dev` — dev server (Turbopack)
- `npm run build` — production build
- `npm run lint` — ESLint 9 (`eslint .`); clean up warnings if you touch them
- No test suite, no `typecheck` script (use `npm run build` for TS checks). `tsconfig.json` has `strict: false`.

## Active code vs. legacy (read this first)

This repo is mid-migration, and most files are **not wired into the build**:

- **Active app:** `src/app/` only. Tailwind is configured CSS-first in `src/app/global.css` (`@import "tailwindcss"` plus `@plugin "@tailwindcss/typography"` / `"@tailwindcss/forms"`).
- **Standalone pages:** `src/app/contato.md` and `src/app/sobre.mdx` are loaded by `src/app/contato/page.tsx` and `src/app/sobre/page.tsx`.
- **Content:** MDX articles and weeklies live in `src/app/artigos` and `src/app/weekly`. Listing routes (`page.tsx`) read `.mdx` metadata via `src/lib/content.ts` (date-sorted, 10 per page); catch-all routes render individual files by pathname with `@mdx-js/mdx` after stripping the legacy wrapper. `src/app/alter-ego/[[...slug]]/page.tsx` serves its `index.mdx` pages.
- **Components:** Active shared components live in `src/components/` (`internal-layout.tsx`, `mdx-content.tsx`, `pagination.tsx`, `content-reference.tsx`, `alter-ego-section.tsx`, `alert.tsx`). MDX body components (`Alert`, `AlterEgoSection`, `ContentReference`, `Link`) are provided by `MdxContent`.

## Conventions and gotchas

- Path aliases: `@/*` → `./src/*`; `@/app-locale/*` → `./src/app/[locale]/*` (despite the alias, there is no `[locale]` directory/routing currently).
- Site copy and article content are Brazilian Portuguese.
- `next.config.js` has a permanent redirect from `/weekly/:yearweek/:edition` to `/weekly/:edition`.
- Metadata in `src/app/layout.tsx` uses `NEXT_PUBLIC_VERCEL_ENV` / `NEXT_PUBLIC_VERCEL_URL` (production origin `https://www.erickpatrick.net`, fallback `http://localhost:3000`).
- ESLint config is `eslint.config.mjs` (Next plugin + react-hooks with `@babel/eslint-parser`; `eslint-config-next`/typescript-eslint currently reject TypeScript 7). Prettier config is `prettier.config.ts` (uses `prettier-plugin-tailwindcss`).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
