import type { Metadata } from 'next'
import { FaqHub } from '@/components/site/faq-hub'
import { PageHero } from '@/components/site/page-hero'
import { FAQS, type FaqItem } from '@/lib/data'
import { getPublicTenantConfig } from '@/lib/data-queries'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo/host-guard'
import { buildBreadcrumbSchema, buildFaqPageSchema, serializeJsonLd } from '@/lib/seo/schema'
import { findSiteModule, readSiteList, readSiteText } from '@/lib/site-content/helpers'
import { getSiteContentSafe, siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const cmsMeta = await siteContentMetadata('/faq', 'en')
  return {
    ...cmsMeta,
    title: clampSeoText(typeof cmsMeta.title === 'string' && cmsMeta.title ? cmsMeta.title : 'Procurement FAQ', 65),
    description: clampSeoText(
      typeof cmsMeta.description === 'string' && cmsMeta.description
        ? cmsMeta.description
        : 'Answers on MOQ, samples, lead times, OEM and ODM support and quality inspection for pet tunnels, tents and beds.',
      155,
    ),
    alternates: { canonical: '/faq' },
  }
}

export default async function FaqPage() {
  const [tenant, snapshot] = await Promise.all([getPublicTenantConfig('en'), getSiteContentSafe('en')])
  const host = resolveCanonicalFormalHost(tenant.domain) ?? tenant.domain
  const baseUrl = `https://${host}`
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: `${baseUrl}/` },
    { name: 'FAQ', url: `${baseUrl}/faq` },
  ])
  const faqMod = findSiteModule(snapshot, '/', 'faq')
  const heroMod = findSiteModule(snapshot, '/faq', 'hero')
  const faqsFromCms: FaqItem[] = readSiteList(faqMod, 'items')
    .map((row) => ({
      topic: readSiteText({ key: 'row', type: 'row', values: row }, 'topic', 'en', 'Product & Specifications'),
      q: readSiteText({ key: 'row', type: 'row', values: row }, 'question', 'en', ''),
      a: readSiteText({ key: 'row', type: 'row', values: row }, 'answer', 'en', ''),
    }))
    .filter((item) => item.q && item.a)
  const faqs = faqsFromCms.length ? faqsFromCms : FAQS
  const faqSchema = buildFaqPageSchema(faqs.map((f) => ({ question: f.q, answer: f.a })))
  const title = readSiteText(heroMod, 'title', 'en', `${faqs.length} answers for procurement teams`)
  const desc = readSiteText(
    heroMod,
    'description',
    'en',
    'Grouped by topic: specifications, MOQ and pricing, samples, production and quality.',
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />
      <PageHero eyebrowText="FAQ" title={title} description={desc} crumbs={[{ href: '/faq', label: 'FAQ' }]} />
      <div className="mx-auto w-full max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <FaqHub faqs={faqs} />
      </div>
    </>
  )
}
