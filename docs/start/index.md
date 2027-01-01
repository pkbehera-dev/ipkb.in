---
title: Start Here
description: Practical onboarding and safety guide for IPKB.in — safe browsing basics, verifying SHA-256 checksums, spotting red flags, reading access badges, and open licenses.
category: start
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 3
prev: false
next: false
---

Welcome to **IPKB.in** — *It’s Pure Kit, Built Together*.

Before downloading anything from the **[Directory](/directory/)**, spend two minutes here. This page covers simple habits that keep your devices safe and explain how IPKB.in labels every tool.

> **Scope reminder:** IPKB.in is strictly **SFW and legal**. We link to free, open-source, and privacy-friendly tools from official sources — never piracy, cracked software, or ad-trap mirrors.

---

## 1. Essential Safety Basics

Do these once to avoid most common issues online:

1. **Use a reliable ad blocker.** Install **[uBlock Origin](https://ublockorigin.com/)** on Firefox or LibreWolf. Search ads often push fake look-alike download pages ahead of real projects.
2. **Stick to official sources.** Download from official **GitHub Releases**, **[F-Droid](https://f-droid.org/)**, or the developer's verified website linked in our **[Directory](/directory/)**.
3. **Skip fake "Download" buttons.** Avoid countdown timers, URL shorteners, or bundled "download manager" installers.
4. **Lock down your accounts.** Keep unique passwords in **[Bitwarden](https://bitwarden.com/)** or **[KeePassXC](https://keepassxc.org/)** and store 2FA codes in **[Aegis Authenticator](https://getaegis.app/)** (listed under **[Cloud & Encryption](/directory/cloud-encryption/)**).
5. **Back up vaults offline.** Export encrypted backups of your password manager and 2FA codes — don't rely on a single phone or laptop.

---

## 2. Verify Downloads (SHA-256)

A **SHA-256 checksum** confirms the file you downloaded matches the exact file the developer published — uncorrupted and untampered.

### Windows (PowerShell)

```powershell
Get-FileHash .\app-release.apk -Algorithm SHA256
```

### Linux / Termux

```bash
sha256sum app-release.apk
```

### macOS

```bash
shasum -a 256 app-release.apk
```

Compare the printed 64-character string against the checksum published on the app's release page or **[Apps](/apps/)** listing. Letter case does not matter — **every character must match**.

> **If the hash does not match:** Delete the file immediately and re-download from the official release page. Never install or run a mismatched file.

---

## 3. Red Flags to Watch Out For

Pause before installing an app or script if you see:

- **No public source code** when an app claims to be open source.
- **Unnecessary permissions** (for example, a calculator or file viewer asking for SMS, contacts, or location).
- **Clone domains** with typos or hyphens pretending to be an official repo.
- **Abandoned or sold projects** suddenly adding trackers, forced sign-ins, or pop-up ads.
- **Obfuscated commands** asking you to run `curl ... | sh` or paste unknown scripts as Administrator/root. Always skim a script first.

Spotted a dead link or an app that went shady? Report it via **[Contribute](/contribute/)** or email **[contribute@ipkb.in](mailto:contribute@ipkb.in?subject=IPKB%20Submission)**.

---

## 4. Reading Directory Fields

Every entry in the **[Directory](/directory/)** shows one calm, plain-text line using 7 standardized fields (no noisy pill boxes):

| Field | Allowed Values | Why It Matters |
| :--- | :--- | :--- |
| **Platform** | `Android`, `Windows`, `Linux`, `macOS`, `Web`, `CLI / Termux` | Shows which devices it runs on |
| **License** | `Open Source`, `Source-Available`, `Freeware`, `Freemium` | Honest label so freeware is never mislabeled as open source |
| **Ads** | `Ad-Free`, `Has Ads` | One of the top reasons people switch apps |
| **Account** | `No Account`, `Optional`, `Required` | Shown as `No Account`, `Account Optional`, or `Account Required` |
| **Offline** | `Offline-First`, `Partial`, `Online Only` | Shown as `Offline-First`, `Partially Offline`, or `Online Only` |
| **Cost** | `Free (₹0)`, `Free Tier + Paid`, `One-Time` | Avoids surprise paywalls |
| **Verified** | `YYYY-MM-DD` (displayed as `Updated: 30.12.2026`) | Shows when the link, pricing, and ad status were last checked |

---

## 5. Open-Source Licenses in Plain English

- **MIT License:** Very permissive. Use, edit, and share code/scripts freely as long as you keep the copyright notice.
- **GPL-3.0 / AGPL-3.0:** Copyleft. Inspect, use, and modify freely; modified versions you share must stay open source under the same license.
- **CC BY-SA 4.0:** Used for IPKB.in's written guides. Share and adapt freely with credit under the same license.

See **[About](/about/#licenses)** for how IPKB.in itself is licensed.

---

## 6. How IPKB.in Is Organized

- **[Directory](/directory/)** — Free, open-source & privacy-friendly picks across **Android Apps**, **Windows & Desktop**, **Cloud & Encryption**, **CLI & Termux**, **Web & Dev Tools**, and **Alternatives**.
- **[Guides](/guides/)** — Organized into 4 formats: **Playbooks**, **Tutorials**, **Checklists**, and **Reference**.
- **[Apps](/apps/)** — Independent apps built here (starting with **[Money Manager](/apps/money-manager/)**) with downloads, checksums, and docs.
- **[Contribute](/contribute/)** — YAML/Markdown formats, image rules, and GitHub PR workflow (`docs/directory/data/*.yaml`, `docs/guides/*/*.md`, `public/images/guides/*` only).
- **[Changelog](/changelog/)** — Site features, design updates, schema rules, and infrastructure changes.
- **Search (`Ctrl+K` / `⌘+K`)** — Local **Pagefind** search that runs entirely in your browser with zero tracking.

---

## 7. Quick Next Steps

- Browse tools right away in the **[Directory](/directory/)**.
- Replacing ad-heavy or locked-in apps? Open **[Alternatives](/directory/alternatives/)**.
- Need a full plan, walkthrough, checklist, or copy-paste snippet? Visit **[Guides](/guides/)**.
- Know a solid tool that's missing? Check **[Contribute](/contribute/)**.

General question or feedback? Email **[hello@ipkb.in](mailto:hello@ipkb.in?subject=IPKB%20Inquiry)**.
