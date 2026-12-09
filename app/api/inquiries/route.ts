import { NextResponse } from 'next/server'
import {
  createSupabaseCaptchaContextFromEnv,
  verifyCaptchaSubmission,
} from '@/lib/inquiry-captcha'
import { createAdminSupabaseClient, resolveTenantId } from '@/lib/supabase/server'

interface InquiryPayload {
  name?: string
  company?: string
  email?: string
  phone?: string
  country?: string
  skus?: string[]
  model?: string
  quantity?: string
  customization?: string
  message?: string
  subject?: string
  sourcePath?: string
  captchaScope?: string
  captchaToken?: string
  captchaAnswer?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function clean(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export async function POST(request: Request) {
  let body: InquiryPayload
  try {
    body = (await request.json()) as InquiryPayload
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request payload.' }, { status: 400 })
  }

  const name = clean(body.name, 160)
  const company = clean(body.company, 200)
  const email = clean(body.email, 200)
  const phone = clean(body.phone, 60)
  const country = clean(body.country, 120)
  const model = clean(body.model, 240)
  const quantity = clean(body.quantity, 80)
  const customization = clean(body.customization, 240)
  const rawMessage = clean(body.message, 4000)
  const sourcePath = clean(body.sourcePath, 160)
  const captchaScope = clean(body.captchaScope, 160)
  const captchaToken = clean(body.captchaToken, 2048)
  const captchaAnswer = clean(body.captchaAnswer, 16)
  const skus = Array.isArray(body.skus)
    ? body.skus.map((s) => clean(s, 80)).filter(Boolean).slice(0, 20)
    : []

  if (!name) {
    return NextResponse.json({ ok: false, error: 'Please enter your contact name.' }, { status: 400 })
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: 'Please provide a valid work email address.' }, { status: 400 })
  }
  if (!rawMessage) {
    return NextResponse.json({ ok: false, error: 'Please describe your target products and requirements.' }, { status: 400 })
  }
  if (!captchaScope || !captchaToken || !captchaAnswer) {
    return NextResponse.json(
      { ok: false, error: 'Please complete the 4-character verification code.' },
      { status: 400 },
    )
  }

  const secret = process.env.CAPTCHA_SECRET?.trim()
  if (!secret) {
    return NextResponse.json(
      { ok: false, error: 'Verification service is temporarily unavailable.' },
      { status: 503 },
    )
  }

  let captchaContext: ReturnType<typeof createSupabaseCaptchaContextFromEnv>
  try {
    captchaContext = createSupabaseCaptchaContextFromEnv(process.env, fetch)
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Verification service is temporarily unavailable.' },
      { status: 503 },
    )
  }

  const verified = await verifyCaptchaSubmission({
    secret,
    store: captchaContext.store,
    tenantId: captchaContext.tenantId,
    siteScope: captchaContext.siteScope,
    scope: captchaScope,
    token: captchaToken,
    answer: captchaAnswer,
  })

  if (!verified.ok) {
    return NextResponse.json(
      {
        ok: false,
        error:
          verified.code === 'expired'
            ? 'Verification code expired. Please click Refresh and try again.'
            : 'Verification code did not match. Please try again.',
      },
      { status: 400 },
    )
  }

  const tenantId = resolveTenantId()
  const supabase = createAdminSupabaseClient()

  const summaryLines = [
    ...(skus.length ? [`Selected SKUs: ${skus.join(', ')}`] : []),
    ...(model ? [`Model / Interest: ${model}`] : []),
    ...(quantity ? [`Estimated Quantity: ${quantity}`] : []),
    ...(customization ? [`Customization: ${customization}`] : []),
    ...(country ? [`Destination Country / Port: ${country}`] : []),
    ...(sourcePath ? [`Source Page: ${sourcePath}`] : []),
    '',
    rawMessage,
  ]

  const subject =
    clean(body.subject, 200) ||
    `Factory RFQ${skus.length ? `: ${skus.join(', ')}` : model ? `: ${model}` : ''}`

  const { data: inserted, error: insertError } = await supabase
    .from('inquiries')
    .insert({
      tenant_id: tenantId,
      name,
      email,
      phone: phone || null,
      company: company || null,
      subject,
      message: summaryLines.join('\n').trim(),
      status: 'new',
    })
    .select('id')
    .single()

  if (insertError || !inserted?.id) {
    return NextResponse.json(
      { ok: false, error: 'Unable to record your quotation request right now. Please try again.' },
      { status: 500 },
    )
  }

  const adminUrl = (process.env.NEXT_PUBLIC_ADMIN_URL?.trim() || 'https://admin.globle-trade.com').replace(/\/+$/, '')
  const notifySecret = process.env.INQUIRY_NOTIFY_SECRET?.trim()
  void fetch(`${adminUrl}/api/inquiries/notify`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      ...(notifySecret ? { 'x-inquiry-notify-secret': notifySecret } : {}),
    },
    body: JSON.stringify({
      tenantId,
      inquiryId: inserted.id,
    }),
  }).catch(() => {})

  const reference = `HS-${Date.now().toString(36).toUpperCase()}`
  return NextResponse.json({ ok: true, id: inserted.id, reference }, { status: 201 })
}
