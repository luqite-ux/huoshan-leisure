'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { Plus, Check, Search } from 'lucide-react'
import { ProductCard } from '@/components/site/product-card'
import { CATEGORIES, MATERIAL_OPTIONS, PRODUCTS, type Category, type CategoryId, type Product } from '@/lib/data'
import { useQuote } from '@/lib/quote-context'
import { btn } from '@/lib/ui'
import { cn } from '@/lib/utils'

type Moq = 'all' | '1000' | '2000'

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'h-10 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.96]',
        active ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-background text-foreground hover:bg-accent',
      )}
    >
      {children}
    </button>
  )
}

export function ProductExplorer({
  initialQuery,
  initialCategory,
  categories = CATEGORIES,
  products = PRODUCTS,
}: {
  initialQuery: string
  initialCategory: 'all' | CategoryId
  categories?: Category[]
  products?: Product[]
}) {
  const { has, toggle, setOpen, items } = useQuote()
  const [q, setQ] = useState(initialQuery)
  const [category, setCategory] = useState<'all' | CategoryId>(initialCategory)
  const [material, setMaterial] = useState('all')
  const [moq, setMoq] = useState<Moq>('all')

  const catLabel = (id: CategoryId) => categories.find((c) => c.id === id)?.title ?? ''
  const materialChoices = useMemo(() => {
    const dynamic = Array.from(new Set(products.flatMap((p) => p.materials)))
    return dynamic.length ? dynamic : MATERIAL_OPTIONS
  }, [products])

  const results = useMemo(() => {
    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean)
    return products.filter((p) => {
      if (category !== 'all' && p.category !== category) return false
      if (material !== 'all' && !p.materials.includes(material)) return false
      if (moq !== 'all' && String(p.moq) !== moq) return false
      const hay = `${p.sku} ${p.name} ${p.dims} ${p.weight} ${p.materials.join(' ')} ${catLabel(p.category)}`.toLowerCase()
      return tokens.every((t) => hay.includes(t))
    })
  }, [q, category, material, moq, products, categories])

  const reset = () => {
    setQ('')
    setCategory('all')
    setMaterial('all')
    setMoq('all')
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 md:px-6 md:py-14">
      <div className="flex flex-col gap-6 rounded-xl border border-border bg-background p-5 md:p-6">
        <div className="grid gap-5 lg:grid-cols-[1fr_220px]">
          <div>
            <label htmlFor="kw" className="mb-1.5 block text-sm font-medium text-foreground">
              Keyword search
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <input
                id="kw"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="SKU, material or size"
                className="h-11 w-full rounded-md border border-border bg-background pl-10 pr-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
              />
            </div>
          </div>
          <div>
            <label htmlFor="mat" className="mb-1.5 block text-sm font-medium text-foreground">
              Material
            </label>
            <select
              id="mat"
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
              className="h-11 w-full rounded-md border border-border bg-background px-3 text-base text-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
            >
              <option value="all">All materials</option>
              {materialChoices.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex flex-col gap-4 md:flex-row md:flex-wrap md:items-center md:gap-8">
          <div role="group" aria-label="Category" className="flex flex-wrap gap-2">
            <Pill active={category === 'all'} onClick={() => setCategory('all')}>
              All {products.length}
            </Pill>
            {categories.map((c) => (
              <Pill key={c.id} active={category === c.id} onClick={() => setCategory(c.id)}>
                {c.pill}
              </Pill>
            ))}
          </div>
          <div role="group" aria-label="Minimum order quantity" className="flex flex-wrap gap-2">
            <Pill active={moq === 'all'} onClick={() => setMoq('all')}>
              Any MOQ
            </Pill>
            <Pill active={moq === '1000'} onClick={() => setMoq('1000')}>
              <span className="font-mono tabular-nums">MOQ 1000pcs</span>
            </Pill>
            <Pill active={moq === '2000'} onClick={() => setMoq('2000')}>
              <span className="font-mono tabular-nums">MOQ 2000pcs</span>
            </Pill>
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <p role="status" className="text-sm text-muted-foreground">
          Showing <span className="font-mono font-semibold tabular-nums text-foreground">{results.length}</span> of{' '}
          <span className="font-mono tabular-nums">{products.length}</span> SKUs
        </p>
        <button type="button" onClick={() => setOpen(true)} className={btn.small}>
          Open Quote Tray ({items.length})
        </button>
      </div>

      {results.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-border p-10 text-center">
          <p className="text-lg font-semibold text-foreground">No SKUs match these filters</p>
          <p className="mt-1 text-sm text-muted-foreground">Try a broader keyword, or ask us about a custom specification.</p>
          <div className="mt-5 flex justify-center gap-3">
            <button type="button" onClick={reset} className={btn.outline}>
              Reset filters
            </button>
            <Link href="/contact" className={btn.primary}>
              Request Custom Sample
            </Link>
          </div>
        </div>
      ) : (
        <>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} categoryName={catLabel(p.category)} />
              </li>
            ))}
          </ul>

          <h2 className="mt-14 text-2xl font-extrabold tracking-tight text-foreground">SKU comparison</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[820px] border-collapse text-left text-sm">
              <caption className="sr-only">Comparison of selected SKUs by size, weight, MOQ and materials</caption>
              <thead>
                <tr className="bg-accent text-foreground">
                  {['SKU', 'Product', 'Size (cm)', 'Weight', 'MOQ', 'Materials', 'Tray'].map((h) => (
                    <th key={h} scope="col" className="border-b border-border px-4 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {results.map((p) => (
                  <tr key={p.slug} className="border-b border-border last:border-0">
                    <th scope="row" className="whitespace-nowrap px-4 py-3 font-mono text-xs font-semibold tabular-nums text-foreground">
                      <Link href={`/products/${p.slug}`} className="hover:underline">
                        {p.sku}
                      </Link>
                    </th>
                    <td className="px-4 py-3 text-foreground">{p.name}</td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs tabular-nums text-muted-foreground">{p.dims}</td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs tabular-nums text-muted-foreground">{p.weight}</td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs tabular-nums text-foreground">{p.moq}pcs</td>
                    <td className="px-4 py-3 text-muted-foreground">{p.materials.join(', ')}</td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => toggle(p.slug)}
                        aria-pressed={has(p.slug)}
                        aria-label={`${has(p.slug) ? 'Remove' : 'Add'} ${p.sku} ${has(p.slug) ? 'from' : 'to'} quote tray`}
                        className="inline-flex size-9 items-center justify-center rounded-md border border-border hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {has(p.slug) ? <Check className="size-4 text-primary" aria-hidden /> : <Plus className="size-4" aria-hidden />}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  )
}
