import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/site-config'
import { TOOL_SLUGS } from '@/features/tools/tool-slugs'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const coreRoutes = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/rekrutmen', priority: 0.95, changeFrequency: 'weekly' as const },
    { path: '/hris', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/mobile-app', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/harga', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/demo', priority: 0.95, changeFrequency: 'weekly' as const },
    { path: '/tools', priority: 0.85, changeFrequency: 'weekly' as const },
    { path: '/privasi', priority: 0.4, changeFrequency: 'yearly' as const },
    { path: '/syarat-ketentuan', priority: 0.4, changeFrequency: 'yearly' as const },
  ]

  return [
    ...coreRoutes.map((route) => ({
      url: `${siteConfig.url}${route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...TOOL_SLUGS.map((slug) => ({
      url: `${siteConfig.url}/tools/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),
  ]
}
