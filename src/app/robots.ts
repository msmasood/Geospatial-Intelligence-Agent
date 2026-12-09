import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.APP_URL || 'https://geoint.visiontact.com';
  return {
    rules: [
      {
        userAgent: [
          '*',
          'Googlebot',
          'OAI-SearchBot',
          'GPTBot',
          'PerplexityBot',
          'ClaudeBot',
          'anthropic-ai',
        ],
        allow: ['/', '/llms.txt', '/login'],
        disallow: ['/api/', '/platform'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
