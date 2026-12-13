import type { MetadataRoute } from 'next';

// Served at /robots.txt (the root robots.txt file is not served by Next.js).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: '/api/' }],
    sitemap: 'https://zabal.thezao.com/sitemap.xml',
  };
}
