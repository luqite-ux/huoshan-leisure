import type { Metadata } from 'next'
import { FieldImage } from '@/components/site/field-image'
import { PageHero } from '@/components/site/page-hero'
import { BUYERS, OUTDOOR_ALL } from '@/lib/data'
import { getPublicTenantConfig } from '@/lib/data-queries'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo/host-guard'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo/schema'
import { findSiteModule, readSiteText } from '@/lib/site-content/helpers'
import { getSiteContentSafe, siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const cmsMeta = await siteContentMetadata('/cases', 'en')
  return {
    ...cmsMeta,
    title: clampSeoText(typeof cmsMeta.title === 'string' && cmsMeta.title ? cmsMeta.title : 'Cases & Field Deployments', 65),
    description: clampSeoText(
      typeof cmsMeta.description === 'string' && cmsMeta.description
        ? cmsMeta.description
        : 'Outdoor field scenes and buyer channels for Huoshan Leisure pet tunnels, tents, cozy beds and small-pet hammocks.',
      155,
    ),
    alternates: { canonical: '/cases' },
  }
}

export default async function CasesPage() {
  const [tenant, snapshot] = await Promise.all([getPublicTenantConfig('en'), getSiteContentSafe('en')])
  const host = resolveCanonicalFormalHost(tenant.domain) ?? tenant.domain
  const baseUrl = `https://${host}`
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: `${baseUrl}/` },
    { name: 'Cases', url: `${baseUrl}/cases` },
  ])
  const heroMod = findSiteModule(snapshot, '/cases', 'hero')
  const title = readSiteText(heroMod, 'title', 'en', 'Field deployments and buyer verticals')
  const desc = readSiteText(
    heroMod,
    'description',
    'en',
    'Our tunnels and tents on real lawns, paired with the four buyer channels we support.',
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
      <PageHero eyebrowText="Cases" title={title} description={desc} crumbs={[{ href: '/cases', label: 'Cases' }]} />
      <div className="mx-auto w-full max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <h2 className="text-2xl font-extrabold tracking-tight text-foreground">Buyer verticals</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {BUYERS.map((b) => (
            <li key={b.title} className="rounded-xl border border-border bg-background p-5">
              <h3 className="font-heading text-base font-bold text-foreground">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
            </li>
          ))}
        </ul>

        <h2 className="mt-16 text-2xl font-extrabold tracking-tight text-foreground">Outdoor field gallery</h2>
        <p className="mt-2 text-base text-muted-foreground">Select any deployment photo below to inspect the matching OEM specification sheet.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {OUTDOOR_ALL.map((n) => (
            <FieldImage key={n} n={n} />
          ))}
        </div>
      </div>
    </>
  )
}
