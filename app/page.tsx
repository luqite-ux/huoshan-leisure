import type { Metadata } from 'next'
import { CatalogGrid } from '@/components/home/catalog-grid'
import { CasesBuyers } from '@/components/home/cases-buyers'
import { CategoryBento } from '@/components/home/category-bento'
import { CredentialsQc } from '@/components/home/credentials-qc'
import { FactoryChapters } from '@/components/home/factory-chapters'
import { GroupedFaq } from '@/components/home/grouped-faq'
import { HeroCarousel, type HeroSlide } from '@/components/home/hero-carousel'
import { KpiFinder } from '@/components/home/kpi-finder'
import { RfqNews } from '@/components/home/rfq-news'
import { WhyUsBento } from '@/components/home/why-us-bento'
import { ASSET, BUYERS, FAQS, type FaqItem } from '@/lib/data'
import { getPublicArticles, getPublicCategories, getPublicProducts, getPublicTenantConfig } from '@/lib/data-queries'
import { clampSeoText } from '@/lib/seo/host-guard'
import { findSiteModule, readSiteList, readSiteText, readSiteTypography } from '@/lib/site-content/helpers'
import { getSiteContentSafe, siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const [tenant, cmsMeta] = await Promise.all([getPublicTenantConfig('en'), siteContentMetadata('/', 'en')])
  const title = typeof cmsMeta.title === 'string' && cmsMeta.title ? cmsMeta.title : tenant.seoTitle
  const description = typeof cmsMeta.description === 'string' && cmsMeta.description ? cmsMeta.description : tenant.seoDescription
  return {
    ...cmsMeta,
    title: clampSeoText(title, 65),
    description: clampSeoText(description, 155),
    alternates: { canonical: '/' },
  }
}

export default async function HomePage() {
  const [tenant, categories, products, articles, snapshot] = await Promise.all([
    getPublicTenantConfig('en'),
    getPublicCategories('en'),
    getPublicProducts('en'),
    getPublicArticles('en'),
    getSiteContentSafe('en'),
  ])

  const heroMod = findSiteModule(snapshot, '/', 'hero')
  const kpiMod = findSiteModule(snapshot, '/', 'kpi_strip')
  const catMod = findSiteModule(snapshot, '/', 'categories')
  const calMod = findSiteModule(snapshot, '/', 'catalog')
  const whyMod = findSiteModule(snapshot, '/', 'why_us')
  const facMod = findSiteModule(snapshot, '/', 'factory')
  const casMod = findSiteModule(snapshot, '/', 'cases')
  const credMod = findSiteModule(snapshot, '/', 'credentials')
  const faqMod = findSiteModule(snapshot, '/', 'faq')
  const rfqMod = findSiteModule(snapshot, '/', 'rfq_bridge')

  const slidesFromDefaults: HeroSlide[] = [
    {
      image: tenant.bannerUrls[0] || `${ASSET}/banner-1.webp`,
      alt: 'Dogs and cats playing around a foldable tunnel and pop-up tent on a sunlit lawn',
      eyebrow: readSiteText(heroMod, 'eyebrow', 'en', 'Ningbo OEM Since 2006'),
      title: readSiteText(heroMod, 'title', 'en', 'OEM Pet Agility Tunnels & Foldable Play Tents Direct from Ningbo'),
      body: readSiteText(
        heroMod,
        'body',
        'en',
        'Spring-steel tunnels, crinkle cat tunnels and pop-up tents built in our own plant, shipped to pet brands and distributors worldwide.',
      ),
      tone: 'forest',
      ctas: [
        {
          href: readSiteText(heroMod, 'cta_primary_href', 'en', '/products'),
          label: readSiteText(heroMod, 'cta_primary_label', 'en', 'Explore 9 Product Series'),
        },
        {
          href: readSiteText(heroMod, 'cta_secondary_href', 'en', '/contact'),
          label: readSiteText(heroMod, 'cta_secondary_label', 'en', 'Request Custom Sample'),
        },
      ],
    },
    {
      image: tenant.bannerUrls[1] || `${ASSET}/banner-2.webp`,
      alt: 'Five pop-up pet tents on a grass island with a corgi and a cat resting inside',
      eyebrow: readSiteText(heroMod, 'slide2_eyebrow', 'en', '200+ Configurable Specs'),
      title: readSiteText(heroMod, 'slide2_title', 'en', '200+ Specifications & 7–10 Day Rapid OEM Prototyping'),
      body: readSiteText(
        heroMod,
        'slide2_body',
        'en',
        'Custom size, fabric, color and print on tents, beds and tunnels, with refundable sample fees on bulk orders.',
      ),
      tone: 'cream',
      ctas: [
        { href: '/products', label: 'Browse Specifications' },
        { href: '/contact', label: 'Start an OEM Project' },
      ],
    },
    {
      image: tenant.bannerUrls[2] || `${ASSET}/banner-3.webp`,
      alt: 'Pet shelters in front of a world map and a container port',
      eyebrow: readSiteText(heroMod, 'slide3_eyebrow', 'en', 'Container Fulfillment'),
      title: readSiteText(heroMod, 'slide3_title', 'en', 'Dependable Container Fulfilment with 20–45 Day Lead Times'),
      body: readSiteText(
        heroMod,
        'slide3_body',
        'en',
        'Planned production, in-process QC and loading support from Ningbo port for full-container programs.',
      ),
      tone: 'navy',
      ctas: [
        { href: '/manufacturing', label: 'Tour Our Ningbo Plant' },
        { href: '/products', label: 'View Specifications' },
      ],
    },
  ]

  const whyPanelsRaw = readSiteList(whyMod, 'items')
    .map((row) => ({
      title: readSiteText({ key: 'row', type: 'row', values: row }, 'title', 'en', ''),
      text: readSiteText({ key: 'row', type: 'row', values: row }, 'text', 'en', ''),
    }))
    .filter((item) => item.title && item.text)

  const buyerListRaw = readSiteList(casMod, 'buyers')
    .map((row) => ({
      title: readSiteText({ key: 'row', type: 'row', values: row }, 'title', 'en', ''),
      text: readSiteText({ key: 'row', type: 'row', values: row }, 'text', 'en', ''),
    }))
    .filter((item) => item.title && item.text)

  const faqsRaw: FaqItem[] = readSiteList(faqMod, 'items')
    .map((row) => ({
      topic: readSiteText({ key: 'row', type: 'row', values: row }, 'topic', 'en', 'Product & Specifications'),
      q: readSiteText({ key: 'row', type: 'row', values: row }, 'question', 'en', ''),
      a: readSiteText({ key: 'row', type: 'row', values: row }, 'answer', 'en', ''),
    }))
    .filter((item) => item.q && item.a)

  const productOptions = products.map((p) => ({
    slug: p.slug,
    sku: p.sku,
    name: p.name,
    moq: p.moq,
  }))

  const content = (
    <>
      <HeroCarousel
        slides={slidesFromDefaults}
        eyebrowStyle={readSiteTypography(heroMod, 'eyebrow')}
        titleStyle={readSiteTypography(heroMod, 'title')}
        bodyStyle={readSiteTypography(heroMod, 'body')}
      />
      <KpiFinder
        finderHeading={readSiteText(kpiMod, 'heading', 'en', 'Quick Finder')}
        finderDescription={readSiteText(kpiMod, 'description', 'en', 'Search SKUs, materials or sizes')}
        finderDescriptionStyle={readSiteTypography(kpiMod, 'description')}
      />
      <CategoryBento
        eyebrowText={readSiteText(catMod, 'eyebrow', 'en', 'Product families')}
        heading={readSiteText(catMod, 'heading', 'en', 'Three core families, one Ningbo plant')}
        categories={categories}
        products={products}
      />
      <CatalogGrid
        eyebrowText={readSiteText(calMod, 'eyebrow', 'en', 'Studio catalog')}
        heading={readSiteText(calMod, 'heading', 'en', `All ${products.length} SKUs, ready for OEM`)}
        categories={categories}
        products={products}
      />
      <WhyUsBento
        eyebrowText={readSiteText(whyMod, 'eyebrow', 'en', 'Why Huoshan Leisure')}
        heading={readSiteText(whyMod, 'heading', 'en', 'Engineered where it is made')}
        panels={whyPanelsRaw.length ? whyPanelsRaw : undefined}
      />
      <FactoryChapters
        eyebrowText={readSiteText(facMod, 'eyebrow', 'en', 'Workshop walkthrough')}
        heading={readSiteText(facMod, 'heading', 'en', 'From fabric roll to packed carton')}
      />
      <CasesBuyers
        eyebrowText={readSiteText(casMod, 'eyebrow', 'en', 'Field deployments')}
        heading={readSiteText(casMod, 'heading', 'en', 'Built for the lawn, the living room and the container')}
        buyers={buyerListRaw.length ? buyerListRaw : BUYERS}
      />
      <CredentialsQc
        eyebrowText={readSiteText(credMod, 'eyebrow', 'en', 'Brand credentials & QC')}
        heading={readSiteText(credMod, 'heading', 'en', 'A registered brand and a transparent QC protocol')}
        logoUrl={tenant.logoUrl}
        legalName={tenant.legalNameEn}
        uscc={readSiteText(credMod, 'uscc', 'en', tenant.uscc)}
        founded={readSiteText(credMod, 'founded', 'en', tenant.founded)}
        addressShort={tenant.addressShort}
        trademarkTitle={readSiteText(credMod, 'trademark_title', 'en', 'Huoshan HS Mark')}
        trademarkNote={readSiteText(
          credMod,
          'trademark_note',
          'en',
          'The flame-and-mountain HS mark identifies products made at our Ningbo plant and is available for private-label co-branding on request.',
        )}
      />
      <GroupedFaq
        eyebrowText={readSiteText(faqMod, 'eyebrow', 'en', 'Procurement FAQ')}
        heading={readSiteText(faqMod, 'heading', 'en', 'Answers for buyers, grouped by topic')}
        faqs={faqsRaw.length ? faqsRaw : FAQS}
      />
      <RfqNews
        articles={articles}
        eyebrowText={readSiteText(rfqMod, 'eyebrow', 'en', 'Request for quotation')}
        heading={readSiteText(rfqMod, 'heading', 'en', 'Send your specification to the factory')}
        address={tenant.address}
        phones={tenant.phones}
        email={tenant.email}
        productOptions={productOptions}
      />
    </>
  )

  return snapshot ? <div data-hq-content-version={snapshot.version}>{content}</div> : content
}
