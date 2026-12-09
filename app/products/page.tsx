import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { ProductExplorer } from '@/components/products/product-explorer'
import { resolveCategoryParam } from '@/lib/data'
import { getPublicCategories, getPublicProducts, getPublicTenantConfig } from '@/lib/data-queries'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo/host-guard'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo/schema'
import { siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const cmsMeta = await siteContentMetadata('/products', 'en')
  return {
    ...cmsMeta,
    title: clampSeoText(typeof cmsMeta.title === 'string' && cmsMeta.title ? cmsMeta.title : 'OEM Pet Tunnels, Play Tents & Beds Catalog', 65),
    description: clampSeoText(
      typeof cmsMeta.description === 'string' && cmsMeta.description
        ? cmsMeta.description
        : 'Filter 9 OEM pet agility tunnels, cat tunnels, pop-up tents, sponge beds and clip-on hammocks by family, material and MOQ.',
      155,
    ),
    alternates: { canonical: '/products' },
  }
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>
}) {
  const [{ q = '', category = 'all' }, categories, products, tenant] = await Promise.all([
    searchParams,
    getPublicCategories('en'),
    getPublicProducts('en'),
    getPublicTenantConfig('en'),
  ])
  const initialCategory = resolveCategoryParam(category)
  const host = resolveCanonicalFormalHost(tenant.domain) ?? tenant.domain
  const baseUrl = `https://${host}`
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: `${baseUrl}/` },
    { name: 'Products', url: `${baseUrl}/products` },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
      <PageHero
        eyebrowText="Product catalog"
        title="OEM pet tunnels, tents, beds and hammocks"
        description="Filter by family, material and MOQ, compare specifications side by side, and add SKUs to your Quote Tray."
        crumbs={[{ href: '/products', label: 'Products' }]}
      />
      <ProductExplorer
        key={`${q}-${initialCategory}`}
        initialQuery={q}
        initialCategory={initialCategory}
        categories={categories}
        products={products}
      />
    </>
  )
}
