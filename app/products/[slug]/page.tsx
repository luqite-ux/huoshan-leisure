import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { PageHero } from '@/components/site/page-hero'
import { PrintButton } from '@/components/site/print-button'
import { RfqForm } from '@/components/site/rfq-form'
import { AddToTray } from '@/components/products/add-to-tray'
import { FieldImage } from '@/components/site/field-image'
import {
  getPublicProductBySlug,
  getPublicProducts,
  getPublicTenantConfig,
  loadEntryRedirectSafe,
} from '@/lib/data-queries'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo/host-guard'
import { buildB2BProductSchema, buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo/schema'
import { btn } from '@/lib/ui'

export const revalidate = 60

export async function generateStaticParams() {
  const products = await getPublicProducts('en')
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = await getPublicProductBySlug(slug, 'en')
  if (!p) return { title: 'Product not found' }
  const title = clampSeoText(p.seoTitle || `${p.sku} ${p.name} | Huoshan Leisure`, 65)
  const description = clampSeoText(p.seoDescription || `${p.summary} MOQ ${p.moq}pcs. OEM and ODM supported.`, 155)
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/products/${p.slug}` },
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [p, products, tenant] = await Promise.all([
    getPublicProductBySlug(slug, 'en'),
    getPublicProducts('en'),
    getPublicTenantConfig('en'),
  ])
  if (!p) {
    const redirected = await loadEntryRedirectSafe('product', slug)
    if (redirected && redirected !== slug) {
      permanentRedirect(`/products/${redirected}`)
    }
    notFound()
  }

  const host = resolveCanonicalFormalHost(tenant.domain) ?? tenant.domain
  const baseUrl = `https://${host}`
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: `${baseUrl}/` },
    { name: 'Products', url: `${baseUrl}/products` },
    { name: p.sku, url: `${baseUrl}/products/${p.slug}` },
  ])
  const productSchema = buildB2BProductSchema({
    name: p.name,
    sku: p.sku,
    url: `${baseUrl}/products/${p.slug}`,
    image: p.galleryUrls.length ? p.galleryUrls : [p.img1, p.img2],
    brandName: tenant.brandName,
    manufacturerName: tenant.legalNameEn,
    description: p.overview || p.summary,
    category: p.categoryName,
    additionalProperty: p.specs.map((s) => ({ name: s.label, value: s.value })),
  })

  const productOptions = products.map((item) => ({
    slug: item.slug,
    sku: item.sku,
    name: item.name,
    moq: item.moq,
  }))

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(productSchema) }} />
      <PageHero
        eyebrowText={p.sku}
        title={p.name}
        description={p.summary}
        crumbs={[
          { href: '/products', label: 'Products' },
          { href: `/products/${p.slug}`, label: p.sku },
        ]}
      />
      <div className="mx-auto w-full max-w-7xl px-4 py-10 md:px-6 md:py-14">
        <div className="grid gap-8 lg:grid-cols-2">
          {(p.galleryUrls.length ? p.galleryUrls : [p.img1, p.img2]).map((src, i) => (
            <figure key={`${src}-${i}`} className="overflow-hidden rounded-xl border border-border bg-background">
              <img src={src} alt={`${p.name}, studio view ${i + 1}`} className="aspect-square w-full bg-background object-contain p-6" />
              <figcaption className="border-t border-border px-4 py-2 font-mono text-xs tabular-nums text-muted-foreground">
                {p.sku} / view {i + 1}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_380px]">
          <div>
            {p.overview ? (
              <p className="mb-6 text-base leading-relaxed text-muted-foreground">{p.overview}</p>
            ) : null}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-extrabold tracking-tight text-foreground">Specification sheet</h2>
              <div className="flex flex-wrap gap-2">
                <AddToTray slug={p.slug} />
                <PrintButton />
              </div>
            </div>
            <div className="mt-4 overflow-hidden rounded-xl border border-border">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">Specification sheet for {p.sku}</caption>
                <tbody>
                  {p.specs.map((row) => (
                    <tr key={row.label} className="border-b border-border last:border-0">
                      <th scope="row" className="w-2/5 bg-accent px-4 py-3 font-semibold text-foreground">
                        {row.label}
                      </th>
                      <td className="px-4 py-3 font-mono tabular-nums text-foreground">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-8 font-heading text-lg font-bold text-foreground">Key construction features</h3>
            <ul className="mt-3 grid gap-2 text-base text-muted-foreground sm:grid-cols-3">
              {p.features.map((f) => (
                <li key={f} className="rounded-lg border border-border p-3 text-sm text-foreground">
                  {f}
                </li>
              ))}
            </ul>

            {p.applications.length ? (
              <>
                <h3 className="mt-8 font-heading text-lg font-bold text-foreground">Buyer applications</h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                  {p.applications.map((app) => (
                    <li key={app} className="rounded-lg border border-border bg-background p-3 text-sm text-muted-foreground">
                      {app}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            <p className="mt-6 text-sm text-muted-foreground">
              Figures are factory reference values. Exact dimensions, weights and materials are confirmed on your quotation.
            </p>
          </div>

          <aside id="rfq" aria-label="Request a quotation" className="rounded-xl border border-border bg-background p-6 print:hidden lg:sticky lg:top-24 lg:self-start">
            <h2 className="font-heading text-xl font-bold text-foreground">Request a quotation for {p.sku}</h2>
            <div className="mt-4">
              <RfqForm defaultSkus={[p.slug]} productOptions={productOptions} compact />
            </div>
          </aside>
        </div>

        <section className="mt-14 print:hidden" aria-labelledby="field-heading">
          <h2 id="field-heading" className="text-2xl font-extrabold tracking-tight text-foreground">
            Outdoor field scenes
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {p.outdoorScenes.map((n) => (
              <FieldImage key={n} n={n} />
            ))}
          </div>
          <Link href="/cases" className={`${btn.outline} mt-6`}>
            See all field deployments
          </Link>
        </section>
      </div>
    </>
  )
}
