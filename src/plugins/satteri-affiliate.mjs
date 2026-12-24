/**
 * Satteri (Astro 7 default Markdown engine) HAST plugin for affiliate links.
 *
 * For every link in an article that is an affiliate link it:
 *  1. sets rel="sponsored nofollow noopener" + target="_blank" and strips the "#affiliate" marker,
 *  2. inside table cells (<td>/<th> inside <table>), inserts a plain-text <span class="aff-mark">Affiliate link</span>
 *     immediately after the <a> (design rule D6),
 *  3. inserts an inline disclosure <aside> directly above the top-level block (paragraph, list, table...)
 *     containing the link (one notice per block, however many links it has); table notices get class
 *     "aff-table-note" and id "aff-note-N" so satteri-tables.mjs links aria-describedby to them,
 *  4. fails the build if the article has affiliate links but frontmatter `affiliateDisclosure` is not true.
 *
 * Works for plain .md files: no MDX and no client JS.
 * Affiliate link = href ending in the marker, or whose hostname matches `hosts`.
 */
import { defineHastPlugin } from 'satteri';

export function affiliatePlugin(options = {}) {
  const marker = options.marker ?? '#affiliate';
  const hosts = (options.hosts ?? []).map((h) => h.toLowerCase());
  const text = options.inlineText ?? 'Affiliate disclosure: the link(s) below are affiliate links.';

  const isAffiliate = (href) => {
    if (typeof href !== 'string') return false;
    if (href.endsWith(marker)) return true;
    try {
      const host = new URL(href).hostname.toLowerCase();
      return hosts.some((h) => host === h || host.endsWith('.' + h));
    } catch {
      return false;
    }
  };

  const shipped = new Set(options.shippedRoutes ?? []);
  const disclosureShipped = shipped.has('/affiliate-disclosure/');
  const gated = new Set(['/privacy/', '/terms/', '/affiliate-disclosure/', '/not-financial-advice/', '/about/', '/methodology/']);

  const notice = (tableNoteId) => ({
    type: 'element',
    tagName: 'aside',
    properties: tableNoteId
      ? { className: ['aff-inline', 'aff-table-note'], role: 'note', dataAffiliateNotice: '', id: tableNoteId }
      : { className: ['aff-inline'], role: 'note', dataAffiliateNotice: '' },
    children: disclosureShipped
      ? [
          { type: 'text', value: text + ' ' },
          {
            type: 'element',
            tagName: 'a',
            properties: { href: '/affiliate-disclosure/' },
            children: [{ type: 'text', value: 'How we make money' }],
          },
        ]
      : [{ type: 'text', value: text }],
  });

  // Factory: called once per document so per-document state is fresh.
  return () => {
    const doneBlocks = new Set();
    let tableNoteCount = 0;
    return defineHastPlugin({
      name: 'affiliate-links',
      element: {
        filter: ['a'],
        visit(node, ctx) {
          const href = node.properties?.href;
          if (typeof href === 'string' && href.startsWith('/') && !href.startsWith('//')) {
            const path = href.split(/[#?]/)[0];
            const norm = path.endsWith('/') ? path : path + '/';
            if (gated.has(norm) && !shipped.has(norm)) {
              // target page not shipped: keep the link text, drop the link
              ctx.replaceNode(node, node.children ?? []);
              return;
            }
          }
          if (!isAffiliate(href)) return;

          const fm = ctx.data?.astro?.frontmatter;
          if (fm && fm.affiliateDisclosure !== true) {
            throw new Error(
              `[affiliate] ${ctx.fileURL?.pathname ?? 'article'} has an affiliate link (${href}) but frontmatter "affiliateDisclosure" is not true.`,
            );
          }

          const clean = String(href).endsWith(marker) ? String(href).slice(0, -marker.length) : String(href);
          ctx.setProperty(node, 'href', clean);
          ctx.setProperty(node, 'rel', ['sponsored', 'nofollow', 'noopener']);
          ctx.setProperty(node, 'target', '_blank');

          // climb to the top-level block (direct child of root), tracking whether we are inside a table cell
          let inTableCell = false;
          let block = node;
          for (let p = ctx.parent(block); p && p.type !== 'root'; p = ctx.parent(block)) {
            if (p.type === 'element' && (p.tagName === 'td' || p.tagName === 'th')) inTableCell = true;
            block = p;
          }
          const isTable = block.type === 'element' && block.tagName === 'table';
          if (inTableCell && isTable) {
            ctx.insertAfter(node, [
              { type: 'text', value: ' ' },
              {
                type: 'element',
                tagName: 'span',
                properties: { className: ['aff-mark'] },
                children: [{ type: 'text', value: 'Affiliate link' }],
              },
            ]);
          }

          if (doneBlocks.has(block)) return;
          doneBlocks.add(block);
          ctx.insertBefore(block, notice(isTable ? `aff-note-${++tableNoteCount}` : undefined));
        },
      },
    });
  };
}
