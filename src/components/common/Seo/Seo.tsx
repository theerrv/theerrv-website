/**
 * Seo
 * ---
 * Purpose:
 *   Per-page document head management (title, meta description, canonical URL,
 *   OpenGraph + Twitter cards). Rendered once near the top of each page so
 *   search engines and social previews get accurate, page-specific metadata.
 *
 * Props:
 *   - title: page title (suffixed with the brand name automatically).
 *   - description: meta description (<=160 chars ideally).
 *   - path: route path used to build the canonical + OG URL (e.g. '/services').
 *   - image?: absolute or root-relative OG image (defaults to the brand image).
 *   - type?: OpenGraph type (default 'website').
 *
 * Responsibilities:
 *   - Emit a consistent, complete set of head tags via react-helmet-async.
 *
 * Developer notes:
 *   - Relies on <HelmetProvider> mounted in providers.tsx.
 *   - Canonical/OG URLs are derived from SITE.url — set that to the production
 *     domain before launch.
 */
import { Helmet } from 'react-helmet-async';
import { SITE } from '@/constants/site';

interface SeoProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
}

export function Seo({
  title,
  description,
  path,
  image = SITE.ogImage,
  type = 'website',
}: SeoProps) {
  const fullTitle = `${title} | ${SITE.name}`;
  const canonical = `${SITE.url}${path === '/' ? '' : path}`;
  const absoluteImage = image.startsWith('http')
    ? image
    : `${SITE.url}${image}`;

  return (
    <Helmet>
      {/* Primary */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      {/* OpenGraph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={absoluteImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteImage} />
    </Helmet>
  );
}
