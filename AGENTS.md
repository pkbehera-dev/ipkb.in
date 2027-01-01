# AGENTS.md — IPKB.in

Quick guide for developers and AI agents working in this repository.

## Overview
- **Site:** **IPKB.in** — *"It’s Pure Kit, Built Together"* (`https://ipkb.in`)
- **Stack:** Static **Astro (`output: 'static'`) + Starlight** with selective React islands (`@astrojs/react`), **Pagefind** static search, and **Cloudflare Pages** hosting.
- **Content root:** `docs/` (loaded via `glob({ base: './docs', pattern: ['**/*.{md,mdx}', '!**/_*'] })` in `src/content.config.ts`).
- **Maintainer:** Pradyumna Behera (`https://pkbehera.in`) · Repo: `https://github.com/pkbehera-dev/ipkb.in`
- **Licenses:** **MIT** for code (`LICENSE`) · **CC BY-SA 4.0** for content/guides (`LICENSE-CONTENT.md`).

## Commands
```powershell
npm run dev       # Local dev server
$env:ASTRO_TELEMETRY_DISABLED = '1'; npm run build   # Static build + Zod + Pagefind -> dist/
npm run preview -- --host   # Preview production dist/ build
```
*(In restricted sandboxes on Windows, always set `ASTRO_TELEMETRY_DISABLED=1` to avoid Astro config mkdir `EPERM` errors.)*

## Directory Map
- `astro.config.mjs` — Starlight config, JSON-LD, pre-paint theme script, integrations.
- `src/content.config.ts` — Zod schemas for `docs` and `directoryData`.
- `src/routeData.ts` — Controls left sidebar visibility, `"Edit page"` URLs, dynamic YAML TOC on `/directory/*`, and `/changelog/` TOC cap.
- `src/plugins/limit-changelog.mjs` — Build-time Astro integration (`astro:build:done`) capping `/changelog/` HTML to the latest `30` `##` entries.
- `src/components/` — Custom Starlight overrides (`Header.astro`, `Footer.astro`, `Sidebar.astro`, `Hero.astro`, `SiteTitle.astro`, `PageTitle.astro`), dynamic card/list components, and React islands (`AppearanceToggle.tsx`, `MobileNav.tsx`).
- `src/styles/custom.css` — Theme tokens (Light / Dark / AMOLED + 5 accents) and responsive rules.
- `docs/directory/data/*.yaml` — Source of truth for Directory tool listings and Alternatives.
- `docs/guides/<format>/*.md` — Individual guides across 4 formats (`playbooks`, `tutorials`, `checklists`, `reference`).
- `docs/apps/` — App listings (e.g. `money-manager.md`).
- `docs/changelog.md` — Site feature/design/schema/infrastructure changelog only.
- `public/images/guides/` — Guide images (keep `<= 300 KB`, WebP preferred).

## Key Rules & Gotchas
1. **Astro 7 uses Sätteri, not `@astrojs/markdown-remark`.**
   - Do **not** add `markdown.remarkPlugins` / `rehypePlugins` unless `@astrojs/markdown-remark` is explicitly installed. Use an `astro:build:done` integration (like `src/plugins/limit-changelog.mjs`) for lightweight HTML post-processing.
2. **Locked Zod schema is for Directory YAML ONLY.**
   - `directoryData` (`docs/directory/data/*.yaml`) enforces 7 locked fields: `platforms`, `license`, `ads`, `account`, `offline`, `cost`, `verified`.
   - `guides` and `apps` keep free-form lowercase `tags` (max `4`). Every individual guide **must** include `author` and `updated`.
3. **Strict external PR scope.**
   - External contributor PRs may only modify:
     - `docs/directory/data/*.yaml`
     - `docs/guides/*/*.md`
     - `public/images/guides/*`
   - CI checks in `.github/workflows/ci.yml` must keep exact job names: **`build`** and **`pr-scope`** (required by `main` branch protection).
4. **Sidebar & Edit Link rules (`src/routeData.ts`).**
   - Left sidebar is shown **only** on deep `/directory/*` and `/guides/*` pages.
   - `"Edit page"` is shown **only** on `/directory/<slug>/` (links directly to `docs/directory/data/<slug>.yaml`) and individual guides (`docs/guides/<format>/<slug>.md`).
   - Do **not** add trailing `docs/` to `editLink.baseUrl` in `astro.config.mjs` (causes double `docs/docs/`).
5. **Splash pages already render `<h1>`.**
   - When frontmatter uses `template: splash` without a `hero` block, Starlight already renders `title` as `<h1 id="_top">`. Never add a duplicate `# Title` / `<h1>`.
6. **Responsive header & theme controls.**
   - **Desktop (`>= 64rem`):** Logo · Nav · Search · GitHub · `AppearanceToggle.tsx`.
   - **Mobile & tablet (`< 64rem`):** Logo left · Search + Hamburger right (`MobileNav.tsx` holds nav links, **Theme** `Light | Dark | AMOLED`, and **5 Accent Colors**).
   - Keep `padding-inline-end: 3.1rem` on `:root[data-has-sidebar] .header` below `64rem` so Starlight's floating sidebar button never overlaps header controls.
7. **Changelog policy.**
   - `docs/changelog.md` tracks **site features, design, schema, and infrastructure only** (never individual tool/guide content edits).
   - Do **not** manually delete old entries during builds — `limitChangelogIntegration(30)` and `src/routeData.ts` automatically cap rendered HTML and TOC to the latest `30` `##` entries.
8. **Role-based email mapping.**
   - `hello@ipkb.in` — General inquiries (footer, About, Start).
   - `contribute@ipkb.in` — Submissions (Contribute, Directory, Guides).
   - `legal@ipkb.in` — Legal, takedowns, privacy, security.
9. **Branch protection.**
   - Never force-push or push directly to `main`. Submit changes via a PR branch.
