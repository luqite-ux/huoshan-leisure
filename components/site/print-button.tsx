'use client'

import { Printer } from 'lucide-react'
import { btn } from '@/lib/ui'

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className={`${btn.outline} print:hidden`}>
      <Printer className="size-4" aria-hidden />
      Print Spec Sheet
    </button>
  )
}
