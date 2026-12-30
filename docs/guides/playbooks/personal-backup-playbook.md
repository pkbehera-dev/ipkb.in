---
title: 3-2-1 Personal Backup Playbook
description: Combine Syncthing, Cryptomator, and Restic into a reliable, encrypted personal backup workflow with no cloud lock-in.
category: guide
author: Pradyumna Behera
featured: true
updated: 2026-12-30
prev: false
next: false
tags:
  - playbooks
  - backups
  - privacy
  - foss
---

![3-2-1 backup diagram showing primary device, local sync copy, and encrypted off-site cloud backup](/images/guides/personal-backup-playbook/workflow.webp)

## Goal

Ensure your photos, notes, and documents survive a lost phone, dead drive, or accidental deletion — without trusting a single unencrypted cloud provider.

## Recommended Stack

| Role | Tool | Why |
| :--- | :--- | :--- |
| Device-to-device sync | **[Syncthing](/directory/cloud-encryption/#cloud-sync--mount)** | Encrypted P2P sync with zero cloud storage limits |
| Encrypted cloud folders | **[Cryptomator](/directory/cloud-encryption/#encryption--vaults)** | Client-side encryption for files stored on any drive |
| Versioned snapshots | **[Restic](/directory/cloud-encryption/#cloud-sync--mount)** | Deduplicated, encrypted backups to external drive or S3/B2 |

## Workflow Steps

### 1. Keep Working Files Synced Locally
Sync important folders between your phone and laptop over Wi-Fi using **Syncthing**. Remember: sync is **not** a backup (deletes sync too!).

### 2. Archive Cold Files Encrypted
Store sensitive PDFs, ID scans, and exports inside a **Cryptomator** vault before placing them in cloud storage.

### 3. Take Weekly Snapshots
Run **Restic** to push encrypted, versioned snapshots to an external drive or off-site bucket (Backblaze B2 / S3).

## Trade-offs & Alternatives

- **Simpler option:** Skip Restic initially and start with Syncthing + an external SSD copy once a month.
- **Photos alternative:** Self-host **[Immich](/directory/cloud-encryption/#self-hosted-storage)** if you have a home server.

## Maintenance Tip

Once every 3 months, **restore one random file** from your backup to prove your passwords and archives actually work.
