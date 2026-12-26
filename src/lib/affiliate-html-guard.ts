import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Post-build affiliate & third-party script guard:
 *  (a) Every page with a rel="...sponsored..." link must render .aff-banner BEFORE the first sponsored link;
 *  (b) No sponsored link may carry "noreferrer";
 *  (c) No page with a sponsored link may still say "This page has no affiliate links" or "Affiliate links: None on this page";
 *      No built page anywhere may contain stale pre-launch lines ("no affiliate links today",
 *      "no affiliate links or programs today", "no affiliate relationships today", "None at the moment");
 *  (d) No Markets & Geopolitics page (/category/markets-geopolitics/ or article in that section) may contain
 *      rel="...sponsored..." or "#affiliate";
 *  (e) No third-party scripts (only /theme.js, /security-checklist.js and Cloudflare Web Analytics beacon) and no <iframe> tags.
 */

const SPONSORED_RE = /<a\b[^>]*\brel\s*=\s*"[^"]*\bsponsored\b[^"]*"[^>]*>/i;
const SPONSORED_NOREFERRER_RE = /<a\b[^>]*\brel\s*=\s*"[^"]*(?:\bsponsored\b[^"]*\bnoreferrer\b|\bnoreferrer\b[^"]*\bsponsored\b)[^"]*"[^>]*>/i;
const BANNER_RE = /<aside\b[^>]*\bclass\s*=\s*"[^"]*\baff-banner\b[^"]*"[^>]*>/i;

const STALE_SITEWIDE_PATTERNS: Array<{ label: string; re: RegExp }> = [
  { label: 'no affiliate links today', re: /no\s+affiliate\s+links\s+today/i },
  { label: 'no affiliate links or programs today', re: /no\s+affiliate\s+links\s+or\s+programs\s+today/i },
  { label: 'no affiliate relationships today', re: /no\s+affiliate\s+relationships\s+today/i },
  { label: 'None at the moment', re: /none\s+at\s+the\s+moment/i },
];

const STALE_AFFILIATE_PAGE_PATTERNS: Array<{ label: string; re: RegExp }> = [
  { label: 'This page has no affiliate links', re: /this\s+page\s+has\s+no\s+affiliate\s+links/i },
  { label: 'Affiliate links: None on this page', re: /affiliate\s+links:\s*none\s+on\s+this\s+page/i },
];

const ALLOWED_SCRIPT_SRCS = new Set([
  '/theme.js',
  '/security-checklist.js', // first-party client-side checklist logic for /tools/security-checklist/ (static file, served from 'self')
  'https://static.cloudflareinsights.com/beacon.min.js',
]);

function htmlFiles(dir: string, acc: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) htmlFiles(p, acc);
    else if (name.endsWith('.html')) acc.push(p);
  }
  return acc.sort();
}

const stripNonVisible = (html: string) =>
  html
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--([\s\S]*?)-->/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ');

export function checkAffiliateHtml(outDir: string): string[] {
  const errors: string[] = [];
  for (const file of htmlFiles(outDir)) {
    const rel = '/' + relative(outDir, file).split('\\').join('/');
    const html = readFileSync(file, 'utf8');
    const visible = stripNonVisible(html);

    const sponsoredMatch = SPONSORED_RE.exec(html);
    const hasSponsored = Boolean(sponsoredMatch);

    if (hasSponsored) {
      const bannerMatch = BANNER_RE.exec(html);
      if (!bannerMatch) {
        errors.push(`${rel}: contains rel="sponsored" link but is missing top .aff-banner disclosure`);
      } else if (bannerMatch.index > sponsoredMatch!.index) {
        errors.push(`${rel}: .aff-banner appears AFTER the first rel="sponsored" link`);
      }
      if (SPONSORED_NOREFERRER_RE.test(html)) {
        errors.push(`${rel}: sponsored affiliate link carries forbidden rel="noreferrer"`);
      }
      for (const { label, re } of STALE_AFFILIATE_PAGE_PATTERNS) {
        if (re.test(visible)) {
          errors.push(`${rel}: page with affiliate links still contains stale text "${label}"`);
        }
      }
    }

    for (const { label, re } of STALE_SITEWIDE_PATTERNS) {
      if (re.test(visible)) {
        errors.push(`${rel}: built page contains stale pre-launch text "${label}"`);
      }
    }

    const isMarkets =
      rel.startsWith('/category/markets-geopolitics/') ||
      /<meta\b[^>]*property="article:section"[^>]*content="Markets &amp; Geopolitics"/i.test(html);
    if (isMarkets && (hasSponsored || html.includes('#affiliate'))) {
      errors.push(`${rel}: Markets & Geopolitics page must not contain affiliate links or #affiliate`);
    }

    // No <iframe> anywhere
    if (/<iframe\b/i.test(html)) {
      errors.push(`${rel}: contains forbidden <iframe> element`);
    }

    // No unapproved <script src="...">
    for (const m of html.matchAll(/<script\b([^>]*)>/gi)) {
      const src = m[1].match(/\bsrc\s*=\s*"([^"]*)"/i)?.[1];
      if (src && !ALLOWED_SCRIPT_SRCS.has(src)) {
        errors.push(`${rel}: unapproved third-party script src="${src}"`);
      }
    }
  }
  return errors;
}

export function affiliateHtmlGuardIntegration() {
  return {
    name: 'proofsift-affiliate-html-guard',
    hooks: {
      'astro:build:done': ({ dir }: { dir: URL }) => {
        const errors = checkAffiliateHtml(fileURLToPath(dir));
        if (errors.length) {
          throw new Error(`[affiliate-html-guard] affiliate disclosure / script guard failed:\n  ` + errors.join('\n  '));
        }
      },
    },
  };
}
