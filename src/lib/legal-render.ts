import { markdownToHtml } from 'satteri';
import type { LegalPage } from './legal';
import { fillPlaceholders } from './legal';

/**
 * Renders a legal Markdown body to HTML with the same engine Astro uses (Satteri, GFM on).
 * Known {{PLACEHOLDERS}} (brand, domain, contact email) are filled from site.config;
 * unknown ones stay visible as {{NAME}}.
 */
export async function renderLegalHtml(page: LegalPage, shipped?: Set<string>): Promise<string> {
  const source = fillPlaceholders(page.body ?? '');
  const result = markdownToHtml(source);
  let html = typeof result === 'string' ? result : (result as { html: string }).html;
  // Wide tables scroll horizontally; make the scroll container keyboard-focusable (axe: scrollable-region-focusable).
  html = html.replace(/<table>/g, '<div class="table-scroll" tabindex="0" role="region" aria-label="Table"><table>')
    .replace(/<\/table>/g, '</table></div>');
  html = addHeadingIds(html);
  if (shipped) html = neutralizeUnshippedLinks(html, shipped);
  return html;
}

/**
 * Internal links (href="/...") whose target page is not shipped are turned into plain text,
 * so no page links to a page that does not exist.
 */
export function neutralizeUnshippedLinks(html: string, shipped: Set<string>): string {
  return html.replace(/<a\s+([^>]*?)href="(\/[^"#?]*)([^"]*)"([^>]*)>([\s\S]*?)<\/a>/g, (m, _a, path: string, _rest, _b, inner) => {
    const norm = path.endsWith('/') || /\.[a-z0-9]+$/i.test(path) ? path : path + '/';
    // only gate routes that belong to src/legal pages
    if (!GATED_ROUTES.has(norm)) return m;
    return shipped.has(norm) ? m : inner;
  });
}

const GATED_ROUTES = new Set(['/privacy/', '/terms/', '/affiliate-disclosure/', '/not-financial-advice/', '/about/', '/methodology/']);

/**
 * Give headings stable ids so in-page links (e.g. the methodology "Contents" list) work.
 * Same style as GitHub slugs: lowercase, strip punctuation, spaces -> hyphens, -1/-2 suffixes for duplicates.
 */
function addHeadingIds(html: string): string {
  const seen = new Map<string, number>();
  return html.replace(/<h([1-6])>([\s\S]*?)<\/h\1>/g, (_m, level: string, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"');
    let slug = text
      .toLowerCase()
      .trim()
      .replace(/[^\p{L}\p{N}\s-]/gu, '')
      .replace(/\s+/g, '-');
    const n = seen.get(slug) ?? 0;
    seen.set(slug, n + 1);
    if (n > 0) slug = `${slug}-${n}`;
    return `<h${level} id="${slug}">${inner}</h${level}>`;
  });
}
