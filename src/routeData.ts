import { getEntry } from 'astro:content';
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');

const GITHUB_EDIT_BASE = 'https://github.com/pkbehera-dev/ipkb.in/edit/main/docs/';

/**
 * IPKB.in Route Rules:
 * 1. Show the left sidebar ONLY on deep pages inside /directory/* and /guides/*.
 * 2. Show the "Edit page" GitHub link ONLY on real editable files:
 *    - /directory/<category>/     -> opens docs/directory/data/<category>.yaml directly
 *    - /guides/<format>/<slug>/   -> opens docs/guides/<format>/<slug>.md directly
 *    All hub/index pages, locked core pages, and format index pages hide "Edit page".
 * 3. Dynamically inject YAML-driven sub-category headings into the right
 *    "On this page" TOC for /directory/<category>/ pages.
 */
export const onRequest = defineRouteMiddleware(async (context) => {
  const { starlightRoute } = context.locals;
  const pathname = context.url.pathname;
  const normalizedPath = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const segments = normalizedPath.split('/').filter(Boolean);

  const isDirectorySubpage = segments[0] === 'directory' && segments.length === 2;
  const isGuidesSubpage = segments[0] === 'guides' && segments.length >= 2;
  const isIndividualGuide = segments[0] === 'guides' && segments.length >= 3;

  // Hide left sidebar everywhere except deep /directory/* and /guides/* pages
  if (!isDirectorySubpage && !isGuidesSubpage) {
    starlightRoute.hasSidebar = false;
  }

  // Only show "Edit page" on actual editable data/article files
  if (isDirectorySubpage) {
    const slug = segments[1];
    starlightRoute.editUrl = new URL(`${GITHUB_EDIT_BASE}directory/data/${slug}.yaml`);
  } else if (isIndividualGuide) {
    // Keep Starlight's generated docs/guides/<format>/<slug>.md editUrl
  } else {
    starlightRoute.editUrl = undefined;
  }

  // Cap /changelog/ right-side TOC to the latest 30 `##` date entries
  if (segments[0] === 'changelog' && starlightRoute.toc) {
    let h2Count = 0;
    starlightRoute.toc.items = starlightRoute.toc.items.filter((item) => {
      if (item.slug === '_top') return true;
      if (item.depth === 2) {
        h2Count += 1;
        return h2Count <= 30;
      }
      return h2Count <= 30;
    });
  }

  // Inject dynamic YAML sub-category headings into Starlight's right TOC
  if (isDirectorySubpage) {
    const slug = segments[1];
    const dataset = await getEntry('directoryData', slug);

    if (dataset) {
      const tocItems = dataset.data.groups.map((group) => ({
        depth: 2,
        slug: slugify(group.title),
        text: group.title,
        children: [],
      }));

      starlightRoute.toc = {
        minHeadingLevel: 2,
        maxHeadingLevel: 3,
        items: [
          { depth: 2, slug: '_top', text: 'Overview', children: [] },
          ...tocItems,
        ],
      };
    }
  }
});
