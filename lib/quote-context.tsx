'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'

interface QuoteState {
  items: string[]
  open: boolean
  setOpen: (open: boolean) => void
  add: (slug: string) => void
  remove: (slug: string) => void
  toggle: (slug: string) => void
  clear: () => void
  has: (slug: string) => boolean
}

const QuoteContext = createContext<QuoteState | null>(null)

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<string[]>([])
  const [open, setOpen] = useState(false)

  const add = useCallback((slug: string) => setItems((prev) => (prev.includes(slug) ? prev : [...prev, slug])), [])
  const remove = useCallback((slug: string) => setItems((prev) => prev.filter((s) => s !== slug)), [])
  const toggle = useCallback(
    (slug: string) => setItems((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug])),
    [],
  )
  const clear = useCallback(() => setItems([]), [])

  const value = useMemo<QuoteState>(
    () => ({ items, open, setOpen, add, remove, toggle, clear, has: (slug) => items.includes(slug) }),
    [items, open, add, remove, toggle, clear],
  )

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
}

export function useQuote() {
  const ctx = useContext(QuoteContext)
  if (!ctx) throw new Error('useQuote must be used inside QuoteProvider')
  return ctx
}
