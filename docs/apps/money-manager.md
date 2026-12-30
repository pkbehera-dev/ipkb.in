---
title: Money Manager
description: Money Manager v1.3.0 — a 100% local-first, offline personal finance manager for Android built for Indian personal finance (₹, EMIs, SIPs, FDs, EPF). MIT licensed.
category: app
version: v1.3.0
platform: Android
status: active
license: MIT
prev: false
next: false
tags:
  - android
  - finance
  - offline-first
  - foss
---

A **100% local-first, offline** personal finance manager for **Android**, built for Indian personal finance (`₹`, EMIs, SIPs, FDs, EPF). Your data never leaves your device — no login, no backend server, no analytics, and no tracking.

| Detail | Value |
| :--- | :--- |
| **Version** | `v1.3.0` |
| **App ID** | `in.pkbehera.moneymanager` |
| **Platform** | Android (Capacitor 9) |
| **License** | MIT |
| **Privacy** | 100% local IndexedDB storage (Dexie.js) — zero tracking |
| **Source Code** | [github.com/pkbehera-dev/Money-manager](https://github.com/pkbehera-dev/Money-manager) |
| **Releases** | [GitHub Releases](https://github.com/pkbehera-dev/Money-manager/releases) |

---

## Downloads & Checksums

Download the latest APK directly from **[GitHub Releases](https://github.com/pkbehera-dev/Money-manager/releases)** (`MoneyManager-v1.3.0.apk`).

Always verify the downloaded APK's SHA-256 hash before installing:

### Windows (PowerShell)

```powershell
Get-FileHash .\MoneyManager-v1.3.0.apk -Algorithm SHA256
```

### Linux / Termux

```bash
sha256sum MoneyManager-v1.3.0.apk
```

Compare the output against the checksum published with the release tag. See **[Start Here](/start/#2-verify-downloads-sha-256)** if you are new to verifying APKs.

---

## Key Features

- **Dashboard & Safe Today:** Available Balance / Net Worth toggle, **Safe Today** calculator tracking your Salary Day, upcoming bills, loan EMIs, credit card dues, active SIPs, and monthly goal slices with an interactive breakdown sheet, plus a single Monthly Budget progress bar.
- **Transactions & Smart Search:** Fast logging with a custom tactile `decimal.js` calculator keypad (native Android haptics), smart payee/payer suggestions, 5-minute duplicate guard, 5-second Undo Toast, and fuzzy search with amount filters (`>500`, `<200`, `uncategorized`).
- **NERO AI (100% Offline, Read-Only):** Rule-based assistant for balances, multi-account & credit card lookup, spending comparisons, affordability checks, FD / EPF / Mutual Fund summaries, lent/borrowed, recurring schedules, and exact math (`50+89`). Includes the Home **Quick Add** bar (`180 lunch upi`, `2.5k groceries hdfc yesterday`, `+50k salary`).
- **Accounts, Cards, Loans & Investments:** Bank/Cash/Wallet accounts, Credit Card utilization, date-aware Loans & EMIs, Mutual Funds/SIPs, FDs, and **EPF Balance History (Last 5)**.
- **Budgets, Goals, Recurring & Lent/Borrowed:** Monthly category budgets, savings goals, manual PAY/Skip recurring reminders, and pending lent/borrowed tracking.
- **Insights:** Period switcher (`This Month`, `Last Month`, `3M`, `6M`, `All Time`), Savings Rate, Net Cash Flow, category breakdown, spending trend chart, and rule-based Financial Health Score.
- **Android Native Features:**
  - **App Lock:** 4-digit PIN (SHA-256 hashed locally) + native **Fingerprint / Biometric** unlock toggle.
  - **Daily 9 AM Reminder:** Optional offline Android notification for upcoming EMIs and bills.
  - **Native Backup Share/Save:** Export JSON backups via Android’s Share sheet and restore with `Now | File | Diff` preview (`Merge` or `Replace`).
  - **Privacy-First:** Offline Privacy Policy, 14-day backup reminder, and full Erase All Data.

---

## Tech Stack

- **App Shell:** Capacitor 9 (Android) — App, Status Bar, Filesystem, Share, Haptics, Local Notifications, Native Biometric
- **UI:** React 19, TypeScript, Tailwind CSS v4, Lucide Icons
- **Storage:** Dexie.js (IndexedDB — 100% local on device)
- **Math:** `decimal.js` (`en-IN` formatting, `tabular-nums`, zero floating-point drift)
- **Build:** Vite 6 & GitHub Actions Android APK workflow

---

## Building from Source

```bash
# 1. Install dependencies
npm install

# 2. Run web dev server
npm run dev

# 3. Type-check and build web bundle
npm run build

# 4. Build & sync into the Capacitor Android project
npm run cap:sync

# 5. Open in Android Studio (optional)
npm run cap:open
```

Every push to `main` (or manual trigger in **Actions → Build Android APK**) builds `MoneyManager-v<version>.apk` automatically.

---

## Issues & License

- **Bug Reports & Feature Ideas:** [github.com/pkbehera-dev/Money-manager/issues](https://github.com/pkbehera-dev/Money-manager/issues) *(include app version from `More → Help & FAQ` and your Android version/device model)*
- **License:** MIT License © 2026 Pradyumna Behera · Made in India
