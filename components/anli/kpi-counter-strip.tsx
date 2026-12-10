'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, type CSSProperties } from 'react'
import { Home, PackageCheck, PawPrint, Search, Sparkles } from 'lucide-react'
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
          <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-3xl border border-border bg-background p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md">
              <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-[#eef8ef] text-primary" aria-hidden>
                <PawPrint className="size-5" />
              </span>
              <dd className="mt-4 font-heading text-3xl font-black tabular-nums text-foreground md:text-4xl">Since 2006</dd>
              <dt className="mt-1 text-sm font-medium text-muted-foreground">Manufacturing in Ningbo</dt>
            </div>
            <div className="rounded-3xl border border-border bg-background p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-flame/35 hover:shadow-md">
              <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-accent text-flame" aria-hidden>
                <Sparkles className="size-5" />
              </span>
              <dd className="mt-4 font-heading text-3xl font-black text-foreground md:text-4xl">
                <CountUp to={200} suffix="+" />
              </dd>
              <dt className="mt-1 text-sm font-medium text-muted-foreground">Configurable Specs & Models</dt>
            </div>
            <div className="rounded-3xl border border-border bg-background p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md">
              <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-[#eef8ef] text-primary" aria-hidden>
                <Home className="size-5" />
              </span>
              <dd className="mt-4 font-heading text-3xl font-black text-foreground md:text-4xl">
                <CountUp to={2018} suffix=" m²" />
              </dd>
              <dt className="mt-1 text-sm font-medium text-muted-foreground">Plant Area</dt>
            </div>
            <div className="rounded-3xl border border-border bg-background p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-flame/35 hover:shadow-md">
              <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-accent text-flame" aria-hidden>
                <PackageCheck className="size-5" />
              </span>
              <dd className="mt-4 font-heading text-3xl font-black text-foreground md:text-4xl">
                <CountUp to={50000} />
              </dd>
              <dt className="mt-1 text-sm font-medium text-muted-foreground">Monthly Pcs Output</dt>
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
            className="flex flex-col gap-4 rounded-3xl border border-[#f2e2c2] bg-accent/70 p-5 shadow-xs md:flex-row md:items-center md:p-6"
          >
            <div className="md:w-64">
              <h2 className="font-heading text-lg font-extrabold text-foreground">{finderHeading}</h2>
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
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <input
                id="finder-input"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="e.g. CW-GT-01-1, Oxford, Φ58"
                className="h-11 w-full rounded-full border border-border bg-background pl-11 pr-4 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 sm:text-sm"
              />
            </div>
            <button type="submit" className={`${btn.primary} active:scale-[0.96]`}>
              Find Products
            </button>
          </form>
          <p className="mt-3.5 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            Popular:
            {terms.map((t) => (
              <Link
                key={t}
                href={`/products?q=${encodeURIComponent(t)}`}
                className="rounded-full border border-[#f2e2c2] bg-accent px-3.5 py-1 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-[#eef8ef] hover:text-primary"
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
