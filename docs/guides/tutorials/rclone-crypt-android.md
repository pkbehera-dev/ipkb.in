---
title: Setting up rclone crypt on Android
description: Encrypt cloud folders client-side on Android using rclone crypt and Termux or Round Sync before files ever leave your device.
category: guide
author: Pradyumna Behera
featured: true
updated: 2026-12-30
prev: false
next: false
tags:
  - tutorials
  - android
  - rclone
  - encryption
---

![rclone crypt workflow diagram showing local files encrypted on device before reaching cloud storage](/images/guides/rclone-crypt-android/workflow.webp)

## What You'll Achieve

Encrypt sensitive backups **on your Android phone** before uploading them to any cloud storage provider — so the cloud only sees unreadable ciphertext.

## Prerequisites

- **Termux** installed from F-Droid or GitHub Releases (not Play Store), or **Round Sync / RSAF** from [Directory → Android Apps](/directory/android/).
- An existing cloud remote configured in `rclone` (e.g., `gdrive:` or `b2:`).
- A password manager (**Bitwarden** or **KeePassXC**) to save your encryption passwords safely.

## Steps

### 1. Install rclone in Termux

```bash
pkg update && pkg install rclone -y
```

### 2. Create a Crypt Remote

Run the interactive config wizard:

```bash
rclone config
```

1. Choose `n` (New remote) and name it `secret`.
2. Select storage type **`crypt`**.
3. Set remote path to `<your-remote>:encrypted-backups`.
4. Choose filename encryption: **`standard`**.
5. Generate and store **both** the password and salt password inside your password manager.

### 3. Test with a Dry Run

```bash
rclone copy ~/documents secret:documents --dry-run -P
```

Remove `--dry-run` once you confirm the right files are listed.

## How to Verify It Worked

```bash
rclone ls secret:documents
```

Your real filenames should appear inside `secret:`, while your cloud provider's web dashboard shows only scrambled encrypted names.

## Common Fixes

- **Lost password = lost data:** `rclone crypt` has no password reset. Always keep an offline encrypted copy of your `rclone.conf` passwords.
- **Permission denied on shared storage:** Run `termux-setup-storage` once to grant folder access.
