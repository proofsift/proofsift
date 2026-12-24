import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Post-build guard: no built HTML may contain an unfinished draft or placeholder marker.
 *
 * Two kinds of rules:
 *
 * 1. Literal markers (`INTERNAL_TEAM_NAMES`, CASE-SENSITIVE, whole term: a match may not be directly
 *    preceded or followed by an ASCII letter, digit or underscore).
 * 2. Bracketed draft-marker patterns (`INTERNAL_TEAM_PATTERNS`, case-insensitive), e.g. "[DRAFT]",
 *    "[ PLACEHOLDER ]", "[WIP]", "[TBC]", "[INSERT ...]".
 *
 * Wired in astro.config.mjs as an integration with an 'astro:build:done' hook, next to the marker guard.
 */

// Built from parts so this guard's own source does not match itself.
export const INTERNAL_TEAM_NAMES = [
  'TO' + 'DO',
  'FIX' + 'ME',
  'LOREM ' + 'IPSUM',
  'DRAFT ' + 'ONLY',
] as const;

/** Whitespace, including HTML line breaks between words and `&nbsp;`. */
const SP = String.raw`(?:\s|&nbsp;|<br\s*/?>)*`;

/** Bracketed draft/placeholder markers. `label` is what the error reports. */
export const INTERNAL_TEAM_PATTERNS: ReadonlyArray<{ label: string; re: RegExp }> = [
  { label: '[DRAFT]', re: new RegExp(String.raw`\[${SP}draft${SP}\]`, 'i') },
  { label: '[PLACEHOLDER]', re: new RegExp(String.raw`\[${SP}placeholder${SP}\]`, 'i') },
  { label: '[WIP]', re: new RegExp(String.raw`\[${SP}wip${SP}\]`, 'i') },
  { label: '[TBC]', re: new RegExp(String.raw`\[${SP}tbc${SP}\]`, 'i') },
  { label: '[INSERT ...]', re: new RegExp(String.raw`\[${SP}insert(?:\s|&nbsp;)[^\]]*\]`, 'i') },
];

const WORD = /[A-Za-z0-9_]/;

export interface TeamNameHit {
  term: string;
  line: number;
  excerpt: string;
}

interface RawHit extends TeamNameHit {
  start: number;
  end: number;
}

function excerptAt(text: string, index: number, len: number): string {
  const lineStart = text.lastIndexOf('\n', index) + 1;
  let lineEnd = text.indexOf('\n', index);
  if (lineEnd === -1) lineEnd = text.length;
  const from = Math.max(lineStart, index - 50);
  const to = Math.min(lineEnd, index + len + 50);
  return (from > lineStart ? '...' : '') + text.slice(from, to).trim() + (to < lineEnd ? '...' : '');
}

/** Finds draft/placeholder markers in an HTML string (whole term for literal markers). */
export function findTeamNames(html: string): TeamNameHit[] {
  const raw: RawHit[] = [];
  for (const term of INTERNAL_TEAM_NAMES) {
    let i = html.indexOf(term);
    while (i !== -1) {
      const before = i > 0 ? html[i - 1] : '';
      const after = html[i + term.length] ?? '';
      if (!WORD.test(before) && !WORD.test(after)) {
        raw.push({ term, line: html.slice(0, i).split('\n').length, excerpt: excerptAt(html, i, term.length), start: i, end: i + term.length });
      }
      i = html.indexOf(term, i + term.length);
    }
  }
  for (const { label, re } of INTERNAL_TEAM_PATTERNS) {
    const g = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g');
    for (const m of html.matchAll(g)) {
      const i = m.index ?? 0;
      raw.push({ term: label, line: html.slice(0, i).split('\n').length, excerpt: excerptAt(html, i, m[0].length), start: i, end: i + m[0].length });
    }
  }
  // A shorter match inside a longer matched one is reported only once, as the longer one.
  const span = (h: RawHit) => h.end - h.start;
  const kept = raw.filter(
    (h) => !raw.some((o) => o !== h && span(o) > span(h) && o.start <= h.start && o.end >= h.end),
  );
  return kept.sort((a, b) => a.start - b.start).map(({ term, line, excerpt }) => ({ term, line, excerpt }));
}

function htmlFiles(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...htmlFiles(p));
    else if (name.endsWith('.html')) out.push(p);
  }
  return out.sort();
}

/** Scans every built .html file. Returns error lines (empty = ok). */
export function checkBuiltHtmlForTeamNames(outDir: string): string[] {
  const errors: string[] = [];
  for (const file of htmlFiles(outDir)) {
    const rel = '/' + relative(outDir, file);
    for (const hit of findTeamNames(readFileSync(file, 'utf8'))) {
      errors.push(`${rel}: draft/placeholder marker "${hit.term}" in built HTML (line ${hit.line}): ${hit.excerpt}`);
    }
  }
  return errors;
}

/** Astro integration: post-build scan. Makes `npm run build` fail on draft/placeholder markers. */
export function teamNameGuardIntegration() {
  return {
    name: 'proofsift-team-name-guard',
    hooks: {
      'astro:build:done': ({ dir }: { dir: URL }) => {
        const errors = checkBuiltHtmlForTeamNames(fileURLToPath(dir));
        if (errors.length) {
          throw new Error(
            `[team-name-guard] draft or placeholder markers found in built HTML (remove them from the page text):\n  ` +
              errors.join('\n  '),
          );
        }
      },
    },
  };
}
