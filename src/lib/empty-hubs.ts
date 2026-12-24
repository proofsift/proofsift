import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { CATEGORIES } from '../site.config.ts';

/**
 * Category hubs (/category/<slug>/) with no PUBLISHED article are noindex and left out of the sitemap,
 * automatically. A hub becomes indexable again as soon as one non-draft article in that category is built.
 * Reads article frontmatter from disk so it can be used from astro.config.mjs (sitemap filter).
 */
export function emptyHubRoutes(dir = 'src/content/articles'): string[] {
  const published = new Set<string>();
  for (const file of readdirSync(dir)) {
    if (!file.endsWith('.md') || file.startsWith('_')) continue;
    const fm = readFileSync(join(dir, file), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
    const draft = /^draft:\s*(true|"true"|'true')\s*$/m.test(fm);
    const cat = fm.match(/^category:\s*["']?(.+?)["']?\s*$/m)?.[1];
    if (!draft && cat) published.add(cat.trim());
  }
  return CATEGORIES.filter((c) => !published.has(c.name)).map((c) => `/category/${c.slug}/`);
}
