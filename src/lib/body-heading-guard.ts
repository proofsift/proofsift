import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Build guard (2026-12-10): a PUBLISHED article's Markdown body may not repeat the page heading or byline.
 * Background: src/pages/articles/[...slug].astro renders `<h1>{title}</h1>` and "By ProofSift Research · Published ..."
 * itself, then outputs the body as is, so a body-level `# H1` or a byline line shows up twice. Content is removing
 * them from the drafts; this guard fails loudly instead of stripping them silently.
 *
 * Applies to: articles in src/content/articles (recursive) whose frontmatter `draft` is not `true`
 * (the schema default is draft: false). Draft articles are exempt.
 *
 * Rules:
 *   (a) body level-1 heading: ATX (`# Heading`, 0-3 spaces indent, `#` followed by a space/tab or end of line)
 *       or setext (a paragraph line followed by a line of `=`, 0-3 spaces indent). Setext with `-` is level 2 and passes.
 *   (b) byline line: a line whose text, after removing Markdown emphasis markers (`*`, `_`), blockquote markers (`>`)
 *       and list markers, starts with "By ProofSift Research" (case-insensitive).
 * Headings and bylines inside fenced code blocks (``` or ~~~, CommonMark rules) and inside indented code blocks
 * (4+ spaces / tab, outside lists) are ignored.
 * Frontmatter is not scanned. Line numbers are file line numbers (frontmatter included).
 *
 * Wired in astro.config.mjs next to the other config-time guards, so `npm run build` and `astro dev` enforce it.
 */

export const BYLINE_TEXT = 'by proofsift research';

export type BodyRule = 'body level-1 heading (ATX "# ...")' | 'body level-1 heading (setext "Heading" + "====")' | 'byline ("By ProofSift Research ...")';

export interface BodyHit {
  rule: BodyRule;
  line: number;
  excerpt: string;
}

interface Line {
  /** The line without blockquote markers. */
  text: string;
  /** Indent (in columns) of `text` after removing blockquote markers. */
  indent: number;
}

function stripBlockquotes(raw: string): Line {
  let text = raw.replace(/\r$/, '');
  for (;;) {
    const m = text.match(/^ {0,3}>[ \t]?/);
    if (!m) break;
    text = text.slice(m[0].length);
  }
  const indentMatch = text.match(/^[ \t]*/)![0];
  let indent = 0;
  for (const ch of indentMatch) indent = ch === '\t' ? indent + (4 - (indent % 4)) : indent + 1;
  return { text, indent };
}

const isBlank = (l: Line) => l.text.trim() === '';

/** Opening/closing fence info for a line, or null. */
function fenceOf(l: Line): { char: string; len: number; rest: string } | null {
  if (l.indent > 3) return null;
  const m = l.text.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
  if (!m) return null;
  return { char: m[1][0], len: m[1].length, rest: m[2] };
}

/** ATX level-1 heading on this line (already outside code)? */
function isAtxH1(l: Line): boolean {
  if (l.indent > 3) return false;
  return /^ {0,3}#(?:[ \t]|$)/.test(l.text);
}

/** Setext underline of level 1 (`===`) on this line? */
function isSetextH1Underline(l: Line): boolean {
  if (l.indent > 3) return false;
  return /^ {0,3}=+[ \t]*$/.test(l.text);
}

/** ATX heading of any level, thematic break, or list item: these cannot be the paragraph of a setext heading. */
function cannotBeSetextParagraph(l: Line): boolean {
  const t = l.text.replace(/^ {0,3}/, '');
  if (/^#{1,6}(?:[ \t]|$)/.test(t)) return true; // ATX heading
  if (/^(?:(?:\*[ \t]*){3,}|(?:-[ \t]*){3,}|(?:_[ \t]*){3,})$/.test(t)) return true; // thematic break
  if (/^(?:[-*+]|\d{1,9}[.)])(?:[ \t]|$)/.test(t)) return true; // list item
  if (/^<(!|\?|\/?[a-zA-Z])/.test(t)) return true; // HTML block-ish
  if (/^ {0,3}(?:`{3,}|~{3,})/.test(l.text)) return true; // fence
  return false;
}

/** Byline check on a line outside code. */
function isByline(l: Line): boolean {
  let t = l.text.trim();
  // Leading list marker ("- ", "* ", "1. ")
  t = t.replace(/^(?:[-*+]|\d{1,9}[.)])[ \t]+/, '');
  // Markdown emphasis markers
  t = t.replace(/[*_]/g, '').trim();
  return t.toLowerCase().startsWith(BYLINE_TEXT);
}

const excerpt = (s: string) => {
  const t = s.trim();
  return t.length > 90 ? t.slice(0, 87) + '...' : t;
};

/** Splits a Markdown file into frontmatter and body; returns the body's first file line number (1-based). */
export function splitBody(raw: string): { body: string; bodyStartLine: number } {
  const m = raw.match(/^---\r?\n(?:[\s\S]*?\r?\n)?---[ \t]*(?:\r?\n|$)/);
  if (!m) return { body: raw, bodyStartLine: 1 };
  return { body: raw.slice(m[0].length), bodyStartLine: m[0].split('\n').length };
}

/** True if the article's frontmatter sets `draft: true` (the schema default is draft: false).
 *  Accepts quoted keys/values, `True`/`TRUE` and trailing comments, like YAML does. */
export function isDraftArticle(raw: string): boolean {
  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1];
  if (fm === undefined) return false;
  return /^["']?draft["']?\s*:\s*(?:true|["']true["'])\s*(?:#.*)?$/im.test(fm);
}

/** Finds body H1s and bylines in an article's Markdown (frontmatter excluded), ignoring code blocks. */
export function findBodyHeadingIssues(raw: string): BodyHit[] {
  const { body, bodyStartLine } = splitBody(raw);
  const rawLines = body.split('\n');
  const lines = rawLines.map(stripBlockquotes);
  const hits: BodyHit[] = [];
  let fence: { char: string; len: number } | null = null;
  // Previous non-code, non-blank line, for setext detection.
  let prevParagraph: { idx: number } | null = null;

  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    const fileLine = bodyStartLine + i;
    const f = fenceOf(l);

    if (fence) {
      if (f && f.char === fence.char && f.len >= fence.len && f.rest.trim() === '') fence = null;
      prevParagraph = null;
      continue;
    }
    if (f && !(f.char === '`' && f.rest.includes('`'))) {
      fence = { char: f.char, len: f.len };
      prevParagraph = null;
      continue;
    }

    if (isBlank(l)) {
      prevParagraph = null;
      continue;
    }

    if (isAtxH1(l)) {
      hits.push({ rule: 'body level-1 heading (ATX "# ...")', line: fileLine, excerpt: excerpt(rawLines[i]) });
      prevParagraph = null;
    } else if (prevParagraph && isSetextH1Underline(l)) {
      hits.push({
        rule: 'body level-1 heading (setext "Heading" + "====")',
        line: bodyStartLine + prevParagraph.idx,
        excerpt: excerpt(rawLines[prevParagraph.idx]) + ' / ' + l.text.trim(),
      });
      prevParagraph = null;
    } else {
      // Indented code block (4+ columns) cannot start a paragraph; lazy continuation lines are rare, ignore.
      prevParagraph = l.indent <= 3 && !cannotBeSetextParagraph(l) ? { idx: i } : null;
    }

    if (isByline(l)) {
      hits.push({ rule: 'byline ("By ProofSift Research ...")', line: fileLine, excerpt: excerpt(rawLines[i]) });
    }
  }
  return hits.sort((a, b) => a.line - b.line);
}

function markdownFiles(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...markdownFiles(p));
    else if (name.endsWith('.md')) out.push(p);
  }
  return out.sort();
}

/** Config-time guard: fails if a published article's body has a level-1 heading or a "By ProofSift Research" byline. */
export function assertNoBodyH1OrBylineInPublishedArticles(articlesDir = 'src/content/articles'): void {
  const errors: string[] = [];
  for (const file of markdownFiles(articlesDir)) {
    const raw = readFileSync(file, 'utf8');
    if (isDraftArticle(raw)) continue;
    for (const hit of findBodyHeadingIssues(raw)) {
      errors.push(`${file}:${hit.line}: ${hit.rule} in published article (draft: false): ${hit.excerpt}`);
    }
  }
  if (errors.length) {
    throw new Error(
      `[body-heading-guard] published article body repeats the page heading or byline. The article template already renders ` +
        `the <h1> title and "By ProofSift Research · Published ...", so remove these lines from the body (or set draft: true):\n  ` +
        errors.join('\n  '),
    );
  }
}
