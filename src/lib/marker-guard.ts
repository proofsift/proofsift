import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readPageStatuses } from './legal-disk.ts';

/**
 * Build guard (2026-12-10): no PUBLISHED page may contain an internal marker.
 * Background: HTML comments in Markdown ended up in the page source, and a "GATED" paragraph showed as visible text.
 *
 * Markers (matched as plain, CASE-SENSITIVE substrings, so "internal" or "International" pass):
 *   <!--   GATED   [AFFILIATE:   LAWYER REVIEW   INTERNAL
 *
 * PUBLISHED_PAGE_RULES: which source entries count as published (publicly reachable):
 *   - articles in src/content/articles with `draft: false`
 *   - legal pages in src/legal (`kind: legal`) with `legalReviewed: true`
 *   - content pages in src/legal (`kind: content`: About, Methodology), which ship even while `draft: true`
 *   - the interim privacy notice (src/legal/privacy-interim.md) when it ships (`ready: true`, and the
 *     reviewed privacy policy is not enabled)
 * Not published, so allowed to contain markers: draft articles, unreviewed legal pages, privacy-interim when not shipped.
 * (Shipping rules come from readPageStatuses() in src/lib/legal-disk.ts, the same source the pages use.)
 *
 * Two stages:
 *   (a) assertNoMarkersInPublishedSources(): source Markdown (frontmatter + body) of every published entry.
 *       Called from astro.config.mjs next to the other config-time guards.
 *   (b) markerGuardIntegration(): 'astro:build:done' hook that scans every built .html file (the whole page:
 *       head, header, main, footer), so a normal `npm run build` fails.
 *
 * Scoping of the HTML check for `<!--`:
 *   The layout (src/layouts/BaseLayout.astro) writes one HTML comment of its own into <head> on every page:
 *   "<!-- Tiny blocking script ... -->". The current build output has no other HTML comments (no framework
 *   markers). Rather than limiting the scan to <main> (which would miss markers in the head, header or footer),
 *   the whole HTML file is scanned and ONLY the comments in ALLOWED_TEMPLATE_HTML_COMMENTS are ignored, and only
 *   up to the number of times they are allowlisted per page. Any other `<!--` fails. If the layout comment is
 *   edited, update the allowlist (the build then fails and names the page).
 *   Text markers are also searched in their HTML-escaped forms (&lt;!-- and [AFFILIATE: is unchanged) so an
 *   escaped comment is caught too.
 */

export const INTERNAL_MARKERS = ['<!--', 'GATED', '[AFFILIATE:', 'LAWYER REVIEW', 'INTERNAL'] as const;
export type InternalMarker = (typeof INTERNAL_MARKERS)[number];

export const PUBLISHED_PAGE_RULES = [
  'articles in src/content/articles with draft: false',
  'legal pages in src/legal (kind: legal) with legalReviewed: true',
  'content pages in src/legal (kind: content: About, Methodology), which ship even while draft: true',
  'the interim privacy notice (src/legal/privacy-interim.md) when it ships (ready: true)',
] as const;

/** HTML comments the site template writes itself. `maxPerPage`: how many occurrences are ignored per page. */
export const ALLOWED_TEMPLATE_HTML_COMMENTS: ReadonlyArray<{ text: string; maxPerPage: number }> = [
  {
    text: "<!-- Tiny blocking script (served from 'self', ~1 KB): applies saved theme before paint, wires the toggle. -->",
    maxPerPage: 1,
  },
];

interface Hit {
  marker: string;
  line: number;
  excerpt: string;
}

const lineOf = (text: string, index: number) => text.slice(0, index).split('\n').length;

/** Short excerpt of the line around the marker (built HTML is often one long line). */
function excerptAt(text: string, index: number, markerLength = 0): string {
  const lineStart = text.lastIndexOf('\n', index) + 1;
  let lineEnd = text.indexOf('\n', index);
  if (lineEnd === -1) lineEnd = text.length;
  const from = Math.max(lineStart, index - 40);
  const to = Math.min(lineEnd, index + markerLength + 60);
  return (from > lineStart ? '...' : '') + text.slice(from, to).trim() + (to < lineEnd ? '...' : '');
}

/** Remove allowlisted template comments (at most maxPerPage each). */
function stripAllowedComments(html: string): string {
  let out = html;
  for (const { text, maxPerPage } of ALLOWED_TEMPLATE_HTML_COMMENTS) {
    let n = 0;
    let i = out.indexOf(text);
    while (i !== -1 && n < maxPerPage) {
      out = out.slice(0, i) + out.slice(i + text.length);
      n++;
      i = out.indexOf(text, i);
    }
  }
  return out;
}

/** Finds markers in a Markdown source (case-sensitive substrings). */
export function findMarkersInSource(text: string): Hit[] {
  const hits: Hit[] = [];
  for (const marker of INTERNAL_MARKERS) {
    let i = text.indexOf(marker);
    while (i !== -1) {
      hits.push({ marker, line: lineOf(text, i), excerpt: excerptAt(text, i, marker.length) });
      i = text.indexOf(marker, i + marker.length);
    }
  }
  return hits.sort((a, b) => a.line - b.line);
}

/** Finds markers in rendered HTML, ignoring allowlisted template comments and reporting escaped `<!--` too. */
export function findMarkersInHtml(html: string): Hit[] {
  const cleaned = stripAllowedComments(html);
  const hits = findMarkersInSource(cleaned);
  // Escaped comment, e.g. a Markdown author wrote &lt;!-- in raw form, or text was escaped.
  let i = cleaned.indexOf('&lt;!--');
  while (i !== -1) {
    hits.push({ marker: '<!-- (escaped as &lt;!--)', line: lineOf(cleaned, i), excerpt: excerptAt(cleaned, i, 7) });
    i = cleaned.indexOf('&lt;!--', i + 7);
  }
  return hits.sort((a, b) => a.line - b.line);
}

export interface PublishedSource {
  file: string;
  reason: string;
}

const splitFrontmatter = (raw: string) => raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';

/** Source Markdown files that count as published, per PUBLISHED_PAGE_RULES. */
export function listPublishedSources(articlesDir = 'src/content/articles', legalDir = 'src/legal'): PublishedSource[] {
  const out: PublishedSource[] = [];
  for (const file of markdownFiles(articlesDir)) {
    const fm = splitFrontmatter(readFileSync(file, 'utf8'));
    // Schema default is draft: false, so only an explicit `draft: true` makes an article unpublished.
    if (/^draft:\s*true\s*$/m.test(fm)) continue;
    out.push({ file, reason: 'article with draft: false' });
  }
  for (const status of readPageStatuses(legalDir)) {
    if (!status.shipped) continue;
    const reason =
      status.kind === 'legal'
        ? 'legal page with legalReviewed: true'
        : status.kind === 'content'
          ? 'content page (ships even while draft)'
          : 'interim privacy notice (shipped)';
    out.push({ file: join(legalDir, `${status.id}.md`), reason });
  }
  return out;
}

/** (a) Source check: fails if a published Markdown entry contains a marker anywhere (frontmatter or body). */
export function assertNoMarkersInPublishedSources(articlesDir = 'src/content/articles', legalDir = 'src/legal'): void {
  const errors: string[] = [];
  for (const { file, reason } of listPublishedSources(articlesDir, legalDir)) {
    for (const hit of findMarkersInSource(readFileSync(file, 'utf8'))) {
      errors.push(`${file}:${hit.line}: marker "${hit.marker}" in published page (${reason}): ${hit.excerpt}`);
    }
  }
  if (errors.length) {
    throw new Error(
      `[marker-guard] internal markers found in published source files (remove them, or keep the page unpublished):\n  ` +
        errors.join('\n  '),
    );
  }
}

/** All .md files under dir (recursive, like the Astro glob loader for articles), sorted. */
function markdownFiles(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...markdownFiles(p));
    else if (name.endsWith('.md')) out.push(p);
  }
  return out.sort();
}

function htmlFiles(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...htmlFiles(p));
    else if (name.endsWith('.html')) out.push(p);
  }
  return out.sort();
}

/** (b) HTML check on a built output directory. Returns error lines (empty = ok). */
export function checkBuiltHtml(outDir: string): string[] {
  const errors: string[] = [];
  for (const file of htmlFiles(outDir)) {
    const rel = '/' + relative(outDir, file);
    for (const hit of findMarkersInHtml(readFileSync(file, 'utf8'))) {
      errors.push(`${rel}: marker "${hit.marker}" in built HTML (line ${hit.line}): ${hit.excerpt}`);
    }
  }
  return errors;
}

/** Astro integration: post-build scan of the rendered HTML. Makes `npm run build` fail on markers. */
export function markerGuardIntegration() {
  return {
    name: 'proofsift-marker-guard',
    hooks: {
      'astro:build:done': ({ dir }: { dir: URL }) => {
        const errors = checkBuiltHtml(fileURLToPath(dir));
        if (errors.length) {
          throw new Error(
            `[marker-guard] internal markers found in built HTML:\n  ` + errors.join('\n  '),
          );
        }
      },
    },
  };
}
