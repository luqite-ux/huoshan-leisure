import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { PageHero } from '@/components/site/page-hero'
import {
  getPublicArticleBySlug,
  getPublicArticles,
  getPublicTenantConfig,
  loadEntryRedirectSafe,
} from '@/lib/data-queries'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo/host-guard'
import { buildArticleSchema, buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo/schema'
import { btn } from '@/lib/ui'

export const revalidate = 60

function sanitizeHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
}

export async function generateStaticParams() {
  const articles = await getPublicArticles('en')
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = await getPublicArticleBySlug(slug, 'en')
  if (!post) return { title: 'News article not found' }
  return {
    title: clampSeoText(post.seoTitle || post.title, 65),
    description: clampSeoText(post.seoDescription || post.excerpt || post.title, 155),
    alternates: { canonical: `/news/${post.slug}` },
  }
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [post, tenant] = await Promise.all([getPublicArticleBySlug(slug, 'en'), getPublicTenantConfig('en')])
  if (!post) {
    const redirected = await loadEntryRedirectSafe('article', slug)
    if (redirected && redirected !== slug) {
      permanentRedirect(`/news/${redirected}`)
    }
    notFound()
  }

  const host = resolveCanonicalFormalHost(tenant.domain) ?? tenant.domain
  const baseUrl = `https://${host}`
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: `${baseUrl}/` },
    { name: 'News', url: `${baseUrl}/news` },
    { name: post.title, url: `${baseUrl}/news/${post.slug}` },
  ])
  const articleSchema = buildArticleSchema({
    headline: post.title,
    description: post.excerpt || post.title,
    url: `${baseUrl}/news/${post.slug}`,
    image: post.featuredImage || undefined,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    authorName: tenant.legalNameEn,
    publisherName: tenant.legalNameEn,
    publisherLogo: tenant.logoUrl,
  })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }} />
      <PageHero
        eyebrowText={post.publishedAt ? post.publishedAt.slice(0, 10) : 'News'}
        title={post.title}
        description={post.excerpt || 'Update from Huoshan Leisure.'}
        crumbs={[
          { href: '/news', label: 'News' },
          { href: `/news/${post.slug}`, label: post.title },
        ]}
      />
      <article className="mx-auto w-full max-w-4xl px-4 py-12 md:px-6 md:py-16">
        {post.featuredImage ? (
          <img
            src={post.featuredImage}
            alt={post.title}
            className="mb-8 aspect-[16/9] w-full rounded-xl border border-border object-cover"
          />
        ) : null}
        <div
          className="prose prose-neutral max-w-none text-base leading-relaxed text-foreground"
          dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.contentHtml) }}
        />
        <div className="mt-10 flex flex-wrap gap-3 border-t border-border pt-6">
          <Link href="/news" className={btn.outline}>
            Back to News
          </Link>
          <Link href="/contact" className={btn.primary}>
            Request Factory Quote
          </Link>
        </div>
      </article>
    </>
  )
}
