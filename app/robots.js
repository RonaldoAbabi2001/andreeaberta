const DISALLOW = ['/admin', '/client', '/api']

// AI / search crawlers explicitly allowed (GEO), with the same private paths blocked
const AI_BOTS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Bingbot', 'Applebot',
]

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: DISALLOW },
      ...AI_BOTS.map(userAgent => ({ userAgent, allow: '/', disallow: DISALLOW })),
    ],
    sitemap: 'https://www.andreeaberta.com/sitemap.xml',
  }
}
