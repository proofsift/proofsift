import { PAGE_DEFS } from './legal-routes';
import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE, MARKETS_DISCLAIMER } from '../site.config';

export type LegalPage = CollectionEntry<'legal'>;

export async function getLegalPages(): Promise<LegalPage[]> {
  const pages = await getCollection('legal');
  for (const p of pages) {
    if (!PAGE_DEFS[p.id]) throw new Error(`[legal] no route configured for src/legal/${p.id}.md (add it to PAGE_DEFS)`);
  }
  return pages;
}

export const legalPath = (p: LegalPage) => PAGE_DEFS[p.id].route;
export const isLegalDraft = (p: LegalPage) => p.data.legalReviewed !== true;

/** Paths of legal pages still in draft: noindex + excluded from sitemap. */
export async function getDraftLegalPaths(): Promise<string[]> {
  return (await getLegalPages()).filter(isLegalDraft).map(legalPath);
}

/**
 * Values for {{PLACEHOLDERS}} in legal-page drafts. Only known site-wide values are filled in;
 * everything else stays visible as {{NAME}} so it is obvious what is still open.
 */
export const LEGAL_PLACEHOLDER_VALUES: Record<string, string> = {
  BRAND: SITE.brand,
  DOMAIN: new URL(SITE.siteUrl).host,
  CONTACT_EMAIL: SITE.contactEmail,
};

export function fillPlaceholders(text: string): string {
  return text.replace(/\{\{([A-Z_]+)\}\}/g, (m, key) => LEGAL_PLACEHOLDER_VALUES[key] ?? m);
}

export const findPlaceholders = (text: string): string[] =>
  [...new Set([...text.matchAll(/\{\{([A-Z_]+)\}\}/g)].map((m) => m[1]))].sort();

export { MARKETS_DISCLAIMER };



