import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { readPageStatuses, shippedRoutes } from './legal-disk';
import { readArticleAffiliateInfo } from './affiliate-links';

/**
 * Build guard: a PUBLISHED (draft: false) article may not depend on a disclosure page that isn't shipped,
 * and affiliate rules are enforced at build time:
 *  (a) affiliateDisclosure: true OR an article that really contains affiliate links requires /affiliate-disclosure/
 *      (links are detected from the Markdown, see src/lib/affiliate-links.ts)
 *  (b) category "Markets & Geopolitics" requires /not-financial-advice/ and must NEVER contain affiliate links
 *      or set affiliateDisclosure: true
 *  (c) a published article that really contains affiliate links requires `lastChecked`
 *      (the schema enforces the same for affiliateDisclosure: true)
 *  (d) a published article with `affiliateDisclosure: true` MUST contain at least one affiliate link
 *      (drafts still warn only).
 */
export function assertArticleDisclosurePagesShipped(dir = 'src/content/articles'): void {
  const shipped = shippedRoutes(readPageStatuses());
  const errors: string[] = [];
  const infos = readArticleAffiliateInfo(dir);
  const infoByFile = new Map(infos.map((a) => [a.file, a]));
  const linksByFile = new Map(infos.map((a) => [a.file, a.affiliateLinks > 0]));
  for (const file of readdirSync(dir)) {
    if (!file.endsWith('.md') || file.startsWith('_')) continue;
    const fm = readFileSync(join(dir, file), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
    const info = infoByFile.get(file);
    const isDraft = /^draft:\s*true\s*$/m.test(fm);
    const hasLinks = linksByFile.get(file) ?? false;
    const flag = /^affiliateDisclosure:\s*true\s*$/m.test(fm);
    const isMarkets = /^category:\s*["']?Markets & Geopolitics["']?\s*$/m.test(fm);

    if (isMarkets && (hasLinks || flag)) {
      errors.push(`${file}: Markets & Geopolitics articles must stay affiliate-free (found ${hasLinks ? 'affiliate link(s)' : 'affiliateDisclosure: true'}).`);
    }
    if (info?.flag && info.affiliateLinks === 0) {
      if (isDraft) {
        console.warn(
          `[affiliate] warning: ${file} (draft) sets affiliateDisclosure: true but has no affiliate links; no disclosure banner is shown.`,
        );
      } else {
        errors.push(`${file}: published article sets affiliateDisclosure: true but contains no affiliate links.`);
      }
    }
    if (isDraft) continue;
    if ((flag || hasLinks) && !shipped.has('/affiliate-disclosure/')) {
      errors.push(`${file}: ${hasLinks ? 'published article contains affiliate links' : 'affiliateDisclosure: true'} but /affiliate-disclosure/ is not shipped (set legalReviewed: true in src/legal/affiliate-disclosure.md).`);
    }
    if (hasLinks && !/^lastChecked:\s*\S/m.test(fm)) {
      errors.push(`${file}: published article contains affiliate links but has no lastChecked (date prices/policies were last checked).`);
    }
    if (isMarkets && !shipped.has('/not-financial-advice/')) {
      errors.push(`${file}: published Markets & Geopolitics article but /not-financial-advice/ is not shipped (set legalReviewed: true in src/legal/not-financial-advice.md).`);
    }
  }
  if (errors.length) throw new Error('[articles] ' + errors.join('\n'));
}
