import { SITE, absoluteUrl } from '../site.config';

export type JsonLd = Record<string, unknown>;

export const organizationLd = (): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': absoluteUrl('/#organization'),
  name: SITE.brand,
  url: absoluteUrl('/'),
  logo: absoluteUrl('/favicon.svg'),
});

export const websiteLd = (): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': absoluteUrl('/#website'),
  name: SITE.brand,
  url: absoluteUrl('/'),
  description: SITE.description,
  inLanguage: SITE.language,
  publisher: { '@id': absoluteUrl('/#organization') },
});

export const breadcrumbLd = (items: { name: string; path: string }[]): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: absoluteUrl(it.path),
  })),
});

export const articleLd = (a: {
  title: string;
  description: string;
  path: string;
  author: string;
  published: Date;
  modified?: Date;
  section: string;
}): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: a.title,
  description: a.description,
  mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(a.path) },
  url: absoluteUrl(a.path),
  datePublished: a.published.toISOString(),
  dateModified: (a.modified ?? a.published).toISOString(),
  author: { '@type': 'Organization', name: SITE.editorialByline },
  // Inlined publisher: the Organization node with this @id exists only on the homepage, so a bare @id reference
  // on an article page would dangle. Same @id, name and url as the homepage Organization.
  publisher: {
    '@type': 'Organization',
    '@id': absoluteUrl('/#organization'),
    name: SITE.brand,
    url: absoluteUrl('/'),
    logo: { '@type': 'ImageObject', url: absoluteUrl(SITE.defaultOgImage), width: 1200, height: 630 },
  },
  articleSection: a.section,
  image: [absoluteUrl(SITE.defaultOgImage)],
  inLanguage: SITE.language,
});

/** Safe to embed in <script type="application/ld+json">. */
export const serializeLd = (data: JsonLd | JsonLd[]) =>
  JSON.stringify(data).replace(/</g, '\\u003c');
