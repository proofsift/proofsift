import { readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';

/**
 * Sitemap <lastmod> source (SEO release, 2026-12-21).
 * Only article pages get a <lastmod>: the frontmatter `updated` date, or `date` when `updated` is not set.
 * That is the same value the article reports as dateModified / article:modified_time.
 * Home, category hubs, legal/static pages and contact have no frontmatter date, so they get no <lastmod>
 * (no invented dates, and no "latest article" date copied onto hub pages).
 * Read from disk (not astro:content) so it can be imported from astro.config.mjs.
 */
const ARTICLES_DIR = './src/content/articles';

const frontmatter = (text: string): string => {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return m ? m[1] : '';
};
const field = (fm: string, key: string): string | undefined => {
  const m = fm.match(new RegExp('^' + key + ':\\s*["\']?([^"\'\\r\\n#]+?)["\']?\\s*$', 'm'));
  return m ? m[1].trim() : undefined;
};

/** Map of article URL path (/articles/<slug>/) -> lastmod (YYYY-MM-DD). */
export function articleLastmods(dir = ARTICLES_DIR): Map<string, string> {
  const out = new Map<string, string>();
  for (const f of readdirSync(dir)) {
    if (!f.endsWith('.md')) continue;
    const fm = frontmatter(readFileSync(join(dir, f), 'utf8'));
    if (/^draft:\s*true\s*$/m.test(fm)) continue;
    const slug = field(fm, 'slug') ?? basename(f, '.md');
    const d = field(fm, 'updated') ?? field(fm, 'date');
    if (!d || !/^\d{4}-\d{2}-\d{2}/.test(d)) continue;
    out.set('/articles/' + slug + '/', d.slice(0, 10));
  }
  return out;
}
