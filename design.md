# IPKB.in Design System

## 1. Brand Identity
- **Site Name:** `IPKB.in`
- **Tagline:** *It’s Pure Kit, Built Together*
- **Maintainer:** [Pradyumna Behera](https://pkbehera.in)
- **Contact:** `hello@ipkb.in`
- **GitHub:** [github.com/pkbehera-dev](https://github.com/pkbehera-dev)
- **Tone:** Clean, practical, open-source, conversational (not corporate).
- **Aesthetic:** Minimal, high-contrast documentation & directory built on **Astro + Starlight**. No 3D scenes, no heavy animations, no cluttered gradients. Sharp `1px` borders over drop shadows.

---

## 2. Color Palette (`src/styles/custom.css`)

### Light Mode
| Role | Hex | Usage |
| :--- | :--- | :--- |
| Background | `#ffffff` / `#f8fafc` | Page background / subtle card & sidebar surfaces |
| Text | `#111111` / `#333333` | Headings / body text |
| Border | `#e2e8f0` | Sharp `1px` dividers and card outlines |
| Accent | `#0b57d0` | Links, active nav states, and primary buttons only |

### Dark Mode
| Role | Hex | Usage |
| :--- | :--- | :--- |
| Background | `#0f1117` / `#161b22` | Page background / subtle card & sidebar surfaces |
| Text | `#e6edf3` / `#9ca3af` | Primary text / muted secondary text |
| Border | `#262c36` | Sharp `1px` dividers and card outlines |
| Accent | `#3b82f6` | Links, active nav states, and primary buttons only |

---

## 3. Typography
- **UI & Headings:** `Inter`, `system-ui`, sans-serif
- **Code, CLI Snippets & Version Tags:** `JetBrains Mono`, `ui-monospace`, monospace

---

## 4. Layout & Navigation
- **Navbar (`src/components/Header.astro`):** Sticky, single-row:
  - **Left:** `IPKB.in` logo & wordmark (`/`)
  - **Center:** `Start` (`/start/`), `Directory` (`/directory/`), `Guides` (`/guides/`), `Apps` (`/apps/`), `Contribute` (`/contribute/`)
  - **Right:** Search trigger (Pagefind, `Ctrl+K`), GitHub icon link, Light/Dark theme toggle
- **Footer (`src/components/Footer.astro`):** Compact 2-column footer with `About`, `Transparency & Hosting`, `Privacy Policy`, `Raw Markdown Mirror (.zip)`, `MIT · CC BY-SA 4.0`, `GitHub`, and `hello@ipkb.in`.
