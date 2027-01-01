# IPKB.in — It’s Pure Kit, Built Together

A fast, static, ad-free, open-source hub for vetted free/FOSS tools, practical guides, and indie apps.

- **Live site:** https://ipkb.in
- **Changelog:** [docs/changelog.md](./docs/changelog.md) (live: https://ipkb.in/changelog/)
- **Maintainer:** [Pradyumna Behera](https://pkbehera.in)
- **Offline Markdown Mirror:** [Download `.zip`](https://github.com/pkbehera-dev/ipkb.in/archive/refs/heads/main.zip)

---

## Project Structure

All site content lives right at the top level in **`docs/`** so it is easy to browse and edit on GitHub:

```text
docs/
├── directory/
│   ├── data/          # Zod-validated YAML files for all tool listings & alternatives
│   └── *.mdx          # Category pages rendering <DirectoryList />
├── guides/            # Contributor PRs accepted (Markdown tutorials, playbooks, snippets, etc.)
├── apps/              # IPKB.in open-source software (e.g., Money Manager)
├── start/             # Onboarding, safety basics, SHA-256 verification
├── contribute/        # Directory rules, guide writing rules, PR workflow
├── about.md
├── changelog.md       # Site feature/design/schema changelog (auto-capped to latest 30)
├── privacy.md
├── transparency.md
└── index.mdx          # Homepage
src/
├── components/        # Custom Header, Hero, Footer, Sidebar, dynamic cards, React islands
├── plugins/           # Build-time Astro integration (limit-changelog.mjs)
├── styles/            # Light / Dark / AMOLED themes + 5 switchable accent colors
├── content.config.ts  # Zod-validated collection loader pointing to ./docs
└── routeData.ts       # Sidebar & "Edit page" visibility rules
public/                # favicon.svg, favicon.ico, apple-touch-icon.png, og-image.png, robots.txt, _headers
```

---

## Tech Stack

- **Framework:** [Astro](https://astro.build/) + [Starlight](https://starlight.astro.build/) (pure static HTML output in `dist/`)
- **Interactivity:** Minimal **React islands** (`@astrojs/react`) only where needed (`AppearanceToggle.tsx`, `MobileNav.tsx`)
- **Search:** Built-in **Pagefind** static search (client-side, zero backend)
- **Validation:** **Zod** frontmatter schemas in `src/content.config.ts`
- **Hosting:** **Cloudflare Pages** (build command: `npm run build`, output: `dist`)

---

## Local Development

```bash
# Install dependencies
npm install

# Start local dev server (http://localhost:4321)
npm run dev

# Build static production site into dist/
npm run build

# Preview built site locally
npm run preview
```

---

## Contributing

Contributor pull requests are accepted **only** inside:

- **`docs/directory/`** — Curated, SFW, legal free & FOSS resources (YAML data, no images)
- **`docs/guides/`** — Tutorials, playbooks, snippets, checklists, cheat sheets, and templates (plain `.md` inside format subfolders)
- **`public/images/guides/`** — Optional local `.webp`/`.png` images for guides (`≤ 300 KB`, descriptive alt text, no external links)

PRs modifying core site layout, styles, config, `src/`, or other pages will be closed/rejected.

See **[docs/contribute/index.md](./docs/contribute/index.md)** (or https://ipkb.in/contribute/) for the exact entry format, 3-level category rules, and guide writing rules.

---

## Contact

- **General inquiries:** [hello@ipkb.in](mailto:hello@ipkb.in?subject=IPKB%20Inquiry)
- **Submissions & broken links:** [contribute@ipkb.in](mailto:contribute@ipkb.in?subject=IPKB%20Submission)
- **Privacy, licensing & takedowns:** [legal@ipkb.in](mailto:legal@ipkb.in?subject=IPKB%20Legal%20%2F%20Takedown)

---

## Governance, Security & Legal

- **Contributing guide:** [CONTRIBUTING.md](./CONTRIBUTING.md)
- **Developer & AI agent guide:** [AGENTS.md](./AGENTS.md)
- **Code of Conduct:** [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)
- **Security Policy:** [SECURITY.md](./SECURITY.md) & [`/.well-known/security.txt`](./public/.well-known/security.txt)
- **Automated CI:** `.github/workflows/ci.yml` (Zod + Astro build + PR scope gate + `≤ 300 KB` image check) & `.github/workflows/link-check.yml` (weekly Lychee check)

## License

- **Code & scripts:** [MIT License](./LICENSE)
- **Guides & written content:** [CC BY-SA 4.0](./LICENSE-CONTENT.md)
