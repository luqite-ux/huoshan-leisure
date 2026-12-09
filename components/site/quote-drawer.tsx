'use client'

import Link from 'next/link'
import { X } from 'lucide-react'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { PRODUCTS, getProduct, type Product } from '@/lib/data'
import { useQuote } from '@/lib/quote-context'
import { btn } from '@/lib/ui'

export interface DrawerProductSummary {
  slug: string
  sku: string
  name: string
  img1: string
  moq: number
}

export function QuoteDrawer({
  productCatalog,
}: {
  productCatalog?: DrawerProductSummary[]
}) {
  const { items, open, setOpen, remove, clear } = useQuote()
  const lookup = (slug: string): DrawerProductSummary | undefined => {
    const found = (productCatalog ?? PRODUCTS).find((p) => p.slug === slug || p.sku.toLowerCase() === slug.toLowerCase())
    if (found) return found
    const fb: Product | undefined = getProduct(slug)
    return fb ? { slug: fb.slug, sku: fb.sku, name: fb.name, img1: fb.img1, moq: fb.moq } : undefined
  }
  const products = items.map(lookup).filter((p): p is DrawerProductSummary => Boolean(p))

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="flex w-full flex-col bg-background sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-heading">Quote Tray</SheetTitle>
          <SheetDescription>SKUs selected here are attached to your factory inquiry.</SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto px-4">
          {products.length === 0 ? (
            <p className="rounded-lg border border-dashed border-border p-6 text-sm text-muted-foreground">
              Your tray is empty. Use Add Quote on any product to build your inquiry.
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {products.map((p) => (
                <li key={p.slug} className="flex items-center gap-3 rounded-lg border border-border p-3">
                  <img src={p.img1} alt={p.name} className="size-16 shrink-0 rounded-md bg-background object-contain" />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs tabular-nums text-muted-foreground">{p.sku}</p>
                    <p className="truncate text-sm font-medium text-foreground">{p.name}</p>
                    <p className="font-mono text-xs tabular-nums text-muted-foreground">MOQ {p.moq}pcs</p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${p.sku} from quote tray`}
                    onClick={() => remove(p.slug)}
                    className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <X className="size-4" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="flex flex-col gap-2 border-t border-border p-4">
          <Link href="/contact" onClick={() => setOpen(false)} className={btn.primary}>
            Send Inquiry for {products.length} SKU{products.length === 1 ? '' : 's'}
          </Link>
          {products.length > 0 && (
            <button type="button" onClick={clear} className={btn.outline}>
              Clear Tray
            </button>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
