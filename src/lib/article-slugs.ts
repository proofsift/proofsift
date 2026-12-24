import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Build-time guard (integration in astro.config.mjs): two articles must not resolve to the same URL.
 * URL slug = frontmatter `slug` if present, else the file name. Safe to import from astro.config.mjs.
 */
export function assertUniqueArticleSlugs(dir = 'src/content/articles'): void {
  const seen = new Map<string, string>();
  for (const file of readdirSync(dir)) {
    if (!file.endsWith('.md') || file.startsWith('_')) continue;
    const fm = readFileSync(join(dir, file), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/);
    const m = fm?.[1].match(/^slug:\s*["']?([^"'\r\n]+?)["']?\s*$/m);
    const slug = m ? m[1].trim() : file.replace(/\.md$/, '');
    const prev = seen.get(slug);
    if (prev) throw new Error(`[articles] duplicate URL slug "${slug}" in ${prev} and ${file}`);
    seen.set(slug, file);
  }
}
