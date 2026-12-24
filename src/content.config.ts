import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_NAMES, MARKETS_CATEGORY } from './site.config';

/**
 * Article frontmatter fields removed on 2026-12-10 while the site is research-only.
 * z.object() strips unknown keys silently, so these are checked on the raw frontmatter first
 * and fail the build with a message that names the field.
 */
const REMOVED_FIELDS: Record<string, string> = {
  testingNotes:
    'Frontmatter field `testingNotes` was removed on 2026-12-10 (site is research-only; the badge no longer shows testing notes). Delete it.',
  review:
    'Frontmatter field `review` was removed on 2026-12-10 (no Review JSON-LD while the site is research-only). Delete the block. See README "Removed: Review / Product structured data" to restore it from git history.',
};

const HANDS_ON_REMOVED =
  '`testing: hands-on` was removed on 2026-12-10: the site is research-only. Use `testing: research-based` or `none` (or omit it).';

function rejectRemovedFields(value: unknown, ctx: z.RefinementCtx): unknown {
  if (value && typeof value === 'object') {
    for (const [key, message] of Object.entries(REMOVED_FIELDS)) {
      if (Object.prototype.hasOwnProperty.call(value, key)) {
        ctx.addIssue({ code: 'custom', path: [key], message });
      }
    }
    // Checked here as well as in the `testing` enum: zod skips the inner schema once the preprocess
    // reports an issue, so otherwise `testing: hands-on` would be hidden behind a `review`/`testingNotes` error.
    if ((value as Record<string, unknown>).testing === 'hands-on') {
      ctx.addIssue({ code: 'custom', path: ['testing'], message: HANDS_ON_REMOVED });
    }
  }
  return value;
}

const articles = defineCollection({
  // Only src/content/articles is ever built.
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.preprocess(rejectRemovedFields, z.object({
    title: z.string().min(10).max(110),
    /** Optional shorter title for <title>, og:title and twitter:title only. H1, breadcrumbs, cards, RSS and JSON-LD headline keep `title`. */
    seoTitle: z.string().trim().min(10).max(110).optional(),
    description: z.string().min(50).max(170),
    author: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(CATEGORY_NAMES),
    /** true => top-of-article disclosure + inline notice above every affiliate link. */
    affiliateDisclosure: z.boolean(),
    /** Optional: drafts are excluded from every page, feed and sitemap. */
    draft: z.boolean().default(false),
    /** Per-article personal-interest statement (Markets & Geopolitics). Required for published articles in that category. */
    personalInterest: z.string().trim().min(1).optional(),
    /** Optional URL override: article URL becomes /articles/<slug>/. If omitted, the file name is used. */
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'slug must be lowercase letters, digits and single hyphens').optional(),
    /** Optional internal SEO note (target search query). Never rendered. */
    target_query: z.string().optional(),
    /** Content label (content-map): none | research-based. Drives the visible "How this was made" badge ("Research-based").
     *  The site is research-only: `testing: hands-on`, `testingNotes` and the `review` block were removed on 2026-12-10
     *  and fail the build with a message naming the field (see REMOVED_FIELDS and the README). */
    testing: z.enum(['none', 'research-based'], {
      error: (issue) =>
        issue.input === 'hands-on' ? HANDS_ON_REMOVED : undefined,
    }).optional(),
    /** Date the facts (or prices/policies) in the article were last checked. Shown as "Last checked: <date>" by default,
     *  or "Prices and policies last checked: <date>" when `checkedScope: prices` (see `checkedScope`).
     *  Required for published articles with affiliateDisclosure: true. Must be >= `date` and not in the future. */
    lastChecked: z.coerce.date().optional(),
    /** Optional. Label used for the `lastChecked` line: `prices` => "Prices and policies last checked";
     *  `facts` or unset => "Last checked". Only affects the label; ignored when `lastChecked` is not set. */
    checkedScope: z.enum(['prices', 'facts']).optional(),
  })
  .superRefine((d, ctx) => {
    if (d.category === MARKETS_CATEGORY && !d.draft && !d.personalInterest) {
      ctx.addIssue({
        code: 'custom',
        path: ['personalInterest'],
        message:
          'Published "Markets & Geopolitics" articles must set `personalInterest` (choose one of the approved personal-interest statements). Or set draft: true.',
      });
    }
    if (!d.draft && d.affiliateDisclosure && !d.lastChecked) {
      ctx.addIssue({
        code: 'custom',
        path: ['lastChecked'],
        message: 'Published articles with affiliateDisclosure: true must set `lastChecked` (date prices/policies were last checked).',
      });
    }
    if (d.lastChecked) {
      const day = (x: Date) => x.toISOString().slice(0, 10);
      if (day(d.lastChecked) < day(d.date)) {
        ctx.addIssue({ code: 'custom', path: ['lastChecked'], message: `lastChecked (${day(d.lastChecked)}) is before the published date (${day(d.date)}).` });
      }
      // Build day in UTC (compared by calendar day), so `lastChecked` set to today's UTC date passes.
      const today = new Date().toISOString().slice(0, 10);
      if (day(d.lastChecked) > today) {
        ctx.addIssue({ code: 'custom', path: ['lastChecked'], message: `lastChecked (${day(d.lastChecked)}) is in the future (today is ${today}).` });
      }
    }
  })),
});

/**
 * Pages in src/legal: legal pages (kind: legal), content pages (kind: content: about, methodology)
 * and the interim privacy notice (privacy-interim.md). Shipping rules: src/lib/legal-disk.ts.
 */
const legal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/legal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    kind: z.enum(['legal', 'content']).optional(),
    /** kind: legal -> page ships only when true. */
    legalReviewed: z.boolean().default(false),
    /** kind: content -> ships, but while true: noindex + out of sitemap + draft notice. */
    draft: z.boolean().default(true),
    /** privacy-interim.md only: ships at /privacy/ when true (unless the reviewed privacy policy is live). */
    ready: z.boolean().default(false),
    /** privacy-interim.md only: set false to make the interim notice noindex. */
    indexable: z.boolean().default(true),
    /** Optional custom text for the visible draft notice. */
    draftNotice: z.string().optional(),
  }),
});

export const collections = { articles, legal };
