---
title: Changelog
description: Site features, design updates, schema rules, and infrastructure changes on IPKB.in. Does not track individual tool or guide content edits.
category: meta
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 3
prev: false
next: false
---

Major **site features, design updates, schema rules, and infrastructure changes** for **IPKB.in**. Shows the **latest 30 entries** automatically at build time.

Individual tool listings and guide edits are intentionally **not** tracked here — each Directory entry shows its own `Updated: DD.MM.YYYY` date, each Guide shows its `updated` date, and full history lives on [GitHub commits](https://github.com/pkbehera-dev/ipkb.in/commits/main).

---

## 2027-01-01

### Added
- **Mobile & tablet navigation drawer** (`MobileNav.tsx`) with quick links to all sections and GitHub.
- **Theme & accent controls inside the hamburger menu** on screens below `64rem` (inspired by FMHY).

### Changed
- **Cleaner mobile & tablet header**: shows only **IPKB.in** on the left and **Search + Hamburger** on the right.
- **Responsive layout polish** across header clearance (on pages with sidebars), hero spacing, tables, code blocks, and footer columns.

---

## 2026-12-31

### Added
- **Governance & CI safeguards**: `.github/CODEOWNERS`, PR template, YAML issue forms, weekly link check workflow, and strict PR scope gate (`docs/directory/data/*.yaml`, `docs/guides/*/*.md`, `public/images/guides/*`).
- **Required GitHub status checks**: exact `build` (Zod + Astro) and `pr-scope` check names.
- **Cloudflare Pages production deployment** with HTTP → HTTPS and `www` → root redirects, plus `sitemap-index.xml` submitted to Google Search Console.

### Changed
- Updated repository URLs and edit links to `github.com/pkbehera-dev/ipkb.in`.

---

## 2026-12-30

### Added
- **Pure static Astro + Starlight site** (`output: "static"`) with selective React islands and Pagefind static search.
- **Appearance switcher**: Light, Dark, and AMOLED modes with 5 accent colors (`Blue`, `Emerald`, `Violet`, `Amber`, `Rose`) and live favicon sync.
- **Zod-validated Directory YAML schema**: 7 locked universal fields (`platforms`, `license`, `ads`, `account`, `offline`, `cost`, `verified`) rendered as a calm metadata line.
- **Auto-detected Guides hub** with 4 formats (`Playbooks`, `Tutorials`, `Checklists`, `Reference`), required `author` + `updated` metadata, and a 4-tag limit.
- **Dynamic Homepage, Directory, Guides, and Apps cards** driven directly from collections with zero hard-coded counts.
- **SEO & security baseline**: `WebSite` JSON-LD, OpenGraph banner (`1200×630`), `robots.txt`, `_headers`, and `/.well-known/security.txt`.
- **Documentation & legal pages**: Start Here, Contribute, About, Transparency & Hosting, Privacy Policy, `LICENSE` (MIT), `LICENSE-CONTENT.md` (CC BY-SA 4.0), `SECURITY.md`, and `CODE_OF_CONDUCT.md`.
