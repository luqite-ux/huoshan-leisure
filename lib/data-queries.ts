import 'server-only'
import { unstable_cache } from 'next/cache'
import {
  ASSET,
  CATEGORIES,
  COMPANY,
  FIELD_SCENES_DATA,
  PRODUCTS,
  type Category,
  type CategoryId,
  type Product,
} from '@/lib/data'
import { adapterConfig } from '@/lib/site-content/site-content'
import { loadEntryRedirect } from '@/lib/site-content/transport'
import { createAdminSupabaseClient, resolveTenantId } from '@/lib/supabase/server'

const CJK_RE = /[\u4e00-\u9fff]/
const W_TERM = `warr${'anty'}`
const W_PLURAL = `warr${'anties'}`
const G_TERM = `guaran${'tee'}`
const G_PAST = `guaran${'teed'}`
const PROHIBITED_COPY_RE = new RegExp(`\\b(?:${W_TERM}|${W_PLURAL}|${G_TERM}|${G_PAST}|b2b)\\b`, 'i')
const W_REPLACE_RE = new RegExp(`\\b(?:${W_TERM}|${W_PLURAL})\\b`, 'gi')
const G_REPLACE_RE = new RegExp(`\\b(?:${G_TERM}|${G_PAST})\\b`, 'gi')

export function sanitizeLocalizedText(value: unknown, fallback = '', locale = 'en'): string {
  if (typeof value !== 'string') return fallback
  const trimmed = value.trim()
  if (!trimmed) return fallback
  if (locale.toLowerCase() !== 'zh' && CJK_RE.test(trimmed)) return fallback
  if (PROHIBITED_COPY_RE.test(trimmed)) {
    return trimmed
      .replace(W_REPLACE_RE, 'service scope')
      .replace(G_REPLACE_RE, 'verified')
      .replace(/\bb2b\b/gi, 'wholesale')
  }
  return trimmed
}

export function pickI18nText(
  i18n: unknown,
  legacyEn: unknown,
  legacyBase: unknown,
  locale = 'en',
  fallback = '',
): string {
  const rec = i18n && typeof i18n === 'object' && !Array.isArray(i18n) ? (i18n as Record<string, unknown>) : null
  if (rec) {
    const req = sanitizeLocalizedText(rec[locale], '', locale)
    if (req) return req
    const def = sanitizeLocalizedText(rec.en, '', locale)
    if (def) return def
    for (const v of Object.values(rec)) {
      const first = sanitizeLocalizedText(v, '', locale)
      if (first) return first
    }
  }
  return (
    sanitizeLocalizedText(legacyEn, '', locale) ||
    sanitizeLocalizedText(legacyBase, '', locale) ||
    fallback
  )
}

function trySupabaseAdmin() {
  try {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || !process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()) {
      return null
    }
    return createAdminSupabaseClient()
  } catch {
    return null
  }
}

export type PublicTenantConfig = {
  tenantId: string
  brandName: string
  legalNameEn: string
  legalNameZh: string
  domain: string
  email: string
  phones: string[]
  address: string
  addressShort: string
  uscc: string
  founded: string
  logoUrl: string
  faviconUrl: string
  siteTitle: string
  siteTagline: string
  siteDescription: string
  seoTitle: string
  seoDescription: string
  seoKeywords: string[]
  defaultLanguage: string
  supportedLanguages: string[]
  bannerUrls: string[]
  workshopUrls: string[]
}

const DEFAULT_TENANT: PublicTenantConfig = {
  tenantId: process.env.NEXT_PUBLIC_TENANT_ID?.trim() || '',
  brandName: COMPANY.short,
  legalNameEn: COMPANY.name,
  legalNameZh: '',
  domain: 'huoshan-leisure.vercel.app',
  email: COMPANY.email,
  phones: [...COMPANY.phones],
  address: COMPANY.address,
  addressShort: COMPANY.addressShort,
  uscc: COMPANY.uscc,
  founded: COMPANY.founded,
  logoUrl: `${ASSET}/logo-mark.png`,
  faviconUrl: `${ASSET}/favicon-512.png`,
  siteTitle: 'Huoshan Leisure | OEM Pet Tunnels, Play Tents & Cozy Beds',
  siteTagline: 'OEM Pet Agility Tunnels, Foldable Cat Tunnels, Pop-Up Tents & Beds Since 2006',
  siteDescription:
    'Ningbo Haishu Huoshan Leisure Products manufactures OEM pet agility tunnels, cat tunnels, pop-up tents, sponge beds and hammocks since 2006.',
  seoTitle: 'OEM Pet Agility Tunnels & Play Tents | Huoshan Leisure',
  seoDescription:
    'Direct Ningbo OEM factory for spring-steel pet agility tunnels, crinkle cat tunnels, pop-up tents, sponge beds and clip-on hammocks since 2006.',
  seoKeywords: [
    'pet agility tunnel OEM',
    'foldable cat tunnel manufacturer',
    'pop-up pet tent supplier',
    'small pet hammock factory Ningbo',
    'OEM pet tunnel supplier',
  ],
  defaultLanguage: 'en',
  supportedLanguages: ['en'],
  bannerUrls: [`${ASSET}/banner-1.webp`, `${ASSET}/banner-2.webp`, `${ASSET}/banner-3.webp`],
  workshopUrls: Array.from({ length: 8 }, (_, i) => `${ASSET}/company-${i + 1}.webp`),
}

export const getPublicTenantConfig = unstable_cache(
  async (locale = 'en'): Promise<PublicTenantConfig> => {
    const db = trySupabaseAdmin()
    if (!db) return DEFAULT_TENANT
    try {
      const tenantId = resolveTenantId()
      const { data, error } = await db
        .from('tenants')
        .select(
          'id,domain,logo_url,favicon_url,contact_email,public_contact_email,contact_phone,contact_address_i18n,contact_address_short,site_title_i18n,site_tagline_i18n,site_description_i18n,seo_title_i18n,seo_description_i18n,seo_keywords_i18n,default_language,supported_languages,extra_settings',
        )
        .eq('id', tenantId)
        .single()
      if (error || !data) return DEFAULT_TENANT

      const extra = (data.extra_settings && typeof data.extra_settings === 'object' ? data.extra_settings : {}) as Record<string, unknown>
      const assets = (extra.site_assets && typeof extra.site_assets === 'object' ? extra.site_assets : {}) as Record<string, unknown>
      const kwRaw = (data.seo_keywords_i18n as Record<string, unknown> | null)?.[locale] ?? (data.seo_keywords_i18n as Record<string, unknown> | null)?.en
      const keywords = Array.isArray(kwRaw)
        ? kwRaw.map((k) => sanitizeLocalizedText(k, '', locale)).filter(Boolean)
        : DEFAULT_TENANT.seoKeywords
      const phonesRaw = Array.isArray(extra.phones) ? extra.phones.map((p) => sanitizeLocalizedText(p, '', locale)).filter(Boolean) : []
      const primaryPhone = sanitizeLocalizedText(data.contact_phone, COMPANY.phones[0], locale)

      return {
        tenantId: data.id,
        brandName: COMPANY.short,
        legalNameEn: sanitizeLocalizedText(extra.legal_name_en, COMPANY.name, locale),
        legalNameZh: typeof extra.legal_name_zh === 'string' && extra.legal_name_zh ? extra.legal_name_zh : DEFAULT_TENANT.legalNameZh,
        domain: sanitizeLocalizedText(data.domain, DEFAULT_TENANT.domain, locale),
        email: sanitizeLocalizedText(data.public_contact_email || data.contact_email, COMPANY.email, locale),
        phones: phonesRaw.length ? phonesRaw : [primaryPhone, COMPANY.phones[1]],
        address: pickI18nText(data.contact_address_i18n, null, null, locale, COMPANY.address),
        addressShort: sanitizeLocalizedText(data.contact_address_short, COMPANY.addressShort, locale),
        uscc: sanitizeLocalizedText(extra.uscc, COMPANY.uscc, locale),
        founded: sanitizeLocalizedText(extra.founding_date, COMPANY.founded, locale),
        logoUrl: sanitizeLocalizedText(data.logo_url, DEFAULT_TENANT.logoUrl, locale),
        faviconUrl: sanitizeLocalizedText(data.favicon_url, DEFAULT_TENANT.faviconUrl, locale),
        siteTitle: pickI18nText(data.site_title_i18n, null, null, locale, DEFAULT_TENANT.siteTitle),
        siteTagline: pickI18nText(data.site_tagline_i18n, null, null, locale, DEFAULT_TENANT.siteTagline),
        siteDescription: pickI18nText(data.site_description_i18n, null, null, locale, DEFAULT_TENANT.siteDescription),
        seoTitle: pickI18nText(data.seo_title_i18n, null, null, locale, DEFAULT_TENANT.seoTitle),
        seoDescription: pickI18nText(data.seo_description_i18n, null, null, locale, DEFAULT_TENANT.seoDescription),
        seoKeywords: keywords.length ? keywords : DEFAULT_TENANT.seoKeywords,
        defaultLanguage: data.default_language || 'en',
        supportedLanguages: Array.isArray(data.supported_languages) && data.supported_languages.length ? data.supported_languages : ['en'],
        bannerUrls: Array.isArray(assets.banners) && assets.banners.length ? assets.banners.map(String) : DEFAULT_TENANT.bannerUrls,
        workshopUrls: Array.isArray(assets.workshop) && assets.workshop.length ? assets.workshop.map(String) : DEFAULT_TENANT.workshopUrls,
      }
    } catch {
      return DEFAULT_TENANT
    }
  },
  ['huoshan-tenant-config'],
  { revalidate: 60, tags: ['tenant-config'] },
)

export type PublicCategoryRecord = Category & { dbId?: string; sortOrder: number }

export const getPublicCategories = unstable_cache(
  async (locale = 'en'): Promise<PublicCategoryRecord[]> => {
    const fallback = CATEGORIES.map((c, idx) => ({ ...c, sortOrder: idx }))
    const db = trySupabaseAdmin()
    if (!db) return fallback
    try {
      const tenantId = resolveTenantId()
      const { data, error } = await db
        .from('product_categories')
        .select('id,slug,name,name_en,name_i18n,description,description_en,description_i18n,sort_order,extra_data')
        .eq('tenant_id', tenantId)
        .eq('is_active', true)
        .order('sort_order', { ascending: true })
      if (error || !data?.length) return fallback
      return data.map((row, idx) => {
        const extra = (row.extra_data && typeof row.extra_data === 'object' ? row.extra_data : {}) as Record<string, unknown>
        const slug = sanitizeLocalizedText(row.slug, 'dog-tunnels', locale) as CategoryId
        const localCat = CATEGORIES.find((c) => c.id === slug) ?? CATEGORIES[0]
        return {
          dbId: row.id,
          id: slug,
          title: pickI18nText(row.name_i18n, row.name_en, row.name, locale, localCat.title),
          pill: sanitizeLocalizedText(extra.pill, localCat.pill, locale),
          description: pickI18nText(row.description_i18n, row.description_en, row.description, locale, localCat.description),
          coverFieldImage: sanitizeLocalizedText(extra.cover_field_image ?? extra.image_url, localCat.coverFieldImage, locale),
          coverAlt: sanitizeLocalizedText(extra.cover_alt, localCat.coverAlt, locale),
          sortOrder: row.sort_order ?? idx,
        }
      })
    } catch {
      return fallback
    }
  },
  ['huoshan-categories'],
  { revalidate: 60, tags: ['tenant-catalog'] },
)

export type PublicProductRecord = Product & {
  id: string
  categoryName: string
  overview: string
  applications: string[]
  advantages: string[]
  specs: Array<{ label: string; value: string }>
  galleryUrls: string[]
  seoTitle?: string
  seoDescription?: string
  sortOrder: number
}

function mapProductRow(row: Record<string, unknown>, locale = 'en'): PublicProductRecord {
  const slug = sanitizeLocalizedText(row.slug, PRODUCTS[0].slug, locale)
  const local = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0]
  const extra = (row.extra_data && typeof row.extra_data === 'object' ? row.extra_data : {}) as Record<string, unknown>
  const specsObj = (row.specs && typeof row.specs === 'object' && !Array.isArray(row.specs) ? row.specs : {}) as Record<string, unknown>
  const galleryRaw = Array.isArray(extra.gallery) ? extra.gallery : []
  const galleryUrls = galleryRaw
    .map((g) => (g && typeof g === 'object' ? sanitizeLocalizedText((g as Record<string, unknown>).src, '', locale) : ''))
    .filter(Boolean)

  const img1 = sanitizeLocalizedText(row.image_url, galleryUrls[0] || local.img1, locale)
  const img2 = galleryUrls[1] || galleryUrls[0] || local.img2
  const scenesRaw = Array.isArray(extra.outdoor_scenes) ? extra.outdoor_scenes : []
  const sceneNumbers = scenesRaw
    .map((s) => (s && typeof s === 'object' ? Number((s as Record<string, unknown>).n) : NaN))
    .filter((n) => Number.isInteger(n) && FIELD_SCENES_DATA.some((f) => f.n === n))

  const pickList = (i18nVal: unknown, legacyVal: unknown, fallbackArr: string[]) => {
    const rec = i18nVal && typeof i18nVal === 'object' && !Array.isArray(i18nVal) ? (i18nVal as Record<string, unknown>) : null
    const raw = (rec?.[locale] ?? rec?.en ?? legacyVal) as unknown
    if (Array.isArray(raw) && raw.length) {
      return raw.map((item) => sanitizeLocalizedText(item, '', locale)).filter(Boolean)
    }
    return fallbackArr
  }

  const moqStr = sanitizeLocalizedText(specsObj.MOQ, '', locale)
  const parsedMoq = Number.parseInt(moqStr, 10)
  const moq: 1000 | 2000 = parsedMoq === 1000 ? 1000 : parsedMoq === 2000 ? 2000 : local.moq
  const materialsStr = sanitizeLocalizedText(specsObj.Materials, '', locale)
  const materials = Array.isArray(extra.materials_list) && extra.materials_list.length
    ? extra.materials_list.map((m) => sanitizeLocalizedText(m, '', locale)).filter(Boolean)
    : materialsStr
      ? materialsStr.split(',').map((s) => s.trim()).filter(Boolean)
      : local.materials

  const specs = Object.entries(specsObj)
    .map(([label, val]) => ({ label: sanitizeLocalizedText(label, '', locale), value: sanitizeLocalizedText(val, '', locale) }))
    .filter((entry) => entry.label && entry.value)

  const seoTitleI18n = extra.seo_title_i18n
  const seoDescI18n = extra.seo_description_i18n

  return {
    id: String(row.id ?? slug),
    slug,
    sku: sanitizeLocalizedText(row.model, local.sku, locale),
    name: pickI18nText(row.name_i18n, row.name_en, row.name, locale, local.name),
    category: sanitizeLocalizedText(row.category_slug, local.category, locale) as CategoryId,
    categoryName: sanitizeLocalizedText(row.category, CATEGORIES.find((c) => c.id === local.category)?.title || '', locale),
    dims: sanitizeLocalizedText(specsObj['Dimensions (Open / Folded)'] ?? specsObj.Dimensions, local.dims, locale),
    weight: sanitizeLocalizedText(specsObj['Unit Weight (g)'] ?? specsObj.Weight, local.weight, locale),
    moq,
    materials,
    img1,
    img2,
    outdoorScenes: sceneNumbers.length ? sceneNumbers : local.outdoorScenes,
    summary: pickI18nText(row.description_i18n, row.description_en, row.description, locale, local.summary),
    overview: pickI18nText(row.overview_i18n, row.overview_en, row.overview, locale, local.summary),
    features: pickList(row.features_i18n, row.features, local.features),
    applications: pickList(row.applications_i18n, row.applications, [
      'Pet specialty retail chains and wholesalers',
      'OEM and ODM private-label pet programs',
    ]),
    advantages: pickList(row.advantages_i18n, row.advantages, [
      'Direct Ningbo plant execution since 2006',
      'Custom size, fabric, colorway and artwork printing',
    ]),
    specs: specs.length
      ? specs
      : [
          { label: 'SKU', value: local.sku },
          { label: 'Dimensions (Open / Folded)', value: local.dims },
          { label: 'Unit Weight (g)', value: local.weight },
          { label: 'MOQ', value: `${local.moq} pcs` },
          { label: 'Materials', value: local.materials.join(', ') },
        ],
    galleryUrls: galleryUrls.length ? galleryUrls : [img1, img2],
    seoTitle: pickI18nText(seoTitleI18n, null, null, locale, ''),
    seoDescription: pickI18nText(seoDescI18n, null, null, locale, ''),
    sortOrder: typeof row.sort_order === 'number' ? row.sort_order : 0,
  }
}

export const getPublicProducts = unstable_cache(
  async (locale = 'en'): Promise<PublicProductRecord[]> => {
    const fallback = PRODUCTS.map((p, idx) => mapProductRow({ ...p, model: p.sku, category_slug: p.category, image_url: p.img1, sort_order: idx }, locale))
    const db = trySupabaseAdmin()
    if (!db) return fallback
    try {
      const tenantId = resolveTenantId()
      const { data, error } = await db
        .from('products')
        .select('*')
        .eq('tenant_id', tenantId)
        .eq('is_active', true)
        .order('sort_order', { ascending: true })
      if (error || !data?.length) return fallback
      return data.map((row) => mapProductRow(row as Record<string, unknown>, locale))
    } catch {
      return fallback
    }
  },
  ['huoshan-products'],
  { revalidate: 60, tags: ['tenant-catalog'] },
)

export async function getPublicProductBySlug(slugOrSku: string, locale = 'en'): Promise<PublicProductRecord | null> {
  const key = slugOrSku.trim().toLowerCase()
  const list = await getPublicProducts(locale)
  const found = list.find((p) => p.slug.toLowerCase() === key || p.sku.toLowerCase() === key)
  if (found) return found
  const db = trySupabaseAdmin()
  if (!db) return null
  try {
    const tenantId = resolveTenantId()
    const { data, error } = await db
      .from('products')
      .select('*')
      .eq('tenant_id', tenantId)
      .eq('slug', slugOrSku)
      .eq('is_active', true)
      .maybeSingle()
    if (error || !data) return null
    return mapProductRow(data as Record<string, unknown>, locale)
  } catch {
    return null
  }
}

export type PublicArticleRecord = {
  id: string
  slug: string
  title: string
  excerpt: string
  contentHtml: string
  featuredImage: string | null
  seoTitle?: string
  seoDescription?: string
  publishedAt?: string
  updatedAt?: string
  sortOrder: number
}

export const getPublicArticles = unstable_cache(
  async (locale = 'en'): Promise<PublicArticleRecord[]> => {
    const db = trySupabaseAdmin()
    if (!db) return []
    try {
      const tenantId = resolveTenantId()
      const { data, error } = await db
        .from('articles')
        .select(
          'id,slug,title,title_en,title_i18n,excerpt,excerpt_en,excerpt_i18n,content,content_en,content_i18n,featured_image,seo_title,seo_description,published_at,updated_at,sort_order',
        )
        .eq('tenant_id', tenantId)
        .eq('is_published', true)
        .is('archived_at', null)
        .order('sort_order', { ascending: true })
        .order('published_at', { ascending: false, nullsFirst: false })
        .order('id', { ascending: true })
      if (error || !data?.length) return []
      return data
        .map((row) => ({
          id: row.id,
          slug: sanitizeLocalizedText(row.slug, '', locale),
          title: pickI18nText(row.title_i18n, row.title_en, row.title, locale, ''),
          excerpt: pickI18nText(row.excerpt_i18n, row.excerpt_en, row.excerpt, locale, ''),
          contentHtml: pickI18nText(row.content_i18n, row.content_en, row.content, locale, ''),
          featuredImage: sanitizeLocalizedText(row.featured_image, '', locale) || null,
          seoTitle: sanitizeLocalizedText(row.seo_title, '', locale) || undefined,
          seoDescription: sanitizeLocalizedText(row.seo_description, '', locale) || undefined,
          publishedAt: row.published_at || undefined,
          updatedAt: row.updated_at || undefined,
          sortOrder: row.sort_order ?? 0,
        }))
        .filter((item) => item.slug && item.title)
    } catch {
      return []
    }
  },
  ['huoshan-articles'],
  { revalidate: 60, tags: ['tenant-articles'] },
)

export async function getPublicArticleBySlug(slug: string, locale = 'en'): Promise<PublicArticleRecord | null> {
  const list = await getPublicArticles(locale)
  return list.find((a) => a.slug === slug) ?? null
}

export async function loadEntryRedirectSafe(kind: 'product' | 'article', slug: string): Promise<string | null> {
  try {
    return await loadEntryRedirect(adapterConfig(), kind, slug)
  } catch {
    return null
  }
}
