/**
 * Single source of truth for site-wide settings.
 * Change brand / siteUrl here and every page, feed, sitemap, robots.txt and JSON-LD follows.
 */

export const SITE = {
  brand: 'ProofSift',
  /** Production origin (no trailing slash). Domain purchase not yet confirmed. Also used by astro.config.mjs. */
  siteUrl: 'https://proofsift.com',
  tagline: 'Research-based cybersecurity guides',
  description:
    'Research-based guides to VPNs, password managers, privacy tools, security keys and cybersecurity learning, with the sources linked so you can check them.',
  language: 'en',
  contactEmail: 'hello@proofsift.com',
  /** Byline / author credit for every article (site-wide rule: no personal names). Used in the byline and Article JSON-LD. */
  editorialByline: 'ProofSift Research',
  /** Default social share image (1200x630) in /public. */
  defaultOgImage: '/og-default.png',

  /**
   * Newsletter: provider not chosen yet. Leave actionUrl empty: then the newsletter is not rendered at all (no forms while the interim privacy notice is live).
   * When a provider is chosen: set actionUrl (+ field name if different), and add the
   * provider origin to `form-action` in public/_headers.
   */
  newsletter: {
    actionUrl: '',
    method: 'post' as 'post' | 'get',
    emailFieldName: 'email',
  },

  /**
   * Affiliate links: in Markdown, mark a link with the `#affiliate` suffix, e.g.
   *   [Try ExampleVPN](https://vendor.example/?ref=abc#affiliate)
   * or list vendor hostnames here so every link to them is treated as affiliate.
   * The build fails if an article contains affiliate links but affiliateDisclosure is not true.
   */
  affiliate: {
    marker: '#affiliate',
    hosts: [] as string[],
    inlineText:
      'Affiliate disclosure: the link(s) below are affiliate links. We may earn a commission if you buy through them, at no extra cost to you.',
  },

  /**
   * Analytics: Cloudflare Web Analytics ONLY (no GA4).
   * Leave cfBeaconToken empty => no analytics script is rendered at all.
   * Set it to the site token from the Cloudflare dashboard to add the standard beacon
   * (https://static.cloudflareinsights.com/beacon.min.js). The CSP in public/_headers already
   * allows that beacon. Do NOT also enable auto-injection in the Pages dashboard (double beacon).
   */
  analytics: {
    cfBeaconToken: 'fa335da07fb2466483ddcdde327aa7d1',
  },
} as const;

export interface Category {
  name: string;
  slug: string;
  description: string;
}

/** The only valid values for `category` in article frontmatter. */
export const CATEGORIES = [
  { name: 'VPN', slug: 'vpn', description: 'VPN comparisons and how-tos: what they protect, what they do not.' },
  { name: 'Password Managers', slug: 'password-managers', description: 'Password manager comparisons and guides, from passkeys to business plans.' },
  { name: 'Privacy & Data Removal', slug: 'privacy-data-removal', description: 'Reduce your data footprint: data-broker removal, identity protection and privacy tools.' },
  { name: 'Security Keys', slug: 'security-keys', description: 'Hardware security keys, FIDO2 and passkeys explained and compared.' },
  { name: 'Learning/Certs', slug: 'learning-certs', description: 'Courses, labs and certifications for people learning cybersecurity.' },
  { name: 'Antivirus & Endpoint', slug: 'antivirus', description: 'Antivirus and endpoint security for home and small business: third-party lab results, features and limits.' },
  { name: 'Markets & Geopolitics', slug: 'markets-geopolitics', description: 'Cybersecurity through a markets and geopolitical lens. Informational only, not investment advice.' },
] as const satisfies readonly Category[];

export type CategoryName = (typeof CATEGORIES)[number]['name'];
export const CATEGORY_NAMES = CATEGORIES.map((c) => c.name) as [CategoryName, ...CategoryName[]];

/** Category shown with the Markets disclaimer. */
export const MARKETS_CATEGORY: CategoryName = 'Markets & Geopolitics';

export const MARKETS_DISCLAIMER = {
  notAdvice:
    'This article is for general information and education only. It is not personalised investment, financial, legal or tax advice, and it is not a recommendation or solicitation to buy or sell any security. Markets carry risk, including loss of capital; do your own research or speak to a licensed adviser. It is not a substitute for advice that takes into account the data and special needs of each person. ProofSift and its authors are not licensed or registered to give investment advice by any securities regulator in any country, including the U.S. SEC.',
  // Site-wide default for the personal-interest line. Intentionally EMPTY: no default statement is shown.
  // Each Markets & Geopolitics article sets its own `personalInterest` in frontmatter (build fails otherwise).
  personalInterest: '',
} as const;

export const categoryBySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
export const categoryByName = (name: string) => CATEGORIES.find((c) => c.name === name)!;
export const categoryUrl = (name: string) => `/category/${categoryByName(name).slug}/`;
export const absoluteUrl = (path: string) => new URL(path, SITE.siteUrl).toString();
