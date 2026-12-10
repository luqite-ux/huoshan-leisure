import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono, Nunito, Plus_Jakarta_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { AnalyticsEventsListener } from '@/components/site/analytics-listener'
import { SiteFooter } from '@/components/site/footer'
import { SiteHeader } from '@/components/site/header'
import { QuoteDrawer } from '@/components/site/quote-drawer'
import { getPublicCategories, getPublicProducts, getPublicTenantConfig } from '@/lib/data-queries'
import { QuoteProvider } from '@/lib/quote-context'
import { buildHostAwareRobotsMetadata, clampSeoText, isVercelPreviewHost, resolveCanonicalFormalHost } from '@/lib/seo/host-guard'
import { buildOrganizationAndWebsiteSchema, serializeJsonLd } from '@/lib/seo/schema'
import { findSiteModule, readSiteList, readSiteText, readSiteTypography } from '@/lib/site-content/helpers'
import { getSiteContentSafe, isSitePreviewEnabled } from '@/lib/site-content/site-content'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' })
const nunito = Nunito({ subsets: ['latin'], weight: ['600', '700', '800', '900'], variable: '--font-nunito', display: 'swap' })
const jbm = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jbm', display: 'swap' })

export async function generateMetadata(): Promise<Metadata> {
  const [tenant, preview] = await Promise.all([getPublicTenantConfig('en'), isSitePreviewEnabled()])
  const formalHost = resolveCanonicalFormalHost(tenant.domain)
  const effectiveHost = formalHost ?? tenant.domain
  const siteUrl = `https://${effectiveHost}`
  const isPreviewEnv = preview || !formalHost || isVercelPreviewHost(effectiveHost)

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: clampSeoText(tenant.siteTitle, 65),
      template: `%s | ${tenant.brandName}`,
    },
    description: clampSeoText(tenant.siteDescription, 155),
    keywords: tenant.seoKeywords,
    robots: isPreviewEnv
      ? { index: false, follow: false }
      : buildHostAwareRobotsMetadata({ requestHost: formalHost, canonicalHost: formalHost }),
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/favicon-512.png', type: 'image/png', sizes: '512x512' },
      ],
      shortcut: ['/favicon.ico'],
      apple: [{ url: '/apple-touch-icon.png', type: 'image/png', sizes: '180x180' }],
    },
    openGraph: {
      title: clampSeoText(tenant.seoTitle, 65),
      description: clampSeoText(tenant.seoDescription, 155),
      type: 'website',
      siteName: tenant.legalNameEn,
      url: siteUrl,
      locale: 'en_US',
      images: [tenant.bannerUrls[0] || tenant.logoUrl],
    },
  }
}

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [tenant, categories, products, isPreview, snapshot] = await Promise.all([
    getPublicTenantConfig('en'),
    getPublicCategories('en'),
    getPublicProducts('en'),
    isSitePreviewEnabled(),
    getSiteContentSafe('en'),
  ])

  const host = resolveCanonicalFormalHost(tenant.domain) ?? tenant.domain
  const siteUrl = `https://${host}`
  const navMod = findSiteModule(snapshot, '/', 'navigation')
  const navStyle = readSiteTypography(navMod, 'nav_item')
  const navListRaw = readSiteList(navMod, 'items')
  const navItems = navListRaw
    .map((row) => ({
      href: typeof row.href === 'string' && row.href.trim() ? row.href.trim() : '',
      label: readSiteText({ key: 'row', type: 'row', values: row }, 'label', 'en', ''),
    }))
    .filter((item) => item.href && item.label)

  const headerProducts = products.map((p) => ({
    slug: p.slug,
    sku: p.sku,
    name: p.name,
    category: p.category,
  }))
  const drawerProducts = products.map((p) => ({
    slug: p.slug,
    sku: p.sku,
    name: p.name,
    img1: p.img1,
    moq: p.moq,
  }))

  const orgSchema = buildOrganizationAndWebsiteSchema({
    siteUrl,
    legalName: tenant.legalNameEn,
    brandName: tenant.brandName,
    logoUrl: tenant.logoUrl,
    email: tenant.email,
    telephone: tenant.phones[0],
    address: {
      streetAddress: '169 Huishi Road, Jishigang Town',
      addressLocality: 'Haishu District, Ningbo',
      addressRegion: 'Zhejiang',
      addressCountry: 'CN',
    },
  })

  const adminUrl = (process.env.NEXT_PUBLIC_ADMIN_URL?.trim() || 'https://admin.globle-trade.com').replace(/\/+$/, '')
  const analyticsSrc =
    !isPreview && tenant.tenantId
      ? `${adminUrl}/api/public/analytics.js?tenantId=${encodeURIComponent(tenant.tenantId)}`
      : null

  return (
    <html lang="en" suppressHydrationWarning className={`${jakarta.variable} ${nunito.variable} ${jbm.variable} bg-background`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js-anim');" }} />
      </head>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgSchema) }}
        />
        {isPreview ? (
          <div className="sticky top-0 z-[60] flex flex-wrap items-center justify-between gap-3 border-b border-border bg-accent px-4 py-2 text-sm text-foreground">
            <span>Site content draft preview active — changes shown here are unpublished.</span>
            <form method="POST" action="/api/site-content/exit-preview">
              <button
                type="submit"
                className="rounded-md border border-border bg-background px-3 py-1 font-medium text-foreground hover:bg-accent"
              >
                Exit preview
              </button>
            </form>
          </div>
        ) : null}
        <QuoteProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            Skip to content
          </a>
          <SiteHeader
            logoUrl={tenant.logoUrl}
            brandName={tenant.brandName}
            legalName={tenant.legalNameEn}
            categories={categories}
            products={headerProducts}
            navItems={navItems}
            navStyle={navStyle}
          />
          <main id="main">{children}</main>
          <SiteFooter
            logoUrl={tenant.logoUrl}
            brandName={tenant.brandName}
            legalName={tenant.legalNameEn}
            address={tenant.address}
            email={tenant.email}
            phones={tenant.phones}
            categories={categories}
          />
          <QuoteDrawer productCatalog={drawerProducts} />
        </QuoteProvider>
        <AnalyticsEventsListener />
        {analyticsSrc ? <script src={analyticsSrc} async /> : null}
        {process.env.VERCEL === '1' && !isPreview && <Analytics framework="next" />}
      </body>
    </html>
  )
}
