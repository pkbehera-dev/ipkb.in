import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Trims rendered HTML inside Starlight's `.sl-markdown-content` block after
 * the `maxEntries`-th `<h2` heading (and strips any trailing `<hr>`).
 */
export function trimChangelogHtml(html, maxEntries = 30) {
  const marker = '<div class="sl-markdown-content">';
  const startIdx = html.indexOf(marker);
  if (startIdx === -1) return html;

  const contentStart = startIdx + marker.length;
  const endMarker = '</div>';
  // Find the matching closing </div> for .sl-markdown-content
  let depth = 1;
  let cursor = contentStart;
  let contentEnd = -1;
  const tagRegex = /<\/?div\b[^>]*>/gi;
  tagRegex.lastIndex = contentStart;

  let match;
  while ((match = tagRegex.exec(html)) !== null) {
    if (match[0].startsWith('</')) {
      depth -= 1;
      if (depth === 0) {
        contentEnd = match.index;
        break;
      }
    } else if (!match[0].endsWith('/>')) {
      depth += 1;
    }
    cursor = tagRegex.lastIndex;
  }

  if (contentEnd === -1) return html;

  const inner = html.slice(contentStart, contentEnd);
  const h2Matches = [...inner.matchAll(/<h2\b[^>]*>/gi)];
  if (h2Matches.length <= maxEntries) return html;

  // Starlight wraps headings in `<div class="sl-heading-wrapper level-h2">...`
  const cutHeading = h2Matches[maxEntries];
  let cutPos = cutHeading.index ?? inner.length;

  const beforeCut = inner.slice(0, cutPos);
  const wrapperIdx = beforeCut.lastIndexOf('<div class="sl-heading-wrapper level-h2">');
  if (wrapperIdx !== -1 && beforeCut.length - wrapperIdx < 120) {
    cutPos = wrapperIdx;
  }

  const trimmedInner = inner
    .slice(0, cutPos)
    .replace(/<hr\s*\/?>\s*$/i, '');

  return html.slice(0, contentStart) + trimmedInner + html.slice(contentEnd);
}

/**
 * Astro integration that keeps only the latest `maxEntries` `##` date entries
 * in the built `/changelog/` page without touching `docs/changelog.md`.
 */
export function limitChangelogIntegration(maxEntries = 30) {
  return {
    name: 'ipkb-limit-changelog',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const changelogHtmlPath = path.join(fileURLToPath(dir), 'changelog', 'index.html');
        try {
          const html = await fs.readFile(changelogHtmlPath, 'utf8');
          const next = trimChangelogHtml(html, maxEntries);
          if (next !== html) {
            await fs.writeFile(changelogHtmlPath, next, 'utf8');
          }
        } catch {
          // Ignore if /changelog/ page doesn't exist
        }
      },
    },
  };
}
