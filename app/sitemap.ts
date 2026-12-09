import type { MetadataRoute } from 'next'
import { getPublicArticles, getPublicProducts, getPublicTenantConfig } from '@/lib/data-queries'
import { resolveCanonicalFormalHost } from '@/lib/seo/host-guard'

export const revalidate = 60

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [tenant, products, articles] = await Promise.all([
    getPublicTenantConfig(),
    getPublicProducts('en'),
    getPublicArticles('en'),
  ])
  const host = resolveCanonicalFormalHost(tenant.domain) ?? tenant.domain
  const baseUrl = `https://${host.replace(/\/+$/, '')}`
  const staticRoutes = [
    '',
    '/products',
    '/manufacturing',
    '/cases',
    '/quality',
    '/faq',
    '/about',
    '/news',
    '/contact',
  ]

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route || '/'}`,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : route === '/products' ? 0.9 : 0.8,
  }))

  for (const product of products) {
    entries.push({
      url: `${baseUrl}/products/${product.slug}`,
      changeFrequency: 'monthly',
      priority: 0.85,
    })
  }

  for (const article of articles) {
    entries.push({
      url: `${baseUrl}/news/${article.slug}`,
      lastModified: article.updatedAt || article.publishedAt,
      changeFrequency: 'monthly',
      priority: 0.7,
    })
  }

  return entries
}
