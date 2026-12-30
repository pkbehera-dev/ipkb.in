---
title: New Guide Markdown Template
description: Ready-to-copy Zod-validated frontmatter and section outline for submitting a new guide under docs/guides/.
category: guide
author: Pradyumna Behera
updated: 2026-12-30
prev: false
next: false
tags:
  - templates
  - markdown
  - yaml
---

Use this template when adding a new `.md` file inside `docs/guides/<format>/<slug>.md`.

## Copy-Paste Template

````text
---
title: Short Descriptive Title
description: One-sentence summary of what this guide solves or teaches.
category: guide
author: Your Name
updated: 2026-12-30
prev: false
next: false
tags:
  - tutorials
  - foss
---

## What You'll Achieve

One or two plain sentences explaining the outcome.

## Prerequisites

- Required tool or app (link to its primary /directory/ entry)

## Steps

### 1. First Step

```bash
echo "Replace with your tested command"
```

## How to Verify It Worked

Short check confirming success.

## License

Code snippets are MIT; written text is CC BY-SA 4.0.
````

## Fields to Replace

| Field | Required? | Notes |
| :--- | :--- | :--- |
| `title` | Yes | Clear, scannable heading (used for SEO & sidebar) |
| `description` | Yes | 1 concise sentence for meta description & guide card |
| `category` | Yes | Always `guide` |
| `author` | Yes | Your name (enforced by Zod — displayed under the guide title) |
| `updated` | Yes | `YYYY-MM-DD` last updated date (enforced by Zod — displayed on the page & **Recently Updated**) |
| `featured` | Optional | Set `true` to highlight in **Featured / Start Here** |
| `tags` | Optional (max 4) | Up to **4** lowercase tags — **more than 4 tags fails the build** |
