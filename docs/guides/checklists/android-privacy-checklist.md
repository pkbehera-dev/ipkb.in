---
title: Android Privacy Setup Checklist
description: A 7-minute yes/no checklist for locking down a fresh Android device using vetted FOSS tools.
category: guide
author: Pradyumna Behera
featured: true
updated: 2026-12-30
prev: false
next: false
tags:
  - checklists
  - android
  - privacy
---

## When to Use This

Run through this list once on a new phone or after a factory reset (~7 minutes).

## Network & Browser

- [ ] Install **[RethinkDNS](/directory/android/#privacy-files--sync)** to block trackers and spam domains system-wide.
- [ ] Switch default browser to **Firefox** (or a hardened fork) with **uBlock Origin** enabled.
- [ ] Disable ad personalization in Android Settings (`Privacy → Ads`).

## Accounts & Verification

- [ ] Install **[Bitwarden](/directory/cloud-encryption/#encryption--vaults)** or **KeePassXC** and enable autofill.
- [ ] Move 2FA codes into **[Aegis Authenticator](/directory/cloud-encryption/#encryption--vaults)** and export an encrypted backup.
- [ ] Turn on biometric/PIN lock for your password manager and 2FA vault.

## Apps & Updates

- [ ] Install **[Droid-ify](/directory/android/#app-stores--package-tools)** (F-Droid client) or **Obtainium** for direct official updates.
- [ ] Replace ad-heavy file managers with **[Material Files](/directory/android/#privacy-files--sync)**.
- [ ] Review app permissions and revoke location/mic/contacts from apps that don't need them.

## Quick Finish Check

- [ ] Save your encrypted Aegis & password vault backups off the device (external drive or encrypted cloud).
