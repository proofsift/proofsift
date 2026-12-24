import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { markdownToMdast } from 'satteri';
import { SITE } from '../site.config.ts';

/**
 * Detects affiliate links in Markdown at build time, the same way the Satteri plugin
 * (src/plugins/satteri-affiliate.mjs) does on the rendered tree:
 *   - a Markdown link / reference link whose URL ends in the `#affiliate` marker, or
 *   - whose hostname is (or is a subdomain of) one of SITE.affiliate.hosts.
 * Links inside code blocks / inline code are not links and are not counted. Raw HTML anchors
 * (<a href="...#affiliate">) are not counted either, because the plugin does not process them.
 *
 * Used by the article template (top banner), the footer note and the build guards, so every
 * "this page/site has affiliate links" claim is based on links that are really on the page.
 */
const marker: string = SITE.affiliate.marker;
const hosts: readonly string[] = SITE.affiliate.hosts;

export function isAffiliateHref(href: unknown): boolean {
  if (typeof href !== 'string') return false;
  if (href.endsWith(marker)) return true;
  try {
    const host = new URL(href).hostname.toLowerCase();
    return hosts.some((h) => host === h.toLowerCase() || host.endsWith('.' + h.toLowerCase()));
  } catch {
    return false;
  }
}

interface MdNode {
  type: string;
  url?: string;
  identifier?: string;
  children?: MdNode[];
}

/** Number of affiliate links in a Markdown body (frontmatter already stripped). */
export function countAffiliateLinks(markdown: string): number {
  if (!markdown) return 0;
  // Fast path: nothing that could be an affiliate link.
  if (!markdown.includes(marker) && hosts.length === 0) return 0;
  const tree = markdownToMdast(markdown, { features: { gfm: true } }) as unknown as MdNode;
  const definitions = new Map<string, string>();
  const collect = (n: MdNode) => {
    if (n.type === 'definition' && n.identifier && typeof n.url === 'string') definitions.set(n.identifier, n.url);
    n.children?.forEach(collect);
  };
  collect(tree);
  let count = 0;
  const walk = (n: MdNode) => {
    if (n.type === 'link' && isAffiliateHref(n.url)) count++;
    if (n.type === 'linkReference' && n.identifier && isAffiliateHref(definitions.get(n.identifier))) count++;
    n.children?.forEach(walk);
  };
  walk(tree);
  return count;
}

export interface ArticleAffiliateInfo {
  file: string;
  draft: boolean;
  flag: boolean;
  affiliateLinks: number;
}

const splitFrontmatter = (s: string): [string, string] => {
  const m = s.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  return m ? [m[1], s.slice(m[0].length)] : ['', s];
};

/** Reads every article file from disk (safe from astro.config.mjs and .astro templates). */
export function readArticleAffiliateInfo(dir = 'src/content/articles'): ArticleAffiliateInfo[] {
  const out: ArticleAffiliateInfo[] = [];
  for (const file of readdirSync(dir).sort()) {
    if (!file.endsWith('.md') || file.startsWith('_')) continue;
    const [fm, body] = splitFrontmatter(readFileSync(join(dir, file), 'utf8'));
    out.push({
      file,
      draft: /^draft:\s*(true|"true"|'true')\s*$/m.test(fm),
      flag: /^affiliateDisclosure:\s*(true|"true"|'true')\s*$/m.test(fm),
      affiliateLinks: countAffiliateLinks(body),
    });
  }
  return out;
}

/** True if at least one PUBLISHED article contains an affiliate link. */
export function siteHasAffiliateLinks(dir = 'src/content/articles'): boolean {
  return readArticleAffiliateInfo(dir).some((a) => !a.draft && a.affiliateLinks > 0);
}
