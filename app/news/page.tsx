import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Newspaper } from 'lucide-react'
import { PageHero } from '@/components/site/page-hero'
import { getPublicArticles, getPublicTenantConfig } from '@/lib/data-queries'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo/host-guard'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo/schema'
import { siteContentMetadata } from '@/lib/site-content/site-content'
import { btn } from '@/lib/ui'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const cmsMeta = await siteContentMetadata('/news', 'en')
  return {
    ...cmsMeta,
    title: clampSeoText(typeof cmsMeta.title === 'string' && cmsMeta.title ? cmsMeta.title : 'News', 65),
    description: clampSeoText(
      typeof cmsMeta.description === 'string' && cmsMeta.description
        ? cmsMeta.description
        : 'Company and product updates from Ningbo Haishu Huoshan Leisure Products Co., Ltd.',
      155,
    ),
    alternates: { canonical: '/news' },
  }
}

export default async function NewsPage() {
  const [posts, tenant] = await Promise.all([getPublicArticles('en'), getPublicTenantConfig('en')])
  const host = resolveCanonicalFormalHost(tenant.domain) ?? tenant.domain
  const baseUrl = `https://${host}`
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: `${baseUrl}/` },
    { name: 'News', url: `${baseUrl}/news` },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
      <PageHero
        eyebrowText="News"
        title="News"
        description="Company and product updates from the Ningbo plant."
        crumbs={[{ href: '/news', label: 'News' }]}
      />
      <div className="mx-auto w-full max-w-7xl px-4 py-12 md:px-6 md:py-16">
        {posts.length === 0 ? (
          <div className="flex flex-col items-center rounded-xl border border-dashed border-border px-6 py-16 text-center">
            <Newspaper className="size-10 text-muted-foreground" aria-hidden />
            <h2 className="mt-4 text-xl font-bold text-foreground">No posts published yet</h2>
            <p className="mt-2 max-w-md text-base text-muted-foreground">
              Updates will appear here as soon as they are published. Meanwhile, browse the catalog or contact the factory directly.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/products" className={btn.primary}>
                Browse Products
              </Link>
              <Link href="/contact" className={btn.outline}>
                Contact the Factory
              </Link>
            </div>
          </div>
        ) : (
          <ul className="grid gap-6 md:grid-cols-3">
            {posts.map((p) => (
              <li key={p.id} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background">
                  {p.featuredImage ? (
                    <Link href={`/news/${p.slug}`} className="block aspect-[16/10] w-full overflow-hidden border-b border-border bg-background">
                      <img src={p.featuredImage} alt={p.title} className="size-full object-cover" loading="lazy" />
                    </Link>
                  ) : null}
                  <div className="flex flex-1 flex-col p-5">
                    {p.publishedAt ? (
                      <time dateTime={p.publishedAt} className="font-mono text-xs tabular-nums text-muted-foreground">
                        {p.publishedAt.slice(0, 10)}
                      </time>
                    ) : null}
                    <h2 className="mt-2 line-clamp-2 font-heading text-lg font-bold text-foreground">
                      <Link href={`/news/${p.slug}`} className="hover:text-primary hover:underline">
                        {p.title}
                      </Link>
                    </h2>
                    {p.excerpt ? <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{p.excerpt}</p> : null}
                    <Link href={`/news/${p.slug}`} className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-primary hover:underline">
                      Read update <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
