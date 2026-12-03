import type { Metadata } from 'next'

/** Public site URL. The apex redirects here. */
export const SITE_URL = 'https://www.jefesutah.com'

export const SITE_NAME = 'JEFES Utah LLC'

export const SITE_DESCRIPTION =
  'JEFES Utah LLC develops MailguardAI-247, MissionConnect, and ReFrame as independent projects, and takes custom builds such as progressive web apps and websites.'

/** Static routes included in sitemap (no query strings). */
export const SITE_ROUTES = [
  '/',
  '/about',
  '/products',
  '/custom',
  '/trust-safety',
  '/contact',
  '/privacy',
  '/terms',
] as const

export function absoluteUrl(path: string) {
  if (path === '/') return SITE_URL
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

const shareImage = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'JEFES Utah LLC develops MailguardAI-247, MissionConnect, and ReFrame as independent projects, and takes custom builds.',
}

/**
 * Attach the canonical URL for a static route.
 * Pages that set openGraph drop the root share image, so it is attached again here.
 */
export function withCanonical(path: string, metadata: Metadata): Metadata {
  const url = absoluteUrl(path)
  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      canonical: url,
    },
    openGraph: {
      ...metadata.openGraph,
      url,
      images: [shareImage],
    },
    twitter: {
      ...metadata.twitter,
      card: 'summary_large_image',
      images: [shareImage.url],
    },
  }
}
