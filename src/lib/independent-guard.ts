import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATEGORIES, SITE } from '../site.config.ts';

/**
 * Post-build guard (F1, 2026-12-10): the site must not describe ITSELF as "independent".
 * Narrowed (2026-12-10): only site-level self-descriptions are checked. Article descriptions, article
 * titles, article bodies and RSS item descriptions are NOT checked, so third-party uses such as
 * "Two independent studies" or "Independent VPN audits are real" are allowed.
 *
 * Fails the build when /independen/i (independent, independently, independence) appears in:
 *  1. src/site.config.ts: SITE.tagline and SITE.description;
 *  2. the homepage <title> and <h1>;
 *  3. <meta name="description">, og:description and twitter:description on every non-article page (home, category
 *     hubs, About, Methodology, contact, privacy, 404). Pages under /articles/ are not checked;
 *  4. JSON-LD on the homepage whose "@type" is Organization or WebSite: their "description";
 *  5. the RSS channel <description> (rss.xml, before the first <item>);
 *  6. the About and Methodology <title> and <h1>.
 *
 * Extended (2026-12-10, post-launch):
 *  7. <title> and <h1> on the legal pages (/terms/, /privacy/, /affiliate-disclosure/, /not-financial-advice/)
 *     and on /contact/;
 *  8. the RSS channel <title> (rss.xml, before the first <item>);
 *  9. the About and Privacy BODY text (the page content inside .legal-page, without its <h1>).
 * Article titles, descriptions and bodies are still NOT checked.
 *
 * Extended (2026-12-17):
 * 10. <title> and <h1> on every category hub (/category/<slug>/, from CATEGORIES) and on /404.html;
 * 11. testing-claim check: visible text (body text, <title>, <h1>, meta/og/twitter description) of every built HTML page
 *     outside /articles/ must not contain "we tested", "hands-on" or "reviewed products" (case-insensitive). Attribute
 *     values other than description content are not checked. Article pages are exempt.
 *
 * Wired in astro.config.mjs as an integration with an 'astro:build:done' hook, next to the team-name guard.
 */

export const INDEPENDENT_RE = /independen/i;

const decodeEntities = (s: string) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

const stripTags = (s: string) => s.replace(/<[^>]*>/g, '');
const short = (s: string) => (s.length > 160 ? s.slice(0, 157) + '...' : s);
const clean = (s: string) => decodeEntities(stripTags(s)).replace(/\s+/g, ' ').trim();

/** 1. SITE.tagline and SITE.description in site.config.ts. */
export function checkSiteConfig(site: { tagline?: string; description?: string } = SITE): string[] {
  const errors: string[] = [];
  for (const key of ['tagline', 'description'] as const) {
    const v = site[key];
    if (typeof v === 'string' && INDEPENDENT_RE.test(v)) errors.push(`src/site.config.ts SITE.${key}: "${short(v)}"`);
  }
  return errors;
}

function metaDescriptions(html: string): Array<{ key: string; value: string }> {
  const out: Array<{ key: string; value: string }> = [];
  for (const m of html.matchAll(/<meta\s+([^>]*?)\/?>/gi)) {
    const attrs = m[1];
    const key = attrs.match(/\b(?:name|property)\s*=\s*"([^"]*)"/i)?.[1]?.toLowerCase();
    if (key !== 'description' && key !== 'og:description' && key !== 'twitter:description') continue;
    out.push({ key, value: clean(attrs.match(/\bcontent\s*=\s*"([^"]*)"/i)?.[1] ?? '') });
  }
  return out;
}

function elementTexts(html: string, tag: 'title' | 'h1'): string[] {
  return [...html.matchAll(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`, 'gi'))].map((m) => clean(m[1]));
}

/** JSON-LD objects (including inside arrays / @graph) whose @type is Organization or WebSite. */
function siteLdDescriptions(html: string): Array<{ type: string; value: string }> {
  const out: Array<{ type: string; value: string }> = [];
  const visit = (node: unknown) => {
    if (Array.isArray(node)) return node.forEach(visit);
    if (!node || typeof node !== 'object') return;
    const obj = node as Record<string, unknown>;
    const types = ([] as unknown[]).concat(obj['@type'] ?? []).map(String);
    if (types.some((t) => t === 'Organization' || t === 'WebSite') && typeof obj.description === 'string') {
      out.push({ type: types.join('/'), value: obj.description });
    }
    if (Array.isArray(obj['@graph'])) visit(obj['@graph']);
  };
  for (const s of html.matchAll(/<script\b[^>]*type\s*=\s*"application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { visit(JSON.parse(s[1])); } catch { /* ignore malformed JSON-LD */ }
  }
  return out;
}

function htmlFiles(dir: string, acc: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) htmlFiles(p, acc);
    else if (name.endsWith('.html')) acc.push(p);
  }
  return acc.sort();
}

/** Checks the homepage: <title>, <h1>, meta descriptions, Organization/WebSite JSON-LD descriptions. */
export function findIndependentOnHomepage(html: string): string[] {
  const hits: string[] = [];
  for (const t of elementTexts(html, 'title')) if (INDEPENDENT_RE.test(t)) hits.push(`homepage <title>: "${short(t)}"`);
  for (const t of elementTexts(html, 'h1')) if (INDEPENDENT_RE.test(t)) hits.push(`homepage <h1>: "${short(t)}"`);
  for (const m of metaDescriptions(html)) if (INDEPENDENT_RE.test(m.value)) hits.push(`homepage meta ${m.key}: "${short(m.value)}"`);
  for (const d of siteLdDescriptions(html)) if (INDEPENDENT_RE.test(d.value)) hits.push(`homepage JSON-LD ${d.type} description: "${short(d.value)}"`);
  return hits;
}

/** Checks the About / Methodology <title> and <h1>. */
export function findIndependentInPageTitles(html: string, label: string): string[] {
  const hits: string[] = [];
  for (const t of elementTexts(html, 'title')) if (INDEPENDENT_RE.test(t)) hits.push(`${label} <title>: "${short(t)}"`);
  for (const t of elementTexts(html, 'h1')) if (INDEPENDENT_RE.test(t)) hits.push(`${label} <h1>: "${short(t)}"`);
  return hits;
}

/** Checks the RSS channel <description> only (the part before the first <item>). */
export function findIndependentInRssChannel(xml: string): string[] {
  const firstItem = xml.search(/<item[\s>]/i);
  const channel = firstItem === -1 ? xml : xml.slice(0, firstItem);
  const hits: string[] = [];
  for (const m of channel.matchAll(/<description>([\s\S]*?)<\/description>/gi)) {
    const value = clean(m[1].replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/, '$1'));
    if (INDEPENDENT_RE.test(value)) hits.push(`RSS channel <description>: "${short(value)}"`);
  }
  return hits;
}

/** Pages whose <title> and <h1> are checked in addition to the homepage, About and Methodology (extension 7). */
const TITLE_PAGES: Array<[string, string]> = [
  ['terms/index.html', '/terms/'],
  ['privacy/index.html', '/privacy/'],
  ['affiliate-disclosure/index.html', '/affiliate-disclosure/'],
  ['not-financial-advice/index.html', '/not-financial-advice/'],
  ['contact/index.html', '/contact/'],
  // Extension 10: category hubs (including empty, noindexed hubs) and the 404 page.
  ...CATEGORIES.map((c): [string, string] => [`category/${c.slug}/index.html`, `/category/${c.slug}/`]),
  ['404.html', '/404.html'],
];

/** Pages whose body text is checked (extension 9). */
const BODY_PAGES: Array<[string, string]> = [
  ['about/index.html', '/about/'],
  ['privacy/index.html', '/privacy/'],
  ['affiliate-disclosure/index.html', '/affiliate-disclosure/'],
];

/**
 * Allowed third-party uses of "independent" in /methodology/ body:
 * third-party labs, auditors, studies, sources and measurement standards are allowed;
 * any self-description of ProofSift ("independent site", "independent reviews", "editorial independence", etc.) fails.
 */
const METHODOLOGY_THIRD_PARTY_INDEPENDENT_RE =
  /\b(?:primary,\s+independent,\s+binding|independent\s+(?:lab|labs|auditor|auditors|measurement|source|sources|proof|antivirus|stud(?:y|ies)|test(?:ing|s)?))\b/gi;

/** Inner HTML of the element carrying `class`, honouring nested elements of the same tag. */
function elementByClass(html: string, cls: string): string | null {
  const open = new RegExp(`<([a-z0-9]+)\\b[^>]*\\bclass\\s*=\\s*"[^"]*\\b${cls}\\b[^"]*"[^>]*>`, 'i').exec(html);
  if (!open) return null;
  const tag = open[1];
  const start = open.index + open[0].length;
  const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'gi');
  re.lastIndex = start;
  let depth = 1;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    depth += m[1] ? -1 : 1;
    if (depth === 0) return html.slice(start, m.index);
  }
  return html.slice(start);
}

const stripNonContent = (s: string) =>
  s.replace(/<script\b[\s\S]*?<\/script>/gi, ' ').replace(/<style\b[\s\S]*?<\/style>/gi, ' ');

/** Extension 9: About / Privacy body text = .legal-page content without its <h1> and without any draft notice. */
export function findIndependentInPageBody(html: string, label: string): string[] {
  let content = elementByClass(html, 'legal-page');
  if (content === null) {
    const main = /<main\b[^>]*>([\s\S]*?)<\/main>/i.exec(html);
    content = main ? main[1] : html;
  }
  content = stripNonContent(content)
    .replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi, ' ')
    .replace(/<p\b[^>]*\blegal-draft-notice\b[^>]*>[\s\S]*?<\/p>/gi, ' ');
  const text = clean(content);
  const hits: string[] = [];
  for (const sentence of text.split(/(?<=[.!?])\s+/)) {
    if (INDEPENDENT_RE.test(sentence)) hits.push(`${label} body: "${short(sentence.trim())}"`);
  }
  return hits;
}

/** Extension 12: /methodology/ body must not use "independent" outside third-party lab/auditor/source phrases. */
export function findIndependentInMethodologyBody(html: string, label = '/methodology/'): string[] {
  let content = elementByClass(html, 'legal-page');
  if (content === null) {
    const main = /<main\b[^>]*>([\s\S]*?)<\/main>/i.exec(html);
    content = main ? main[1] : html;
  }
  content = stripNonContent(content)
    .replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi, ' ')
    .replace(/<p\b[^>]*\blegal-draft-notice\b[^>]*>[\s\S]*?<\/p>/gi, ' ');
  const text = clean(content);
  const hits: string[] = [];
  for (const sentence of text.split(/(?<=[.!?])\s+/)) {
    const stripped = sentence.replace(METHODOLOGY_THIRD_PARTY_INDEPENDENT_RE, ' ');
    if (INDEPENDENT_RE.test(stripped)) hits.push(`${label} body: "${short(sentence.trim())}"`);
  }
  return hits;
}

/** Extension 8: the RSS channel <title> only (the part before the first <item>). */
export function findIndependentInRssChannelTitle(xml: string): string[] {
  const firstItem = xml.search(/<item[\s>]/i);
  const channel = firstItem === -1 ? xml : xml.slice(0, firstItem);
  const hits: string[] = [];
  for (const m of channel.matchAll(/<title>([\s\S]*?)<\/title>/gi)) {
    const value = clean(m[1].replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/, '$1'));
    if (INDEPENDENT_RE.test(value)) hits.push(`RSS channel <title>: "${short(value)}"`);
  }
  return hits;
}

/** Extension 11: phrases that claim or imply hands-on testing by the site. */
export const TESTING_CLAIM_RE = /we\s+tested|hands-on|reviewed\s+products/gi;

/** Visible text of a built page: body text, <title>, <h1>, meta/og/twitter descriptions. */
function visibleTexts(html: string): Array<{ key: string; value: string }> {
  const out: Array<{ key: string; value: string }> = [];
  for (const t of elementTexts(html, 'title')) out.push({ key: '<title>', value: t });
  for (const t of elementTexts(html, 'h1')) out.push({ key: '<h1>', value: t });
  for (const m of metaDescriptions(html)) out.push({ key: `meta ${m.key}`, value: m.value });
  const body = /<body\b[^>]*>([\s\S]*?)<\/body>/i.exec(html);
  const inner = stripNonContent(body ? body[1] : html)
    .replace(/<template\b[\s\S]*?<\/template>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ');
  // Tags become spaces, so text split across inline elements is still read as one phrase.
  out.push({ key: 'body', value: clean(inner) });
  return out;
}

/** Extension 11: testing-claim phrases in the visible text of one non-article page. */
export function findTestingClaims(html: string, label: string): string[] {
  const hits: string[] = [];
  for (const { key, value } of visibleTexts(html)) {
    for (const m of value.matchAll(TESTING_CLAIM_RE)) {
      const at = m.index ?? 0;
      hits.push(`${label} ${key}: "${m[0]}" in "...${short(value.slice(Math.max(0, at - 60), at + m[0].length + 60))}..."`);
    }
  }
  return hits;
}

/** Extension 11 over the built output: every HTML page outside /articles/. */
export function checkBuiltOutputForTestingClaims(outDir: string): string[] {
  const errors: string[] = [];
  for (const file of htmlFiles(outDir)) {
    const rel = '/' + relative(outDir, file).split('\\').join('/');
    if (rel.startsWith('/articles/')) continue;
    errors.push(...findTestingClaims(readFileSync(file, 'utf8'), rel));
  }
  return errors;
}

/** Scans the built output directory. Returns error lines (empty = ok). */
export function checkBuiltOutputForIndependent(outDir: string): string[] {
  const errors: string[] = checkSiteConfig();
  const read = (rel: string) => (existsSync(join(outDir, rel)) ? readFileSync(join(outDir, rel), 'utf8') : null);
  const home = read('index.html');
  if (home !== null) errors.push(...findIndependentOnHomepage(home));
  for (const [rel, label] of [['about/index.html', '/about/'], ['methodology/index.html', '/methodology/']] as const) {
    const html = read(rel);
    if (html !== null) errors.push(...findIndependentInPageTitles(html, label));
  }
  for (const file of htmlFiles(outDir)) {
    const rel = '/' + relative(outDir, file);
    if (rel === '/index.html' || rel.startsWith('/articles/')) continue;
    for (const m of metaDescriptions(readFileSync(file, 'utf8'))) {
      if (INDEPENDENT_RE.test(m.value)) errors.push(`${rel}: meta ${m.key}: "${short(m.value)}"`);
    }
  }
  for (const [rel, label] of TITLE_PAGES) {
    const html = read(rel);
    if (html !== null) errors.push(...findIndependentInPageTitles(html, label));
  }
  for (const [rel, label] of BODY_PAGES) {
    const html = read(rel);
    if (html !== null) errors.push(...findIndependentInPageBody(html, label));
  }
  const methHtml = read('methodology/index.html');
  if (methHtml !== null) errors.push(...findIndependentInMethodologyBody(methHtml, '/methodology/'));
  const rss = read('rss.xml');
  if (rss !== null) {
    errors.push(...findIndependentInRssChannel(rss));
    errors.push(...findIndependentInRssChannelTitle(rss));
  }
  return errors;
}

/** Astro integration: post-build scan. Makes the build fail on "independent" in site-level self-descriptions. */
export function independentGuardIntegration() {
  return {
    name: 'proofsift-independent-guard',
    hooks: {
      'astro:build:done': ({ dir }: { dir: URL }) => {
        const errors = checkBuiltOutputForIndependent(fileURLToPath(dir));
        const claims = checkBuiltOutputForTestingClaims(fileURLToPath(dir));
        if (claims.length) {
          throw new Error(
            `[independent-guard] testing-claim wording ("we tested", "hands-on", "reviewed products") found on a non-article page:\n  ` +
              claims.join('\n  '),
          );
        }
        if (errors.length) {
          throw new Error(
            `[independent-guard] "independent" found in a site-level self-description (site config, homepage title/H1/meta, Organization/WebSite JSON-LD, RSS channel description/title, About/Methodology title, legal/contact/category/404 title/H1, About/Privacy body):\n  ` +
              errors.join('\n  '),
          );
        }
      },
    },
  };
}
