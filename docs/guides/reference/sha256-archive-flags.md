---
title: SHA-256 & Archive CLI Flags
description: Compact one-page quick-reference table for verifying file checksums and handling archives on PowerShell, Linux, and Termux.
category: guide
author: Pradyumna Behera
updated: 2026-12-30
prev: false
next: false
tags:
  - cheat-sheets
  - cli
  - security
---

Quick-reference tables for verifying downloaded files and managing archives.

## SHA-256 Checksum Commands

| Platform | Command | What It Does |
| :--- | :--- | :--- |
| Windows (PowerShell) | `Get-FileHash .\app.apk -Algorithm SHA256` | Prints 64-character SHA-256 hash |
| Linux / Termux | `sha256sum app.apk` | Prints SHA-256 hash |
| macOS | `shasum -a 256 app.apk` | Prints SHA-256 hash |
| Linux / Termux | `sha256sum -c SHA256SUMS.txt` | Verifies file against checksum manifest |

## Common Archive Commands (`tar` & `7z`)

| Command | What It Does | Example |
| :--- | :--- | :--- |
| `tar -xf` | Extract `.tar`, `.tar.gz`, `.tar.xz` | `tar -xf archive.tar.gz` |
| `tar -czf` | Create gzipped `.tar.gz` archive | `tar -czf backup.tar.gz folder/` |
| `tar -tf` | List archive contents without extracting | `tar -tf archive.tar.gz` |
| `7z x` | Extract archive preserving folder structure | `7z x bundle.7z` |
| `7z a -p` | Create password-protected `.7z` archive | `7z a -p vault.7z docs/` |

## Useful Safety Flags

| Flag | Tool | What It Does |
| :--- | :--- | :--- |
| `--dry-run` | `rclone` / `rsync` | Preview changes without modifying files |
| `-I` / `-v` | `curl` | Inspect HTTP headers only / verbose request |
| `-h` / `--help` | Most CLI tools | Print built-in flag documentation |
