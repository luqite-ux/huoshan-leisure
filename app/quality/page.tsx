import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { QcCheckpoints, RegistryCard, TrademarkCard } from '@/components/site/credentials'
import { getPublicTenantConfig } from '@/lib/data-queries'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo/host-guard'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo/schema'
import { findSiteModule, readSiteText } from '@/lib/site-content/helpers'
import { getSiteContentSafe, siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const cmsMeta = await siteContentMetadata('/quality', 'en')
  return {
    ...cmsMeta,
    title: clampSeoText(typeof cmsMeta.title === 'string' && cmsMeta.title ? cmsMeta.title : 'Quality & Credentials', 65),
    description: clampSeoText(
      typeof cmsMeta.description === 'string' && cmsMeta.description
        ? cmsMeta.description
        : 'Registered Huoshan HS trademark, enterprise registry facts and the in-process QC protocol used at the Ningbo plant.',
      155,
    ),
    alternates: { canonical: '/quality' },
  }
}

const PROCESS = [
  ['Cutting', 'In-process QC', 'Panel size and pattern check against the approved sample'],
  ['Sewing', 'In-process QC', 'Seam, frame sleeve and print alignment check'],
  ['Finishing', 'In-process QC', 'Frame fit, fold test and cosmetic check'],
  ['Pre-shipment', 'Reports on request', 'Test reports and photos prepared for your required standards'],
  ['Loading', '3rd-party inspection supported', 'Inspector access to cartons before the container is closed'],
]

export default async function QualityPage() {
  const [tenant, snapshot] = await Promise.all([getPublicTenantConfig('en'), getSiteContentSafe('en')])
  const host = resolveCanonicalFormalHost(tenant.domain) ?? tenant.domain
  const baseUrl = `https://${host}`
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: `${baseUrl}/` },
    { name: 'Quality', url: `${baseUrl}/quality` },
  ])
  const heroMod = findSiteModule(snapshot, '/quality', 'hero')
  const title = readSiteText(heroMod, 'title', 'en', 'Credentials and a transparent QC process')
  const desc = readSiteText(
    heroMod,
    'description',
    'en',
    'Our registry details are public, and every checkpoint below can be witnessed by your own inspector.',
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
      <PageHero eyebrowText="Quality" title={title} description={desc} crumbs={[{ href: '/quality', label: 'Quality' }]} />
      <div className="mx-auto w-full max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-6 lg:grid-cols-3">
          <TrademarkCard logoUrl={tenant.logoUrl} />
          <RegistryCard name={tenant.legalNameEn} uscc={tenant.uscc} founded={tenant.founded} addressShort={tenant.addressShort} />
          <QcCheckpoints />
        </div>

        <h2 className="mt-16 text-2xl font-extrabold tracking-tight text-foreground">QC process by stage</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <caption className="sr-only">QC process stages</caption>
            <thead>
              <tr className="bg-accent text-foreground">
                {['Stage', 'Checkpoint', 'What is checked'].map((h) => (
                  <th key={h} scope="col" className="border-b border-border px-4 py-3 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PROCESS.map(([stage, cp, what]) => (
                <tr key={stage} className="border-b border-border last:border-0">
                  <th scope="row" className="px-4 py-3 font-semibold text-foreground">
                    {stage}
                  </th>
                  <td className="px-4 py-3 text-foreground">{cp}</td>
                  <td className="px-4 py-3 text-muted-foreground">{what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
