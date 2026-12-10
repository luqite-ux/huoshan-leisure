'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ChevronDown, ClipboardList, Menu, Search } from 'lucide-react'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { ASSET, CATEGORIES, PRODUCTS, type Category, type CategoryId } from '@/lib/data'
import { useQuote } from '@/lib/quote-context'
import { cn } from '@/lib/utils'

const DEFAULT_NAV = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/manufacturing', label: 'Factory' },
  { href: '/cases', label: 'Cases' },
  { href: '/quality', label: 'Quality' },
  { href: '/faq', label: 'FAQ' },
  { href: '/about', label: 'About' },
  { href: '/news', label: 'News' },
  { href: '/contact', label: 'Contact' },
]

export interface HeaderProductItem {
  slug: string
  sku: string
  name: string
  category: CategoryId
}

function SearchBox({ className, onDone }: { className?: string; onDone?: () => void }) {
  const router = useRouter()
  const [q, setQ] = useState('')
  return (
    <form
      role="search"
      className={cn('relative', className)}
      onSubmit={(e) => {
        e.preventDefault()
        const term = q.trim()
        router.push(term ? `/products?q=${encodeURIComponent(term)}` : '/products')
        onDone?.()
      }}
    >
      <label htmlFor="site-search" className="sr-only">
        Search SKUs, materials and sizes
      </label>
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
      <input
        id="site-search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search SKUs..."
        className="h-10 w-full rounded-full border border-border bg-background pl-9 pr-3.5 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 xl:text-sm"
      />
    </form>
  )
}

export function SiteHeader({
  logoUrl = `${ASSET}/logo-mark.png`,
  brandName = 'Huoshan Leisure',
  legalName = 'Ningbo Haishu Huoshan Leisure Products Co., Ltd.',
  categories = CATEGORIES,
  products = PRODUCTS.map((p) => ({ slug: p.slug, sku: p.sku, name: p.name, category: p.category })),
  navItems = DEFAULT_NAV,
  navStyle,
}: {
  logoUrl?: string
  brandName?: string
  legalName?: string
  categories?: Category[]
  products?: HeaderProductItem[]
  navItems?: Array<{ href: string; label: string }>
  navStyle?: CSSProperties
}) {
  const pathname = usePathname()
  const { items, setOpen } = useQuote()
  const [mega, setMega] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [hydrated, setHydrated] = useState(false)
  const megaRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const hoverOpenedAtRef = useRef(0)

  const links = navItems.length ? navItems : DEFAULT_NAV

  useEffect(() => {
    setHydrated(true)
  }, [])

  useEffect(() => {
    setMega(false)
    setDismissed(false)
    setMobile(false)
  }, [pathname])

  useEffect(() => {
    if (!mega) return
    const onPointerDown = (e: PointerEvent) => {
      if (!megaRef.current?.contains(e.target as Node)) {
        setMega(false)
        setDismissed(true)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMega(false)
        setDismissed(true)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [mega])

  const closeMegaOnSelect = () => {
    hoverOpenedAtRef.current = 0
    setMega(false)
    setDismissed(true)
  }

  const isActive = (href: string) =>
    hydrated && (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur print:hidden">
      <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between gap-4 px-4 md:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <img
            src={logoUrl}
            alt={legalName}
            loading="eager"
            decoding="sync"
            className="h-9 w-auto object-contain"
          />
          <span className="font-heading text-lg font-extrabold tracking-tight text-foreground">{brandName}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 xl:flex">
          {links.map((item) => {
            const active = isActive(item.href)
            const link = (
              <Link
                href={item.href}
                onClick={item.href === '/products' ? closeMegaOnSelect : undefined}
                aria-current={active ? 'page' : undefined}
                style={navStyle}
                className={cn(
                  'hq-typography relative inline-flex h-10 items-center px-2.5 text-sm font-medium transition-colors hover:text-foreground',
                  active ? 'text-foreground' : 'text-muted-foreground',
                )}
              >
                {item.label}
                {active && <span className="absolute inset-x-2.5 bottom-1 h-1 rounded-full bg-flame" aria-hidden />}
              </Link>
            )
            if (item.href !== '/products') return <div key={item.href}>{link}</div>
            return (
              <div
                key={item.href}
                ref={megaRef}
                className="relative flex items-center"
                onMouseEnter={() => {
                  if (!dismissed) {
                    hoverOpenedAtRef.current = Date.now()
                    setMega(true)
                  }
                }}
                onMouseLeave={() => {
                  hoverOpenedAtRef.current = 0
                  setMega(false)
                  setDismissed(false)
                }}
              >
                {link}
                <button
                  ref={triggerRef}
                  type="button"
                  aria-label="Toggle products menu"
                  aria-expanded={mega}
                  aria-controls="mega-products"
                  onClick={() => {
                    if (Date.now() - hoverOpenedAtRef.current < 450) {
                      hoverOpenedAtRef.current = 0
                      setDismissed(false)
                      setMega(true)
                      return
                    }
                    setDismissed(false)
                    setMega((v) => !v)
                  }}
                  className="-ml-1.5 inline-flex size-8 items-center justify-center rounded text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ChevronDown className={cn('size-4 transition-transform', mega && 'rotate-180')} aria-hidden />
                </button>
                {mega && (
                  <div id="mega-products" className="absolute left-1/2 top-full z-50 w-[860px] -translate-x-1/3 pt-2">
                    <div className="grid grid-cols-3 gap-6 rounded-3xl border border-border bg-background p-6 shadow-xl">
                      {categories.map((c) => (
                        <div key={c.id}>
                          <Link
                            href={`/products?category=${c.id}`}
                            onClick={closeMegaOnSelect}
                            className="font-heading text-sm font-bold text-foreground hover:text-primary"
                          >
                            {c.title}
                          </Link>
                          <p className="mt-1 text-sm leading-snug text-muted-foreground">{c.description}</p>
                          <ul className="mt-3 flex flex-col gap-1.5 border-t border-border pt-3">
                            {products.filter((p) => p.category === c.id).map((p) => (
                              <li key={p.slug}>
                                <Link
                                  href={`/products/${p.slug}`}
                                  onClick={closeMegaOnSelect}
                                  className="flex items-baseline gap-2 text-sm text-foreground hover:text-primary"
                                >
                                  <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">{p.sku}</span>
                                  <span className="truncate">{p.name}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <SearchBox className="hidden w-48 xl:block 2xl:w-56" />
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="relative inline-flex h-10 items-center gap-2 rounded-full border border-[#f2e2c2] bg-accent/65 px-3.5 text-sm font-semibold text-foreground transition-all hover:border-primary/40 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.96]"
          >
            <ClipboardList className="size-4" aria-hidden />
            <span className="hidden sm:inline">Quote Tray</span>
            <span
              aria-label={`${items.length} items in quote tray`}
              className="inline-flex min-w-5 items-center justify-center rounded-full bg-flame px-1.5 font-mono text-xs font-semibold tabular-nums text-primary-foreground"
            >
              {items.length}
            </span>
          </button>
          <button
            type="button"
            aria-label="Open navigation menu"
            onClick={() => setMobile(true)}
            className="inline-flex size-10 items-center justify-center rounded-md border border-border hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:hidden"
          >
            <Menu className="size-5" aria-hidden />
          </button>
        </div>
      </div>

      <Sheet open={mobile} onOpenChange={setMobile}>
        <SheetContent side="left" className="w-[320px] overflow-y-auto overscroll-contain bg-background">
          <SheetHeader>
            <SheetTitle className="font-heading">{brandName}</SheetTitle>
            <SheetDescription>Browse the Ningbo OEM factory website</SheetDescription>
          </SheetHeader>
          <div className="flex flex-col gap-4 px-4 pb-6">
            <SearchBox onDone={() => setMobile(false)} />
            <nav aria-label="Mobile" className="flex flex-col">
              {links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobile(false)}
                  style={navStyle}
                  className={cn(
                    'hq-typography border-b border-border py-3 text-base font-medium',
                    isActive(item.href) ? 'text-foreground' : 'text-muted-foreground',
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="flex flex-col gap-2">
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Product families</p>
              {categories.map((c) => (
                <Link
                  key={c.id}
                  href={`/products?category=${c.id}`}
                  onClick={() => setMobile(false)}
                  className="text-sm font-medium text-foreground hover:text-primary"
                >
                  {c.title}
                </Link>
              ))}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}
