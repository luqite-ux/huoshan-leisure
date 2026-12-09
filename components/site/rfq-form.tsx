'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { InquiryCaptchaField } from '@/components/site/inquiry-captcha-field'
import { trackConversionEvent } from '@/lib/analytics-events'
import { getProduct } from '@/lib/data'
import { useQuote } from '@/lib/quote-context'
import { btn } from '@/lib/ui'

const fieldClass =
  'h-11 w-full rounded-md border border-border bg-background px-3 text-base sm:text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40'

export function RfqForm({
  defaultSkus = [],
  compact = false,
  productOptions,
}: {
  defaultSkus?: string[]
  compact?: boolean
  productOptions?: Array<{ slug: string; sku: string; name: string; moq: number }>
}) {
  const router = useRouter()
  const { items } = useQuote()
  const [refreshKey, setRefreshKey] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null)

  const slugs = Array.from(new Set([...defaultSkus, ...items]))
  const products = slugs
    .map((slug) => {
      const fromProps = productOptions?.find((p) => p.slug === slug || p.sku.toLowerCase() === slug.toLowerCase())
      if (fromProps) return fromProps
      const fallback = getProduct(slug)
      return fallback ? { slug: fallback.slug, sku: fallback.sku, name: fallback.name, moq: fallback.moq } : null
    })
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (submitting) return
    const form = e.currentTarget
    const data = new FormData(form)
    const captchaScope = String(data.get('captchaScope') ?? '').trim()
    const captchaToken = String(data.get('captchaToken') ?? '').trim()
    const captchaAnswer = String(data.get('captchaAnswer') ?? '').trim()

    if (!captchaToken || captchaAnswer.length !== 4) {
      setStatus({ ok: false, text: 'Please enter the 4-character verification code.' })
      return
    }

    setSubmitting(true)
    setStatus(null)
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: String(data.get('name') ?? ''),
          company: String(data.get('company') ?? ''),
          email: String(data.get('email') ?? ''),
          country: String(data.get('country') ?? ''),
          skus: products.map((p) => `${p.sku} (MOQ ${p.moq}pcs)`),
          message: String(data.get('message') ?? ''),
          sourcePath: typeof window !== 'undefined' ? window.location.pathname : '',
          captchaScope,
          captchaToken,
          captchaAnswer,
        }),
      })
      const payload = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string; reference?: string }
      if (!response.ok || !payload.ok) {
        setStatus({ ok: false, text: payload.error || 'Submission failed. Please check the verification code and try again.' })
        setRefreshKey((k) => k + 1)
        return
      }
      trackConversionEvent('generate_lead', {
        locale: 'en',
        source_page: typeof window !== 'undefined' ? window.location.pathname : '/',
        sku_count: products.length,
      })
      router.push('/thank-you')
    } catch {
      setStatus({ ok: false, text: 'Network error while submitting. Please try again.' })
      setRefreshKey((k) => k + 1)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={(e) => void onSubmit(e)} className="flex flex-col gap-4" aria-label="Factory inquiry form">
      <div className="rounded-lg border border-border bg-accent p-3">
        <p className="text-xs font-semibold text-foreground">Selected SKUs</p>
        {products.length === 0 ? (
          <p className="mt-1 text-sm text-muted-foreground">None yet. Add products to the Quote Tray to attach them.</p>
        ) : (
          <ul className="mt-2 flex flex-wrap gap-2">
            {products.map((p) => (
              <li
                key={p.slug}
                className="rounded border border-border bg-background px-2 py-1 font-mono text-xs tabular-nums text-foreground shadow-[inset_0_-2px_0_var(--flame)]"
              >
                {p.sku}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={compact ? 'grid gap-4' : 'grid gap-4 sm:grid-cols-2'}>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
          Full name
          <input name="name" required autoComplete="name" className={fieldClass} />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
          Company (optional)
          <input name="company" autoComplete="organization" className={fieldClass} />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
          Work email
          <input name="email" type="email" required autoComplete="email" className={fieldClass} />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
          Destination country (optional)
          <input name="country" autoComplete="country-name" className={fieldClass} />
        </label>
      </div>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
        Requirements
        <textarea
          name="message"
          required
          rows={compact ? 3 : 5}
          defaultValue={
            products.length && defaultSkus.length
              ? `Please quote ${products.map((p) => p.sku).join(', ')}. Target quantity: \nCustom size / fabric / print: `
              : ''
          }
          placeholder="Quantity, fabric, color, print, packaging and destination port"
          className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
        />
      </label>

      <InquiryCaptchaField refreshKey={refreshKey} />

      <button type="submit" disabled={submitting} className={`${btn.primary} active:scale-[0.96] disabled:opacity-60`}>
        {submitting ? 'Submitting RFQ…' : 'Submit Factory RFQ'}
      </button>
      {status && (
        <p role="status" className={status.ok ? 'text-sm font-medium text-primary' : 'text-sm font-medium text-destructive'}>
          {status.text}
        </p>
      )}
    </form>
  )
}
