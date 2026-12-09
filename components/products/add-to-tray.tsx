'use client'

import { Check, Plus } from 'lucide-react'
import { useQuote } from '@/lib/quote-context'
import { btn } from '@/lib/ui'

export function AddToTray({ slug }: { slug: string }) {
  const { has, toggle } = useQuote()
  const inTray = has(slug)
  return (
    <button type="button" aria-pressed={inTray} onClick={() => toggle(slug)} className={`${inTray ? btn.primary : btn.outline} print:hidden`}>
      {inTray ? <Check className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
      {inTray ? 'In Quote Tray' : 'Add to Quote Tray'}
    </button>
  )
}
