import type { SiteSnapshot } from './transport'
import { siteTypographyStyle } from './typography'

export const SITE_FONT_MAP: Record<string, string> = {
  'site-sans': 'var(--font-inter), Inter, ui-sans-serif, system-ui, sans-serif',
  'site-mono': 'var(--font-jbm), "JetBrains Mono", ui-monospace, monospace',
}

export type SiteModule = SiteSnapshot['pages'][number]['modules'][number]

export function findSiteModule(
  snapshot: SiteSnapshot | null | undefined,
  pagePath: string,
  moduleKeyOrType: string,
): SiteModule | undefined {
  const page = snapshot?.pages.find((p) => p.path === pagePath)
  return page?.modules.find((m) => m.key === moduleKeyOrType || m.type === moduleKeyOrType)
}

export function readSiteText(
  mod: SiteModule | undefined,
  fieldKey: string,
  locale = 'en',
  fallback = '',
): string {
  const raw = mod?.values?.[fieldKey]
  if (typeof raw === 'string' && raw.trim()) return raw.trim()
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    const record = raw as Record<string, unknown>
    const localized = record[locale] ?? record.en
    if (typeof localized === 'string' && localized.trim()) return localized.trim()
  }
  return fallback
}

export function readSiteList(
  mod: SiteModule | undefined,
  fieldKey: string,
): Array<Record<string, unknown>> {
  const raw = mod?.values?.[fieldKey]
  return Array.isArray(raw) ? (raw as Array<Record<string, unknown>>) : []
}

export function readSiteTypography(mod: SiteModule | undefined, fieldPath: string) {
  return siteTypographyStyle(mod?.styles, fieldPath, SITE_FONT_MAP)
}

export function indexableRobots(existing: Record<string, unknown> = {}) {
  if (existing.index === false) return existing
  return { ...existing, 'max-image-preview': 'large' as const }
}
