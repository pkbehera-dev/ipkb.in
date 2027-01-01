---
title: Transparency & Hosting
description: How IPKB.in is built, hosted, funded, labeled, and kept independent, ad-free, and honest.
category: meta
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 3
prev: false
next: false
---

**IPKB.in** is built to run at near-zero cost so it never needs ads, sponsors, or paywalls to stay online.

---

## Technical Stack

Everything is intentionally simple, static, and easy to audit:

- **Framework:** **Astro** + **Starlight** (pure static HTML output in `dist/`, no backend runtime or database).
- **Interactivity:** Minimal **React islands** only where needed (`AppearanceToggle.tsx` on desktop and `MobileNav.tsx` on mobile/tablet for Light / Dark / AMOLED + 5 accent colors).
- **Content & Data:** Plain **Markdown / MDX** guides under `docs/guides/` and **Zod-validated YAML** tool listings under `docs/directory/data/` — live counts, sidebars, and tables are all generated at build time.
- **Search:** **Pagefind** static search index built at deploy time — runs locally inside your browser with zero external search APIs.
- **Hosting & CDN:** **Cloudflare Pages** (free tier for static sites, automatic HTTPS, global edge caching).
- **Source & Mirrors:** Public on **[GitHub](https://github.com/pkbehera-dev/ipkb.in)** with a direct **[raw `.zip` mirror](https://github.com/pkbehera-dev/ipkb.in/archive/refs/heads/main.zip)** and a public **[Changelog](/changelog/)**.

---

## Hosting Costs & Funding

| Item | Cost | Notes |
| :--- | :--- | :--- |
| Static Hosting (Cloudflare Pages) | `$0 / month` | Free tier, static assets only |
| DNS & SSL (Cloudflare) | `$0 / month` | Included |
| Email Routing (Cloudflare) | `$0 / month` | Forwards `hello@`, `contribute@`, and `legal@ipkb.in` |
| Search (Pagefind) | `$0 / month` | Client-side static index |
| Domain (`ipkb.in`) | Annual renewal | Paid personally by the maintainer |

---

## Monetization & Independence

- **Display ads:** None.
- **Sponsored listings or paid placements:** None.
- **Affiliate links:** None.
- **Paywalls, logins, or premium tiers:** None.
- **Selling or sharing user data:** Never.

If hosting costs or funding ever change meaningfully, it will be documented openly on this page.

---

## Listing Honesty & Link Policy

- Every directory tool carries an honest access badge (`Open Source`, `Source-Available`, `Freeware`, or `Freemium`) plus optional `No Ads` / `No Account` flags.
- We only link to **official, SFW, legal** pages.
- Listings do **not** imply affiliation or endorsement; trademarks belong to their respective owners.
- If a listed project is abandoned, sold and filled with ads, or turns unsafe, we review and update or remove it promptly.

---

## Reporting & Takedowns

- **Dead links, tool updates, or new submissions:** See **[Contribute](/contribute/)**.
- **Copyright / DMCA, licensing (`MIT` / `CC BY-SA 4.0`), trademark, or removal requests:** Email **[legal@ipkb.in](mailto:legal@ipkb.in?subject=IPKB%20Legal%20%2F%20Takedown)**.
