import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPublishedArticles, articleUrl } from '../lib/articles';
import { SITE } from '../site.config';

export async function GET(context: APIContext) {
  const articles = await getPublishedArticles();
  return rss({
    title: SITE.brand,
    description: SITE.description,
    site: context.site ?? SITE.siteUrl,
    items: articles.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      pubDate: a.data.date,
      link: articleUrl(a),
      categories: [a.data.category],
    })),
    customData: `<language>${SITE.language}</language>`,
  });
}
