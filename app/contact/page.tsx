import type { Metadata } from 'next'
import { Mail, MapPin, Phone } from 'lucide-react'
import { PageHero } from '@/components/site/page-hero'
import { RfqForm } from '@/components/site/rfq-form'
import { getPublicProducts, getPublicTenantConfig } from '@/lib/data-queries'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo/host-guard'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo/schema'
import { siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const cmsMeta = await siteContentMetadata('/contact', 'en')
  return {
    ...cmsMeta,
    title: clampSeoText(typeof cmsMeta.title === 'string' && cmsMeta.title ? cmsMeta.title : 'Contact & RFQ', 65),
    description: clampSeoText(
      typeof cmsMeta.description === 'string' && cmsMeta.description
        ? cmsMeta.description
        : 'Contact our Ningbo plant directly and send a specification-linked request for quotation.',
      155,
    ),
    alternates: { canonical: '/contact' },
  }
}

export default async function ContactPage() {
  const [tenant, products] = await Promise.all([getPublicTenantConfig('en'), getPublicProducts('en')])
  const host = resolveCanonicalFormalHost(tenant.domain) ?? tenant.domain
  const baseUrl = `https://${host}`
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: `${baseUrl}/` },
    { name: 'Contact', url: `${baseUrl}/contact` },
  ])
  const productOptions = products.map((p) => ({
    slug: p.slug,
    sku: p.sku,
    name: p.name,
    moq: p.moq,
  }))

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
      <PageHero
        eyebrowText="Contact"
        title="Talk to the factory directly"
        description="Send your SKUs, quantities and customization needs. Your Quote Tray selection is attached automatically."
        crumbs={[{ href: '/contact', label: 'Contact' }]}
      />
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 md:px-6 md:py-16 lg:grid-cols-[360px_1fr]">
        <aside aria-label="Contact channels" className="flex flex-col gap-5">
          <div className="flex gap-3 rounded-xl border border-border p-5">
            <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            <div>
              <h2 className="text-sm font-semibold text-foreground">Factory address</h2>
              <p className="mt-1 text-base text-muted-foreground">{tenant.address}</p>
            </div>
          </div>
          <div className="flex gap-3 rounded-xl border border-border p-5">
            <Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            <div>
              <h2 className="text-sm font-semibold text-foreground">Phone</h2>
              <p className="mt-1 font-mono text-base tabular-nums text-muted-foreground">{tenant.phones.join(' / ')}</p>
            </div>
          </div>
          <div className="flex gap-3 rounded-xl border border-border p-5">
            <Mail className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            <div>
              <h2 className="text-sm font-semibold text-foreground">Email</h2>
              <a href={`mailto:${tenant.email}`} className="mt-1 block font-mono text-base tabular-nums text-muted-foreground hover:text-foreground">
                {tenant.email}
              </a>
            </div>
          </div>
        </aside>
        <section aria-labelledby="rfq-title" className="rounded-xl border border-border p-6 md:p-8">
          <h2 id="rfq-title" className="text-2xl font-extrabold tracking-tight text-foreground">
            Request for quotation
          </h2>
          <div className="mt-6">
            <RfqForm compact={false} productOptions={productOptions} />
          </div>
        </section>
      </div>
    </>
  )
}
