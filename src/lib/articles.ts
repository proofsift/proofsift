import { getCollection, type CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'articles'>;

/** Published articles only (drafts excluded everywhere), newest first. */
export async function getPublishedArticles(): Promise<Article[]> {
  const all = await getCollection('articles', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** URL slug: frontmatter `slug` if set, otherwise the file name (entry id). */
export const articleSlug = (a: Article) => a.data.slug ?? a.id;
export const articleUrl = (a: Article) => `/articles/${articleSlug(a)}/`;

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
