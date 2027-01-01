---
title: Contribute
description: Directory rules, 3-level category hierarchy, exact Markdown entry format, guide template, and step-by-step GitHub PR workflow for IPKB.in.
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 3
prev: false
next: false
---

**IPKB.in** grows through clean, simple Markdown contributions. You don't need local tooling — any text editor or GitHub's browser editor works.

> **Contribution Scope Policy (Strict):** Pull requests are accepted **only** for files inside **`docs/directory/data/*.yaml`**, **`docs/guides/*/*.md`**, and **`public/images/guides/*`**. PRs modifying any other part of the site — including components, layouts, styles, config, dependencies, `/start/`, `/apps/`, `/contribute/`, `/changelog/`, `/about/`, `/privacy/`, or `/transparency/` — will be **closed/rejected** without review.

## Directory Rules

### 1. Three-Level Hierarchy (Never Deeper)

Keep the directory easy to scan by sticking to **3 levels max**:

- **Level 1 — Top Category (a page):** Broad domain shown on `/directory/` (e.g., `Android Apps`, `Windows & Desktop`, `Cloud & Encryption`, `CLI & Termux`, `Web & Dev Tools`, `Alternatives`).
- **Level 2 — Sub-Category (`##` heading):** Specific job or use case inside that page (e.g., `## Privacy & Security`, `## File Managers & Sync`, `## Media & Reading`).
- **Level 3 — Tool Entry (single bullet item):** The actual app, CLI package, or web utility.

### 2. Golden Rules for Shaping Categories

- **Group by what it does, not how it's built:** Put `rclone` under *Cloud Sync & Mount*, not a vague *"Go Programs"* bucket.
- **The "3 to 15" rule:** If a sub-category has fewer than **3** tools, merge it into a related heading. Once it grows past **~15** tools, split it into two clearer headings.
- **Avoid overlapping homes:** Give every tool **one primary home** (for example, Bitwarden lives under *Cloud & Encryption*, even though it also has Android and desktop apps). Indicate platforms using tags instead of duplicating entries across pages.
- **Keep it neutral & SFW:** Write one honest sentence saying what the tool *does* — no marketing hype (*"the best app ever!"*), no piracy, no cracks, no NSFW links, and no URL shorteners.

### 3. What You Can Contribute to the Directory

- **Add a new tool:** Name, official link, neutral 1-line description, tags, and the right category/sub-category.
- **Flag a broken or dead tool:** Dead links, abandoned repos, apps sold and filled with ads, or projects that went closed-source.
- **Update an entry:** Fix outdated descriptions, moved repos, or inaccurate tags (e.g., removing `Offline-First` if an account is now required).
- **Suggest a category split or alternative:** Call out a popular proprietary app that needs a FOSS alternative entry.

### 4. Exact Entry Format (YAML — 7 Locked Fields)

Directory listings are stored as **Zod-validated YAML files** inside **`docs/directory/data/`**. Every field below uses a strict universal value list (enforced **only** on Directory — Guides keep free-form lowercase tags up to 4):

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
  verified: 2026-12-30            # YYYY-MM-DD (last verified working & accurate)
```

| File | Category |
| :--- | :--- |
| `docs/directory/data/android.yaml` | Android Apps |
| `docs/directory/data/desktop.yaml` | Windows & Desktop |
| `docs/directory/data/cloud-encryption.yaml` | Cloud & Encryption |
| `docs/directory/data/cli-termux.yaml` | CLI & Termux |
| `docs/directory/data/web-dev.yaml` | Web & Dev Tools |
| `docs/directory/data/alternatives.yaml` | Alternatives (`insteadOf`, `try`, `url`, `why`) |

> Missing a required field (`name`, `url`, `description`, or `tags`) will fail the build with a clear Zod validation error before merging.

---

## Guide Writing Rules (By Format)

Every guide lives inside `docs/guides/` and must follow both the **universal rules** and the rules for its specific format.

### Universal Rules (All Guides)

- **One problem per page:** Don't mix unrelated setups into a single giant doc.
- **Tested & accurate:** Only include commands, flags, and links you have actually run or verified against official docs.
- **Plain, neutral tone:** Clear verbs, short sentences, zero fluff or marketing hype.
- **Complete Zod frontmatter (enforced on build):** Every individual guide **must** include `title`, `description`, `category: guide`, `author` (your name), `updated` (`YYYY-MM-DD`), and `prev: false` / `next: false`. Missing `author` or `updated` fails the build.
- **Max 4 tags (Guides & Apps):** Both **Guides** and **Apps** support up to **4 tags** max — PRs with **more than 4 tags are rejected automatically** by Zod validation.
- **Safe defaults:** Put destructive commands (like deletes or overwrites) behind a dry-run flag or explicit warning.
- **No piracy, cracks, or obfuscated scripts:** Strictly SFW, legal, and official sources only.

### Images Policy & Rules

Images are **allowed in Guides** (when they genuinely help) and **Apps** (maintainer screenshots), and **not allowed in the Directory** (keep `/directory/` fast, uniform, and text-only).

- **Where to put guide images:** `public/images/guides/<guide-slug>/<filename>.webp` (lowercase kebab-case).
- **How to link them in Markdown:**

```markdown
![Short descriptive alt text](/images/guides/<guide-slug>/screenshot.webp)
```

- **Where to place images on the page:**
  - **Playbooks:** 1 simple overview/flow diagram near the top (right after the intro, before Step 1). Skip decorative banners or stock photos.
  - **Tutorials:** Screenshots mid-page, directly below tricky steps (settings screens, permissions, or terminal output). Skip obvious steps.
  - **Checklists:** **No images** — pure text checkboxes for fast 5-minute scanning.
  - **Reference (Snippets, Cheat Sheets, Templates):** **No images** — never put commands or configs in an image; keep them searchable and copyable.

| Category | Use images? | Best place & type |
| :--- | :--- | :--- |
| **Playbooks** | Yes (1) | Top/intro — simple workflow diagram |
| **Tutorials** | Yes (as needed) | Mid-page — screenshots for tricky steps |
| **Checklists** | No | Pure text/checkboxes for fast scanning |
| **Reference** | No | Pure text/code blocks/tables for copy-pasting |

- **Rules:**
  - **Local files only** — no external image hosts (prevents dead links and keeps reader IPs private).
  - **Formats & size limit** — `.webp` or `.png` (`.svg` for simple diagrams), compressed to **300 KB or less**, max width **1200px**.
  - **Alt text required** — describe what the image shows for accessibility and SEO.
  - **SFW & licensed** — only your own screenshots, official open-source assets, or MIT / CC-licensed images.
  - **Hide secrets** — blur or crop API keys, emails, tokens, phone numbers, and personal file paths before committing.

### 1. Playbooks (`docs/guides/playbooks/`)

*"Show me the whole plan."* End-to-end decision guides combining multiple tools into one honest, tested recommendation.

- **Target length:** 8–15 min read.
- **Images:** 1 simple flow/architecture diagram near the top (right after the intro, before Step 1).
- **Required flow:** `Goal` → `Recommended stack` (why these tools) → `Workflow steps` → `Trade-offs / alternatives` → `Maintenance tip`.

### 2. Tutorials (`docs/guides/tutorials/`)

*"Teach me how to set up this one thing."* Step-by-step instructions from zero to working for a single tool.

- **Target length:** 5–12 min read.
- **Images:** Mid-page screenshots directly below tricky steps (settings, permissions, terminal output). Skip obvious steps like "Open the app."
- **Required flow:** `What you'll achieve` → `Prerequisites` → `Numbered steps` → `How to verify it worked` → `Common fixes`.

### 3. Checklists (`docs/guides/checklists/`)

*"Let me quickly tick these off."* Short 5-minute yes/no lists so nothing gets forgotten.

- **Target length:** 3–10 min to complete.
- **Images:** None — pure text checkboxes (`- [ ]`) for fast scanning.
- **Required flow:** `When to use this` → `Binary action-verb checkboxes` grouped cleanly → `Quick finish check`.

### 4. Reference (`docs/guides/reference/`)

*"Let me copy-paste this fast."* Combines **Snippets**, **Cheat Sheets**, and **Templates** into one clean hub so you never have three tiny, almost-empty categories.

- **Target length:** 1–3 min scan.
- **Images:** None — always keep commands, configs, and tables as real copyable text.
- **Format:** Copy-paste code blocks (`bash`, `powershell`, `yaml`), compact Markdown tables, or blank boilerplate templates with clear placeholders.

---

## How to Contribute (Step-by-Step)

### Direct GitHub PR (Fastest)

1. Click **"Edit page"** at the bottom of the category page you want to update (e.g., `/directory/android/`).
2. GitHub opens the matching file (e.g., `docs/directory/android.md`) right in your browser.
3. Paste your 1–2 line entry under the right `##` heading and click **Propose changes**.

### Adding a New Guide

Place new `.md` guides inside `docs/guides/` using lowercase kebab-case filenames (e.g., `fix-termux-storage.md`):

````text
---
title: Short Descriptive Title
description: One-sentence summary of what this guide solves or teaches.
category: guide
tags:
  - guides
  - foss
---

Brief overview of the problem or tool.

## Steps

1. First step
2. Second step

## Commands / Script

```bash
echo "Hello from IPKB.in"
```

## License

Code snippets are MIT; written text is CC BY-SA 4.0.
````

### Folder Map

| Folder | Contributor PRs | What belongs here |
| :--- | :--- | :--- |
| `docs/directory/` | **Accepted** | Curated, **SFW, legal** free & FOSS tools and resources (no images) |
| `docs/guides/` | **Accepted** | Tutorials, playbooks, snippets, checklists, cheat sheets, and templates |
| `public/images/guides/` | **Accepted** | Local `.webp`/`.png` guide screenshots (`≤ 300 KB`, linked as `/images/guides/<slug>/<file>.webp`) |
| Everything else (`src/`, `public/images/apps/`, `astro.config.mjs`, `/start/`, `/apps/`, `/contribute/`, meta pages) | **Rejected** | Core site architecture, layout, branding, and maintainer-only pages |

---

## No GitHub Account?

You can email a tool suggestion, broken-link report, guide, snippet, or checklist directly to **[contribute@ipkb.in](mailto:contribute@ipkb.in?subject=IPKB%20Submission)**.

Copy-paste this quick format into your email:

```text
Type: New Tool / Broken Link / New Guide / Update
Name & Official URL:
Category: (e.g., Directory -> Android Apps or Guides -> Snippets)
Description / Issue Note: (1 line)
```

## Offline Backup & Project Info

- **[Download Raw Markdown Mirror (.zip)](https://github.com/pkbehera-dev/ipkb.in/archive/refs/heads/main.zip)** — Keep a complete offline copy of IPKB.in's source Markdown.
- **[About & Licenses](/about/)** — Mission, MIT / CC BY-SA 4.0 summary, and maintainer info.
- **[Transparency & Hosting](/transparency/)** — How `ipkb.in` is hosted and kept free.
