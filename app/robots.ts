import { headers } from 'next/headers'
import type { MetadataRoute } from 'next'
import { getPublicTenantConfig } from '@/lib/data-queries'
import { buildHostRobotsRules } from '@/lib/seo/host-guard'

export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const [reqHeaders, tenant] = await Promise.all([headers(), getPublicTenantConfig()])
  const requestHost = reqHeaders.get('host') || tenant.domain
  return buildHostRobotsRules({
    requestHost,
    canonicalHost: tenant.domain,
  })
}
