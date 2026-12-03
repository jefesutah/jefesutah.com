import type { MetadataRoute } from 'next'
import { absoluteUrl, SITE_ROUTES } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return SITE_ROUTES.map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : path === '/privacy' || path === '/terms' ? 0.3 : 0.7,
  }))
}
