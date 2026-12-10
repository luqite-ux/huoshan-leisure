'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, Plus } from 'lucide-react'
import { categoryTitle, type Product } from '@/lib/data'
import { useQuote } from '@/lib/quote-context'
import { btn } from '@/lib/ui'

export function ProductCard({ product, categoryName }: { product: Product; categoryName?: string }) {
  const { has, toggle } = useQuote()
  const [revealAlt, setRevealAlt] = useState(false)
  const inTray = has(product.slug)

  return (
    <article
      onMouseEnter={() => setRevealAlt(true)}
      onFocus={() => setRevealAlt(true)}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/35 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <Link href={`/products/${product.slug}`} className="relative block aspect-square bg-background" aria-label={`${product.name} specifications`}>
        <img
          src={product.img1}
          alt={product.name}
          loading="eager"
          decoding="sync"
          className="absolute inset-0 size-full object-contain p-4 transition-opacity duration-300 group-hover:opacity-0 group-focus-within:opacity-0"
        />
        {revealAlt ? (
          <img
            src={product.img2}
            alt={`${product.name} alternate angle`}
            loading="eager"
            decoding="sync"
            className="absolute inset-0 size-full object-contain p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
          />
        ) : null}
        <span className="absolute left-3.5 top-3.5 rounded-full border border-flame/25 bg-accent px-2.5 py-1 font-mono text-xs font-semibold tabular-nums text-[#9a3412]">
          {product.sku}
        </span>
        <span className="absolute right-3.5 top-3.5 rounded-full border border-primary/15 bg-[#eef8ef] px-2.5 py-1 font-mono text-xs font-semibold tabular-nums text-primary">
          MOQ {product.moq}pcs
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-3 border-t border-border/70 p-5">
        <div>
          <p className="text-xs font-semibold text-primary">{categoryName || categoryTitle(product.category)}</p>
          <h3 className="mt-1 font-heading text-base font-extrabold leading-snug text-foreground">
            <Link href={`/products/${product.slug}`} className="hover:text-primary hover:underline">
              {product.name}
            </Link>
          </h3>
        </div>
        <dl className="grid grid-cols-1 gap-1 font-mono text-xs tabular-nums text-muted-foreground">
          <div className="flex justify-between gap-3">
            <dt>Size</dt>
            <dd className="text-right text-foreground">{product.dims}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt>Weight</dt>
            <dd className="text-right text-foreground">{product.weight}</dd>
          </div>
        </dl>
        <div className="mt-auto grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            aria-pressed={inTray}
            onClick={() => toggle(product.slug)}
            className={`${inTray ? btn.primary : btn.outline} h-10 px-3 text-xs sm:text-sm active:scale-[0.96]`}
          >
            {inTray ? <Check className="size-3.5 shrink-0" aria-hidden /> : <Plus className="size-3.5 shrink-0" aria-hidden />}
            <span>{inTray ? 'In Tray' : 'Add Quote'}</span>
          </button>
          <Link href={`/products/${product.slug}`} className={`${btn.outline} h-10 px-3 text-xs sm:text-sm active:scale-[0.96]`}>
            <span>View Specs</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
