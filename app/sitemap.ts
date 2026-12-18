import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/seo'
import { industries, services } from '@/lib/site'
import { BLOG_POSTS } from '@/lib/blog-data'
import { REGIONAL_HUB_LIST } from '@/lib/landing-pages/regional-hubs'
import { defaultLocale, locales, localizePath } from '@/i18n/routing'

// Stable, deterministic last-modified timestamps so search engines trust lastmod
const ROUTE_LAST_MODIFIED: Record<string, string> = {
  '/privacy-policy': '2026-10-09T00:00:00.000Z',
  '/terms-and-conditions': '2026-10-09T00:00:00.000Z',
}

const DEFAULT_LAST_MODIFIED = '2026-12-08T00:00:00.000Z'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/services',
    '/industries',
    '/why-letssai',
    '/contact',
    '/ai-discovery',
    '/ai-information',
    '/blog',
    ...BLOG_POSTS.map((post) => `/blog/${post.slug}`),
    '/ai-automation-company-kolkata',
    '/ai-automation-company-india',
    '/ai-transformation-eastern-india',
    ...REGIONAL_HUB_LIST.map((hub) => hub.path),
    '/ai-readiness-guide-2027',
    '/reduce-business-operating-costs-ai-2027',
    '/tools/ai-readiness-assessment',
    '/tools/ai-cost-savings-calculator',
    ...services.map((s) => s.href),
    ...industries.map((i) => i.href),
  ]

  return paths.flatMap((path) => {
    const lastModified = new Date(
      ROUTE_LAST_MODIFIED[path] || DEFAULT_LAST_MODIFIED
    )
    const languages = Object.fromEntries(
      locales.map((l) => [l, absoluteUrl(localizePath(path, l))])
    )
    const xDefault = absoluteUrl(localizePath(path, defaultLocale))

    return locales.map((locale) => ({
      url: absoluteUrl(localizePath(path, locale)),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1.0 : 0.8,
      alternates: {
        languages: {
          ...languages,
          'x-default': xDefault,
        },
      },
    }))
  })
}
