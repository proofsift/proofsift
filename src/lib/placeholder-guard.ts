import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Placeholder guard (2026-12-17):
 * Unfinished placeholders must not reach the site.
 * Normalises each line first (decode &#91;/&#93;/&#x5b;/&#x5d;, Unicode NFKC for full-width brackets,
 * strip zero-width chars, NBSP -> space) and matches case-insensitively:
 *   /\[\s*DATE\s*\]/i, /\[\s*GO[\s-]*LIVE\s+DATE\s*\]/i and generic draft markers (to-do, to-be-decided and fix-me markers).
 * "[DATE RANGE]" still passes.
 *
 * Runs at config load (so `astro check` enforces it too) AND at `astro:build:done` over src/ and outDir.
 */

// Built from parts so this guard's own source does not match itself.
export const PLACEHOLDERS = ['[' + 'GO-LIVE DATE]', '[' + 'DATE]', 'TO' + 'DO', 'TB' + 'D', 'FIX' + 'ME'] as const;

const PATTERNS: Array<{ label: string; re: RegExp }> = [
  { label: '[' + 'GO-LIVE DATE]', re: new RegExp('\\[\\s*GO[\\s-]*LIVE\\s+DA' + 'TE\\s*\\]', 'gi') },
  { label: '[' + 'DATE]', re: new RegExp('\\[\\s*DA' + 'TE\\s*\\]', 'gi') },
  { label: 'TO' + 'DO', re: new RegExp('\\bTO' + 'DO\\b', 'gi') },
  { label: 'TB' + 'D', re: new RegExp('\\bTB' + 'D\\b', 'gi') },
  { label: 'FIX' + 'ME', re: new RegExp('\\bFIX' + 'ME\\b', 'gi') },
];

const repoRoot = resolve(fileURLToPath(new URL('../..', import.meta.url)));

function normalizeLine(line: string): string {
  return line
    .replace(/&#(?:91|x5b);/gi, '[')
    .replace(/&#(?:93|x5d);/gi, ']')
    .normalize('NFKC')
    .replace(/[\u200B-\u200D\uFEFF\u00AD]/g, '')
    .replace(/\u00A0/g, ' ');
}

function walk(dir: string, acc: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, acc);
    else acc.push(p);
  }
  return acc.sort();
}

/** Hits in one text, as "<label>:<line>: "<placeholder>"". */
export function findPlaceholders(text: string, label: string): string[] {
  const hits: string[] = [];
  text.split('\n').forEach((rawLine, i) => {
    const line = normalizeLine(rawLine);
    for (const { label: ph, re } of PATTERNS) {
      re.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = re.exec(line)) !== null) {
        hits.push(`${label}:${i + 1}: "${ph}" (matched "${m[0]}")`);
      }
    }
  });
  return hits;
}

function scanDir(dir: string, base: string): string[] {
  const hits: string[] = [];
  try {
    statSync(dir);
  } catch {
    return hits;
  }
  for (const file of walk(dir)) hits.push(...findPlaceholders(readFileSync(file, 'utf8'), relative(base, file)));
  return hits;
}

/** Every file under <root>/src. */
export function checkSourcesForPlaceholders(root: string = repoRoot): string[] {
  return scanDir(join(root, 'src'), root);
}

/** Config-load check so `astro check` also fails on placeholders in src/. */
export function assertNoPlaceholdersInSources(root: string = repoRoot): void {
  const errors = checkSourcesForPlaceholders(root);
  if (errors.length) {
    throw new Error(
      `[placeholder-guard] placeholder text (${PLACEHOLDERS.map((p) => `"${p}"`).join(', ')}) found in src/:\n  ` +
        errors.join('\n  '),
    );
  }
}

/** Every file in the build output directory. */
export function checkBuiltOutputForPlaceholders(outDir: string): string[] {
  return scanDir(outDir, outDir).map((h) => `build output ${h}`);
}

export function placeholderGuardIntegration() {
  return {
    name: 'proofsift-placeholder-guard',
    hooks: {
      'astro:build:done': ({ dir }: { dir: URL }) => {
        const errors = [...checkSourcesForPlaceholders(), ...checkBuiltOutputForPlaceholders(fileURLToPath(dir))];
        if (errors.length) {
          throw new Error(
            `[placeholder-guard] placeholder text (${PLACEHOLDERS.map((p) => `"${p}"`).join(', ')}) found:\n  ` + errors.join('\n  '),
          );
        }
      },
    },
  };
}
