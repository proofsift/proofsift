/**
 * Page registry for src/legal/*.md. Safe to import from astro.config.mjs (no astro:content).
 *
 * kind: legal    -> ships ONLY when legalReviewed: true (otherwise not built at all)
 * kind: content  -> always ships; while draft: true it is noindex + out of the sitemap + shows a draft notice
 * privacy-interim.md -> interim privacy notice for /privacy/; ships when ready: true
 *                   (legal-reviewed privacy-policy.md takes precedence; enabling both fails the build)
 */
export type PageKind = 'legal' | 'content' | 'interim';

export interface PageDef {
  route: string;
  kind: PageKind;
}

export const PAGE_DEFS: Record<string, PageDef> = {
  'privacy-policy': { route: '/privacy/', kind: 'legal' },
  'privacy-interim': { route: '/privacy/', kind: 'interim' },
  'terms-of-use': { route: '/terms/', kind: 'legal' },
  'affiliate-disclosure': { route: '/affiliate-disclosure/', kind: 'legal' },
  'not-financial-advice': { route: '/not-financial-advice/', kind: 'legal' },
  methodology: { route: '/methodology/', kind: 'content' },
  about: { route: '/about/', kind: 'content' },
};
