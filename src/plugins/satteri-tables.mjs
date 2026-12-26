/**
 * Satteri (Astro Markdown engine) HAST plugin: accessible, scrollable data tables (design item 1.2).
 * Build time only, zero client JS.
 *
 * For every <table> in an article it:
 *  1. wraps the table in
 *       <div class="table-wrap" role="region" aria-label="Table: <nearest preceding heading>" tabindex="0">
 *     so the horizontal scroll container is named and reachable by keyboard (WCAG 2.1.1; axe scrollable-region-focusable);
 *  2. leaves the <table> a real table (CSS no longer sets display:block on it);
 *  3. adds scope="col" to <thead> header cells and turns a body-row's first <td> into <th scope="row">
 *     when the whole first column is row labels (never when the header cell is empty and the first
 *     column holds numbers, or when a first cell is empty);
 *  4. adds a visible hint <p class="table-hint" id="table-hint-N"> before tables with 3+ columns and points the region at it with aria-describedby, so keyboard and
 *     screen-reader users hear the hint too. CSS shows the hint only below 48rem.
 *
 * Affiliate tables (design rule D6): the plugin never edits cell contents, so a future per-row plain-text
 * "Affiliate link" marker (rendered by the affiliate plugin only on rows that carry an affiliate URL)
 * passes through unchanged. The wrapper adds no positioning that would clip such a marker.
 */
import { defineHastPlugin } from 'satteri';

const HINT = 'Scroll sideways to see all columns →';
const el = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children });
const isEl = (n) => n && n.type === 'element';

function rowsOf(section) {
  return (section?.children ?? []).filter((c) => isEl(c) && c.tagName === 'tr');
}
function cellsOf(row) {
  return (row.children ?? []).filter(isEl);
}
function section(table, tag) {
  return (table.children ?? []).find((c) => isEl(c) && c.tagName === tag);
}

const isAffMark = (n) =>
  isEl(n) && n.tagName === 'span' && [].concat(n.properties?.className ?? n.properties?.class ?? []).includes('aff-mark');

// Nodes to delete from a header cell: each .aff-mark span, plus the single space text node the affiliate plugin puts before it.
function affMarkNodes(children) {
  const out = [];
  children.forEach((c, i) => {
    if (!isAffMark(c)) return;
    out.push(c);
    const prev = children[i - 1];
    if (prev && prev.type === 'text' && prev.value === ' ') out.push(prev);
  });
  return out;
}

// Copy of a cell's children without .aff-mark spans (and the space before each).
function withoutAffMarks(children) {
  const drop = new Set(affMarkNodes(children));
  return children.filter((c) => !drop.has(c));
}

export function tablesPlugin() {
  return () => {
    let count = 0;
    const usedLabels = new Map();
    return defineHastPlugin({
      name: 'accessible-tables',
      element: {
        filter: ['table'],
        visit(table, ctx) {
          count += 1;
          const n = count;

          // 3. header scopes + row headers
          const thead = section(table, 'thead');
          const tbody = section(table, 'tbody');
          const headRow = rowsOf(thead)[0];
          const headCells = headRow ? cellsOf(headRow) : [];
          for (const th of headCells) if (th.tagName === 'th' && !th.properties?.scope) ctx.setProperty(th, 'scope', 'col');

          const bodyRows = rowsOf(tbody);
          const firstCells = bodyRows.map((r) => cellsOf(r)[0]).filter(Boolean);
          const firstHeadEmpty = headCells[0] ? ctx.textContent(headCells[0]).trim() === '' : false;
          const anyEmpty = firstCells.some((c) => ctx.textContent(c).trim() === '');
          const allNumeric = firstCells.length > 0 && firstCells.every((c) => /^[\d\s.,%$€£+-]+$/.test(ctx.textContent(c).trim()));
          const promote = firstCells.length > 0 && !anyEmpty && !(firstHeadEmpty && allNumeric);
          if (promote) {
            for (const c of firstCells) {
              if (c.tagName !== 'td') continue;
              // Row headers get no stacked "Affiliate link" marker (clean header cells).
              ctx.replaceNode(c, el('th', { ...c.properties, scope: 'row' }, withoutAffMarks(c.children ?? [])));
            }
          }
          // Column headers (<th scope="col">) get no stacked "Affiliate link" marker either. Body <td> cells keep theirs.
          for (const th of headCells) {
            if (th.tagName !== 'th') continue;
            for (const m of affMarkNodes(th.children ?? [])) ctx.removeNode(m);
          }

          // 1./4. name from caption, else nearest preceding heading
          let label = '';
          const caption = section(table, 'caption');
          if (caption) label = ctx.textContent(caption).trim();
          const parent = ctx.parent(table);
          if (!label && parent && Array.isArray(parent.children)) {
            const idx = ctx.indexOf(table) ?? 0;
            for (let i = idx - 1; i >= 0; i -= 1) {
              const sib = parent.children[i];
              if (isEl(sib) && /^h[1-6]$/.test(sib.tagName)) { label = ctx.textContent(sib).trim(); break; }
            }
          }
          if (!label) label = `Table ${n}`;
          const seen = usedLabels.get(label) ?? 0;
          usedLabels.set(label, seen + 1);
          if (seen > 0) label = `${label} (${seen + 1})`;

          // hint: 3+ columns
          const cols = headCells.length || (bodyRows[0] ? cellsOf(bodyRows[0]).length : 0);
          // 3+ columns: at 390 px, 4 of the 7 three-column article tables scroll sideways, and text length does not
          // predict which (measured). Two-column tables never scrolled at 390 px. CSS hides the hint from 48rem up.
          const hint = cols >= 3;
          const hintId = `table-hint-${n}`;

          // Merge preceding affiliate table notice (<aside id="aff-note-N">, or an italic <p id="aff-note-N">
          // "*Disclosure: ...*" line that the affiliate plugin uses instead) into aria-describedby (Design 5.2).
          let affNoteId = '';
          if (parent && Array.isArray(parent.children)) {
            const idx = ctx.indexOf(table) ?? 0;
            for (let i = idx - 1; i >= 0; i -= 1) {
              const sib = parent.children[i];
              if (sib && sib.type === 'text' && !sib.value.trim()) continue;
              if (isEl(sib) && (sib.tagName === 'aside' || sib.tagName === 'p') && typeof sib.properties?.id === 'string' && sib.properties.id.startsWith('aff-note-')) {
                affNoteId = sib.properties.id;
              }
              break;
            }
          }
          const describedBy = [affNoteId, hint ? hintId : ''].filter(Boolean);
          const props = { className: ['table-wrap'], role: 'region', ariaLabel: `Table: ${label}`, tabIndex: 0 };
          if (describedBy.length) props.ariaDescribedby = describedBy;
          // The hint goes INSIDE the wrapper, before the table: Sätteri rejects sibling inserts next to a
          // top-level node ("sibling insert on root"). Inside the scroll box it is kept in view with
          // position: sticky; left: 0 (see global.css). aria-describedby still links region -> hint.
          ctx.wrapNode(table, el('div', props, hint ? [el('p', { className: ['table-hint'], id: hintId }, [{ type: 'text', value: HINT }])] : []));
          // wrapNode appends declared children AFTER the wrapped node, so the hint follows the table in the DOM;
          // CSS flex `order: -1` on .table-hint shows it above the table.
        },
      },
    });
  };
}
