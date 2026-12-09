import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/site/page-hero'
import { COMPANY_PHOTOS } from '@/lib/data'
import { getPublicTenantConfig } from '@/lib/data-queries'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo/host-guard'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo/schema'
import { findSiteModule, readSiteText } from '@/lib/site-content/helpers'
import { getSiteContentSafe, siteContentMetadata } from '@/lib/site-content/site-content'
import { btn } from '@/lib/ui'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const cmsMeta = await siteContentMetadata('/about', 'en')
  return {
    ...cmsMeta,
    title: clampSeoText(typeof cmsMeta.title === 'string' && cmsMeta.title ? cmsMeta.title : 'About Us', 65),
    description: clampSeoText(
      typeof cmsMeta.description === 'string' && cmsMeta.description
        ? cmsMeta.description
        : 'Ningbo Haishu Huoshan Leisure Products Co., Ltd. has manufactured pet agility tunnels, cat tunnels and tents in Ningbo since 2006.',
      155,
    ),
    alternates: { canonical: '/about' },
  }
}

const FACTS = [
  ['Founded', '2006'],
  ['Plant area', '2,018 m²'],
  ['Monthly output', '50,000 pcs'],
  ['Configurable specs', '200+'],
]

export default async function AboutPage() {
  const [tenant, snapshot] = await Promise.all([getPublicTenantConfig('en'), getSiteContentSafe('en')])
  const host = resolveCanonicalFormalHost(tenant.domain) ?? tenant.domain
  const baseUrl = `https://${host}`
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: `${baseUrl}/` },
    { name: 'About', url: `${baseUrl}/about` },
  ])
  const heroMod = findSiteModule(snapshot, '/about', 'hero')
  const title = readSiteText(heroMod, 'title', 'en', 'Making pet play gear in Ningbo since 2006')
  const desc = readSiteText(
    heroMod,
    'description',
    'en',
    'A specialized manufacturer of pet agility tunnels, foldable cat tunnels, pop-up mesh tents, sponge lounge beds and clip-on small-pet hammocks.',
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
      <PageHero eyebrowText="About" title={title} description={desc} crumbs={[{ href: '/about', label: 'About' }]} />
      <div className="mx-auto w-full max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-4 text-lg leading-relaxed text-muted-foreground">
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground">Our story</h2>
            <p>
              {tenant.legalNameEn} was founded on {tenant.founded} in Haishu District, Ningbo. We started with soft-sided play products and have grown into a
              focused supplier of tunnels, tents, beds and hammocks for pets.
            </p>
            <p>
              Today the plant covers 2,018 m² and produces about 50,000 pieces a month across 200+ configurable specifications, so buyers can start from a
              proven structure and adapt size, fabric, color and print.
            </p>
            <p>
              Our flame-and-mountain HS mark is registered, and every shipment is prepared directly from our Ningbo plant.
            </p>
          </div>
          <img src={tenant.workshopUrls[4] || COMPANY_PHOTOS[4]} alt="High-speed industrial sewing workshop floor at Ningbo plant" className="aspect-[4/3] w-full rounded-xl border border-border object-cover" />
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4">
          {FACTS.map(([k, v]) => (
            <div key={k} className="bg-background p-6">
              <dd className="font-mono text-3xl font-semibold tabular-nums text-foreground">{v}</dd>
              <dt className="mt-1 text-sm text-muted-foreground">{k}</dt>
            </div>
          ))}
        </dl>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground">Facility profile</h2>
            <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
              Cutting, high-speed sewing, finishing, stock sorting and export packing share one site, keeping sample revisions and batch runs tight.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground">Export commitment</h2>
            <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
              We plan for container programs with 20–45 day lead times, in-process QC, and support for third-party inspection and test reports on request.
            </p>
          </section>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4 rounded-xl border border-border p-6">
          <img src={tenant.logoUrl} alt="Huoshan HS mark" className="h-14 w-auto object-contain" />
          <p className="flex-1 text-base text-foreground">Ready to discuss an OEM program?</p>
          <Link href="/contact" className={btn.primary}>
            Contact the Factory
          </Link>
        </div>
      </div>
    </>
  )
}
