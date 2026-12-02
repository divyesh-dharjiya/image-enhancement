import { BRAND } from './brand';

/** Live deployment; used when no site URL is configured so canonical URLs never point at localhost. */
const PRODUCTION_URL = 'https://image-enhancement-liard.vercel.app';

// An explicit NEXT_PUBLIC_SITE_URL wins (set it for a custom domain or another static host), then the
// production domain Vercel exposes at build time, then the known live URL.
const vercelProductionHost = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;

/** Public origin for canonical URLs, the sitemap, robots.txt and Open Graph images. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercelProductionHost ? `https://${vercelProductionHost}` : PRODUCTION_URL)
).replace(/\/$/, '');

export const SITE = {
  title: `${BRAND.name}: free AI photo enhancer that runs in your browser`,
  description:
    'Restore blurry photos with AI, privately on your device: face restoration, 4× HD upscaling, one-tap Auto fix, crop, AI backgrounds and batch processing. Free, no watermark, no sign-up.',
  keywords: [
    'AI photo enhancer',
    'restore old photos',
    'unblur photo',
    'face restoration',
    'image upscaler',
    '4x upscale',
    'remove background',
    'blur background',
    'photo editor online',
    'private photo editor',
  ],
} as const;
