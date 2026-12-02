import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// Generated at build time, so it also works in the static export (`npm run export`).
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    // The AI engine and model files are large binaries with nothing to index.
    rules: [{ userAgent: '*', allow: '/', disallow: ['/models/', '/ort/'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
