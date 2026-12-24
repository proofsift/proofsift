import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PAGE_DEFS, type PageKind } from './legal-routes';

export interface PageStatus {
  id: string;
  route: string;
  kind: PageKind;
  /** Built into the output at all. */
  shipped: boolean;
  /** Shipped but noindex + excluded from sitemap + draft notice. */
  noindex: boolean;
}

const flag = (fm: string, key: string): boolean | undefined => {
  const m = fm.match(new RegExp(`^${key}:\\s*(true|false)\\s*$`, 'm'));
  return m ? m[1] === 'true' : undefined;
};

/** Reads frontmatter flags of every src/legal/*.md and decides what ships. Throws on invalid combinations. */
export function readPageStatuses(dir = 'src/legal'): PageStatus[] {
  const raw: Record<string, { fm: string }> = {};
  for (const file of readdirSync(dir)) {
    if (!file.endsWith('.md')) continue;
    const id = file.replace(/\.md$/, '');
    if (!PAGE_DEFS[id]) throw new Error(`[pages] no route configured for ${dir}/${file} (add it to PAGE_DEFS in src/lib/legal-routes.ts)`);
    const fm = readFileSync(join(dir, file), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
    raw[id] = { fm };
  }

  const privacyReviewed = raw['privacy-policy'] ? flag(raw['privacy-policy'].fm, 'legalReviewed') === true : false;
  const interimReady = raw['privacy-interim'] ? flag(raw['privacy-interim'].fm, 'ready') === true : false;
  if (privacyReviewed && interimReady) {
    throw new Error(
      '[pages] Both privacy-policy.md (legalReviewed: true) and privacy-interim.md (ready: true) are enabled for /privacy/. Disable one.',
    );
  }

  const out: PageStatus[] = [];
  for (const [id, { fm }] of Object.entries(raw)) {
    const def = PAGE_DEFS[id];
    const declaredKind = fm.match(/^kind:\s*(\w+)\s*$/m)?.[1];
    if (declaredKind && declaredKind !== def.kind) {
      throw new Error(`[pages] ${dir}/${id}.md declares kind: ${declaredKind} but the registry says ${def.kind}.`);
    }
    let shipped = false;
    let noindex = false;
    if (def.kind === 'legal') {
      shipped = flag(fm, 'legalReviewed') === true;
    } else if (def.kind === 'content') {
      shipped = true;
      noindex = flag(fm, 'draft') !== false; // default: draft
    } else {
      // interim privacy
      shipped = interimReady && !privacyReviewed;
      noindex = shipped && flag(fm, 'indexable') === false;
    }
    out.push({ id, route: def.route, kind: def.kind, shipped, noindex });
  }
  return out;
}

/** Routes that are built. */
export const shippedRoutes = (s = readPageStatuses()) => new Set(s.filter((p) => p.shipped).map((p) => p.route));
/** Routes that are built but must not be indexed / listed in the sitemap. */
export const noindexRoutes = (s = readPageStatuses()) => s.filter((p) => p.shipped && p.noindex).map((p) => p.route);
/** All routes that must not appear in the sitemap (unshipped + noindex). */
export const sitemapExcludedRoutes = (s = readPageStatuses()) =>
  [...new Set(s.filter((p) => !p.shipped || p.noindex).map((p) => p.route))].filter(
    (r) => !s.some((p) => p.route === r && p.shipped && !p.noindex),
  );
