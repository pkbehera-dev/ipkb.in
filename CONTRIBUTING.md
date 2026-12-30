# Contributing to IPKB.in

Thank you for helping keep **IPKB.in** useful, honest, SFW, and clean.

Full guide: **https://ipkb.in/contribute/**

## Strict PR Scope Policy

Pull requests are accepted **only** for:

1. `docs/directory/data/*.yaml` — Tool listings & FOSS alternatives (7-field Zod-validated schema)
2. `docs/guides/<format>/<slug>.md` — Playbooks, Tutorials, Checklists, and Reference guides
3. `public/images/guides/**` — Local `.webp`, `.png`, or `.svg` images (**≤ 300 KB**, descriptive alt text, no secrets)

PRs editing any other file (`src/`, `astro.config.mjs`, `package.json`, `docs/start/`, `docs/apps/`, `docs/about.md`, `docs/privacy.md`, `docs/transparency.md`, etc.) are automatically blocked by CI.

## Directory Entry Format (`docs/directory/data/*.yaml`)

```yaml
- name: Tool Name
  url: https://official-link.com
  description: One concise, neutral sentence explaining what it does.
  platforms: [Android, Windows]   # Android | Windows | Linux | macOS | Web | CLI / Termux
  license: Open Source            # Open Source | Source-Available | Freeware | Freemium
  ads: Ad-Free                    # Ad-Free | Has Ads
  account: No Account             # No Account | Optional | Required
  offline: Offline-First          # Offline-First | Partial | Online Only
  cost: Free (₹0)                 # Free (₹0) | Free Tier + Paid | One-Time
  verified: 2026-12-30            # YYYY-MM-DD
```

## Guide Rules (`docs/guides/<format>/<slug>.md`)

- Required frontmatter: `title`, `description`, `category: guide`, `author`, `updated` (`YYYY-MM-DD`), `prev: false`, `next: false`.
- **Max 4 tags** (guides & apps with more than 4 tags fail the build).
- Follow the image rules for your category (**Playbooks**: 1 top diagram; **Tutorials**: mid-page screenshots for tricky steps; **Checklists** & **Reference**: no images).

## Local Verification

```bash
npm ci
npm run build
```

## No GitHub Account?

Email **[contribute@ipkb.in](mailto:contribute@ipkb.in?subject=IPKB%20Submission)** with:
- Type (`New Tool` / `Broken Link` / `New Guide` / `Update`)
- Name & Official URL
- Category
- 1-line description or issue note

By contributing, you agree that code/scripts are licensed under **MIT** and written content under **CC BY-SA 4.0**.
