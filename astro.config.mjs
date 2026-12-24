// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/site.config.ts';
import { sitemapExcludedRoutes } from './src/lib/legal-disk.ts';
import { satteri } from '@astrojs/markdown-satteri';
import { affiliatePlugin } from './src/plugins/satteri-affiliate.mjs';
import { tablesPlugin } from './src/plugins/satteri-tables.mjs';
import { assertUniqueArticleSlugs } from './src/lib/article-slugs.ts';
import { emptyHubRoutes } from './src/lib/empty-hubs.ts';
import { assertArticleDisclosurePagesShipped } from './src/lib/article-guards.ts';
import { readPageStatuses, shippedRoutes } from './src/lib/legal-disk.ts';
import { assertNoMarkersInPublishedSources, markerGuardIntegration } from './src/lib/marker-guard.ts';
import { assertNoBodyH1OrBylineInPublishedArticles } from './src/lib/body-heading-guard.ts';
import { teamNameGuardIntegration } from './src/lib/team-name-guard.ts';
import { independentGuardIntegration } from './src/lib/independent-guard.ts';
import { assertNoPlaceholdersInSources, placeholderGuardIntegration } from './src/lib/placeholder-guard.ts';
import { articleLastmods } from './src/lib/sitemap-lastmod.ts';
import { affiliateHtmlGuardIntegration } from './src/lib/affiliate-html-guard.ts';

const draftLegalPaths = sitemapExcludedRoutes();
assertUniqueArticleSlugs();
assertArticleDisclosurePagesShipped();
assertNoMarkersInPublishedSources();
assertNoPlaceholdersInSources();
assertNoBodyH1OrBylineInPublishedArticles();

export default defineConfig({
  site: SITE.siteUrl,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Keep CSS as external files so the CSP can stay `style-src 'self'` (no 'unsafe-inline').
    inlineStylesheets: 'never',
  },
  markdown: {
    processor: satteri({ hastPlugins: [affiliatePlugin({ ...SITE.affiliate, shippedRoutes: [...shippedRoutes(readPageStatuses())] }), tablesPlugin()] }),
  },
  integrations: [
    markerGuardIntegration(),
    teamNameGuardIntegration(),
    independentGuardIntegration(),
    placeholderGuardIntegration(),
    affiliateHtmlGuardIntegration(),
    sitemap({
      filter: (page) =>
        !draftLegalPaths.some((p) => page.endsWith(p)) && !emptyHubRoutes().some((p) => page.endsWith(p)),
      // <lastmod> only for article pages, from frontmatter updated ?? date (YYYY-MM-DD). Other pages have no date.
      serialize: (item) => {
        const lastmod = articleLastmods().get(new URL(item.url).pathname);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
});
