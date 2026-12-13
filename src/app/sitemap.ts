import type { MetadataRoute } from 'next';

// Served at /sitemap.xml. The old root sitemap.xml is not served by Next.js and lists
// static pages that no longer exist; this one lists the live public pages only.
// /demo is left out on purpose: it is a mock click-through, not a real surface.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://zabal.thezao.com/', changeFrequency: 'weekly', priority: 1 },
    { url: 'https://zabal.thezao.com/spotlight', changeFrequency: 'weekly', priority: 0.6 },
  ];
}
