'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, type CSSProperties } from 'react'
import { Search } from 'lucide-react'
import { CountUp, Reveal } from '@/components/site/reveal'
import { btn, container } from '@/lib/ui'

export interface KpiCounterStripProps {
  terms?: string[]
  finderHeading?: string
  finderDescription?: string
  finderDescriptionStyle?: CSSProperties
}

const DEFAULT_TERMS = ['Oxford', 'Spring Steel', 'Twill', 'Crinkle', 'Plush']

export function KpiCounterStrip({
  terms = DEFAULT_TERMS,
  finderHeading = 'Quick Finder',
  finderDescription = 'Search SKUs, materials or sizes',
  finderDescriptionStyle,
}: KpiCounterStripProps) {
  const router = useRouter()
  const [q, setQ] = useState('')

  return (
    <section id="sec-quick-kpi-finder" className="border-b border-border bg-background py-14">
      <div className={container}>
        <Reveal immediate>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4">
            <div className="bg-background p-6">
              <dd className="font-mono text-3xl font-semibold tabular-nums text-foreground md:text-4xl">Since 2006</dd>
              <dt className="mt-1 text-sm text-muted-foreground">Manufacturing in Ningbo</dt>
            </div>
            <div className="bg-background p-6">
              <dd className="text-3xl font-semibold text-foreground md:text-4xl">
                <CountUp to={200} suffix="+" />
              </dd>
              <dt className="mt-1 text-sm text-muted-foreground">Configurable Specs & Models</dt>
            </div>
            <div className="bg-background p-6">
              <dd className="text-3xl font-semibold text-foreground md:text-4xl">
                <CountUp to={2018} suffix=" m²" />
              </dd>
              <dt className="mt-1 text-sm text-muted-foreground">Plant Area</dt>
            </div>
            <div className="bg-background p-6">
              <dd className="text-3xl font-semibold text-foreground md:text-4xl">
                <CountUp to={50000} />
              </dd>
              <dt className="mt-1 text-sm text-muted-foreground">Monthly Pcs Output</dt>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={60} className="mt-8">
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault()
              const term = q.trim()
              router.push(term ? `/products?q=${encodeURIComponent(term)}` : '/products')
            }}
            className="flex flex-col gap-4 rounded-xl border border-border bg-background p-5 md:flex-row md:items-center md:p-6"
          >
            <div className="md:w-64">
              <h2 className="font-heading text-lg font-bold text-foreground">{finderHeading}</h2>
              <p
                className="hq-typography text-base text-muted-foreground"
                style={finderDescriptionStyle}
              >
                {finderDescription}
              </p>
            </div>
            <div className="relative flex-1">
              <label htmlFor="finder-input" className="sr-only">
                Search SKU, material or size
              </label>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <input
                id="finder-input"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="e.g. CW-GT-01-1, Oxford, Φ58"
                className="h-11 w-full rounded-md border border-border bg-background pl-10 pr-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 sm:text-sm"
              />
            </div>
            <button type="submit" className={`${btn.primary} active:scale-[0.96]`}>
              Find Products
            </button>
          </form>
          <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            Popular:
            {terms.map((t) => (
              <Link
                key={t}
                href={`/products?q=${encodeURIComponent(t)}`}
                className="rounded-full border border-border bg-accent px-3 py-1 text-sm text-foreground hover:border-foreground/40"
              >
                {t}
              </Link>
            ))}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
