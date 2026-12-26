/**
 * Satteri (Astro 7 default Markdown engine) HAST plugin for affiliate links.
 *
 * For every link in an article that is an affiliate link it:
 *  1. sets rel="sponsored nofollow noopener" + target="_blank" and strips the "#affiliate" marker,
 *  2. inside table body cells (<td> inside <table>), inserts a plain-text <span class="aff-mark">Affiliate link</span>
 *     immediately after the <a> (design rule D6). Header cells (<th>) get no marker: column
 *     headers are <th> already here, and body-row first cells that become <th scope="row"> are still <td>
 *     at this point, so satteri-tables.mjs removes the marker from those after promoting them,
 *  3. inserts an inline disclosure <aside> directly above the top-level block (paragraph, list, table...)
 *     containing the link (one notice per block, however many links it has); table notices get class
 *     "aff-table-note" and id "aff-note-N" so satteri-tables.mjs links aria-describedby to them.
 *     Exception: when the block directly above a table is an italic one-line "*Disclosure: ...*" paragraph,
 *     no boxed table notice is inserted (it would duplicate that line); instead that paragraph gets
 *     id "aff-note-N" so the table's aria-describedby still points at an affiliate disclosure,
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

  // The element directly above the table (skipping whitespace text), if it is a paragraph whose whole
  // content is one <em> starting with "Disclosure:" (a Markdown "*Disclosure: ...*" line).
  const precedingDisclosureLine = (block, ctx) => {
    const parent = ctx.parent(block);
    if (!parent || !Array.isArray(parent.children)) return null;
    const idx = ctx.indexOf(block);
    if (typeof idx !== 'number') return null;
    for (let i = idx - 1; i >= 0; i -= 1) {
      const sib = parent.children[i];
      if (sib && sib.type === 'text' && !sib.value.trim()) continue;
      if (!sib || sib.type !== 'element' || sib.tagName !== 'p') return null;
      const kids = (sib.children ?? []).filter((c) => !(c.type === 'text' && !c.value.trim()));
      if (kids.length !== 1 || kids[0].type !== 'element' || kids[0].tagName !== 'em') return null;
      return ctx.textContent(sib).trim().startsWith('Disclosure:') ? sib : null;
    }
    return null;
  };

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
          let inTd = false;
          let inTh = false;
          let block = node;
          for (let p = ctx.parent(block); p && p.type !== 'root'; p = ctx.parent(block)) {
            if (p.type === 'element' && p.tagName === 'td') inTd = true;
            if (p.type === 'element' && p.tagName === 'th') inTh = true;
            block = p;
          }
          const isTable = block.type === 'element' && block.tagName === 'table';
          // No "Affiliate link" marker inside <th> header cells (clean product headers); <td> cells keep it.
          if (inTd && !inTh && isTable) {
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
          if (isTable) {
            const line = precedingDisclosureLine(block, ctx);
            if (line) {
              // The italic "*Disclosure: ...*" line above the table is the table's disclosure; don't add a second boxed notice.
              ctx.setProperty(line, 'id', `aff-note-${++tableNoteCount}`);
              return;
            }
          }
          ctx.insertBefore(block, notice(isTable ? `aff-note-${++tableNoteCount}` : undefined));
        },
      },
    });
  };
}
