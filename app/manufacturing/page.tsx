import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { Reveal } from '@/components/site/reveal'
import { COMPANY_PHOTOS, FACTORY_DEPARTMENTS, WORKSHOP_ARCHIVE_ITEMS } from '@/lib/data'
import { getPublicTenantConfig } from '@/lib/data-queries'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo/host-guard'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo/schema'
import { findSiteModule, readSiteText } from '@/lib/site-content/helpers'
import { getSiteContentSafe, siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const cmsMeta = await siteContentMetadata('/manufacturing', 'en')
  return {
    ...cmsMeta,
    title: clampSeoText(typeof cmsMeta.title === 'string' && cmsMeta.title ? cmsMeta.title : 'Factory & Manufacturing', 65),
    description: clampSeoText(
      typeof cmsMeta.description === 'string' && cmsMeta.description
        ? cmsMeta.description
        : 'Tour our 2,018 m² Ningbo plant: sales coordination, cutting tables, spring-steel framing, high-speed sewing and export packing.',
      155,
    ),
    alternates: { canonical: '/manufacturing' },
  }
}

const CAPACITY = [
  ['Plant area', '2,018 m²'],
  ['Monthly output', '50,000 pcs'],
  ['Monthly production value', '1,000,000 RMB (~40,000 RMB/day)'],
  ['Configurable specs', '200+'],
  ['Sample lead time', '7–10 days'],
  ['General lead time', '20 days'],
  ['Standard bulk lead time', '30–45 days'],
]

export default async function ManufacturingPage() {
  const [tenant, snapshot] = await Promise.all([getPublicTenantConfig('en'), getSiteContentSafe('en')])
  const host = resolveCanonicalFormalHost(tenant.domain) ?? tenant.domain
  const baseUrl = `https://${host}`
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: `${baseUrl}/` },
    { name: 'Factory', url: `${baseUrl}/manufacturing` },
  ])
  const heroMod = findSiteModule(snapshot, '/manufacturing', 'hero')
  const title = readSiteText(heroMod, 'title', 'en', 'One plant, from fabric roll to packed carton')
  const desc = readSiteText(
    heroMod,
    'description',
    'en',
    'Sales coordination, material cutting, high-speed sewing, batch sorting and export packing run under one roof at 169 Huishi Road in Ningbo.',
  )
  const workshopPhotos = tenant.workshopUrls.length === 8 ? tenant.workshopUrls : COMPANY_PHOTOS

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
      <PageHero eyebrowText="Factory" title={title} description={desc} crumbs={[{ href: '/manufacturing', label: 'Factory' }]} />
      <div className="mx-auto w-full max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <h2 className="text-2xl font-extrabold tracking-tight text-foreground">Capacity breakdown</h2>
        <table className="mt-4 w-full overflow-hidden rounded-xl border border-border text-left text-sm">
          <caption className="sr-only">Plant capacity summary</caption>
          <tbody>
            {CAPACITY.map(([k, v]) => (
              <tr key={k} className="border-b border-border last:border-0">
                <th scope="row" className="w-1/2 bg-accent px-4 py-3 font-semibold text-foreground">
                  {k}
                </th>
                <td className="px-4 py-3 font-mono tabular-nums text-foreground">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2 className="mt-16 text-2xl font-extrabold tracking-tight text-foreground">Four operational departments</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {FACTORY_DEPARTMENTS.map((d, i) => (
            <Reveal key={d.title} delay={(i % 2) * 80}>
              <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background">
                <img src={workshopPhotos[d.photos[0]]} alt={`${d.title} area at Ningbo plant`} loading="eager" decoding="sync" className="aspect-[16/9] w-full object-cover" />
                <div className="flex flex-1 flex-col p-5">
                  <span className="font-mono text-xs font-semibold tabular-nums text-primary">{d.metric}</span>
                  <h3 className="mt-1 font-heading text-lg font-bold text-foreground">{d.title}</h3>
                  <p className="mt-1 flex-1 text-base leading-relaxed text-muted-foreground">{d.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <h2 className="mt-16 text-2xl font-extrabold tracking-tight text-foreground">Workshop photo tour</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WORKSHOP_ARCHIVE_ITEMS.map((item, i) => (
            <li key={item.src}>
              <Reveal delay={(i % 4) * 60} className="h-full">
                <figure className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background">
                  <img src={workshopPhotos[i] || item.src} alt={item.caption} loading="eager" decoding="sync" className="aspect-[4/3] w-full object-cover" />
                  <figcaption className="flex flex-1 flex-col justify-between border-t border-border p-3.5">
                    <span className="font-heading text-sm font-bold text-foreground">{item.title}</span>
                    <span className="mt-1 text-xs text-muted-foreground">{item.caption}</span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
