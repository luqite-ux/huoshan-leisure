'use client'

import { useState } from 'react'
import { Reveal } from '@/components/site/reveal'
import { ProductCard } from '@/components/site/product-card'
import type { Category, CategoryId, Product } from '@/lib/data'
import { container, eyebrow } from '@/lib/ui'
import { cn } from '@/lib/utils'

export interface ProductHoverGridProps {
  eyebrowText?: string
  heading?: string
  categories: Category[]
  products: Product[]
}

export function ProductHoverGrid({
  eyebrowText = 'Studio catalog',
  heading = 'All 9 SKUs, ready for OEM',
  categories,
  products,
}: ProductHoverGridProps) {
  const [filter, setFilter] = useState<'all' | CategoryId>('all')
  const list = filter === 'all' ? products : products.filter((p) => p.category === filter)
  const pills: { id: 'all' | CategoryId; label: string }[] = [
    { id: 'all', label: `All ${products.length}` },
    ...categories.map((c) => ({ id: c.id, label: c.pill })),
  ]

  return (
    <section id="sec-catalog-grid" className="border-t border-border bg-background py-16 md:py-20">
      <div className={container}>
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={eyebrow}>{eyebrowText}</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              {heading}
            </h2>
          </div>
          <div role="group" aria-label="Filter products by family" className="flex flex-wrap gap-2">
            {pills.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={filter === p.id}
                onClick={() => setFilter(p.id)}
                className={cn(
                  'h-10 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.96]',
                  filter === p.id
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background text-foreground hover:bg-accent',
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
        </Reveal>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={(i % 3) * 60} className="h-full">
                <ProductCard product={p} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
