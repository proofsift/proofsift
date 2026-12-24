import type { APIRoute } from 'astro';
import { absoluteUrl } from '../site.config';

/**
 * AI-training crawlers that are asked not to crawl the site (M4, 2026-12-10).
 * Search engines and AI search/answer crawlers (Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User,
 * PerplexityBot, ...) and everyone else stay allowed via "User-agent: * / Allow: /".
 */
export const AI_TRAINING_CRAWLERS = [
  'GPTBot',
  'CCBot',
  'Google-Extended',
  'ClaudeBot',
  'anthropic-ai',
  'Applebot-Extended',
  'Bytespider',
  'meta-externalagent',
] as const;

export const GET: APIRoute = () => {
  const blocked = AI_TRAINING_CRAWLERS.map((ua) => `User-agent: ${ua}\nDisallow: /\n`).join('\n');
  return new Response(`${blocked}\nUser-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl('/sitemap-index.xml')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
