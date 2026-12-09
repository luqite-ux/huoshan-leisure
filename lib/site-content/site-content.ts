import 'server-only'
import { cache } from 'react'
import { cookies, draftMode } from 'next/headers'
import { loadSiteSnapshot, type AdapterConfig, type SiteSnapshot } from './transport'
import { PREVIEW_COOKIE } from './preview-protection'

export { PREVIEW_COOKIE }

export function adapterConfig(): AdapterConfig {
  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL?.trim() || 'https://admin.globle-trade.com'
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()
  const domain = process.env.SITE_CONTENT_DOMAIN?.trim()
  const integrationKey = process.env.SITE_CONTENT_INTEGRATION_KEY?.trim()
  if (!tenantId || !domain || !integrationKey) {
    throw new Error('Site content adapter is not configured')
  }
  return { adminUrl, tenantId, domain, integrationKey }
}

export async function isSitePreviewEnabled(): Promise<boolean> {
  try {
    return (await draftMode()).isEnabled
  } catch {
    return false
  }
}

export async function getPreviewSessionToken(): Promise<string | null> {
  if (!(await isSitePreviewEnabled())) return null
  return (await cookies()).get(PREVIEW_COOKIE)?.value ?? null
}

export const getSiteContent = cache(async (locale = 'en'): Promise<SiteSnapshot | null> => {
  const session = await getPreviewSessionToken()
  return loadSiteSnapshot(adapterConfig(), locale, session)
})

export const getSiteContentSafe = cache(async (locale = 'en'): Promise<SiteSnapshot | null> => {
  try {
    return await getSiteContent(locale)
  } catch {
    return null
  }
})

export async function siteContentMetadata(path: string, locale = 'en') {
  try {
    const snapshot = await getSiteContentSafe(locale)
    const page = snapshot?.pages.find((p) => p.path === path)
    const seo = page?.modules.find((m) => m.type === 'seo')?.values
    const preview = await isSitePreviewEnabled()
    return {
      ...(typeof seo?.title === 'string' && seo.title ? { title: seo.title } : {}),
      ...(typeof seo?.description === 'string' && seo.description ? { description: seo.description } : {}),
      ...(preview ? { robots: { index: false, follow: false } } : {}),
    }
  } catch {
    return {}
  }
}
