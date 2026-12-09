import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'
import { btn } from '@/lib/ui'

export const metadata: Metadata = {
  title: 'Quotation Request Received | Huoshan Leisure',
  description: 'Your OEM factory quotation request has been received by Ningbo Haishu Huoshan Leisure Products Co., Ltd.',
  robots: { index: false, follow: false },
}

export default function ThankYouPage() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-2xl px-4 md:px-6">
        <div className="rounded-xl border border-border bg-background p-8 sm:p-12">
          <div className="flex items-center gap-3 text-primary">
            <CheckCircle2 className="size-6 shrink-0" aria-hidden />
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em]">
              Quotation Request Logged
            </span>
          </div>
          <h1 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Thank you. Your specification is with our Ningbo factory desk.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Our OEM team will confirm SKU sizing, fabric options (Oxford, twill, crinkle or plush), MOQ tiers, 7–10 day sample scheduling, and 20–45 day production lead times via email.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/products" className={btn.primary}>
              Browse All 9 SKUs
            </Link>
            <Link href="/" className={btn.outline}>
              Return Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
