'use client'

import Link from 'next/link'
import { useState } from 'react'
import { FIELD_SCENES_DATA, OUTDOOR } from '@/lib/data'

export function FieldImage({ n, className = '', eager = false }: { n: number; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  const meta = FIELD_SCENES_DATA.find((x) => x.n === n)
  const src = meta?.src ?? OUTDOOR(n)
  const altText = meta ? `${meta.title} (${meta.sku})` : 'Pet agility equipment deployed outdoors'
  const captionTitle = meta ? meta.title : 'Outdoor Deployment'
  const captionSub = meta ? `${meta.sku} · ${meta.setting}` : 'Field deployment'

  const inner = (
    <figure className={`group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-md motion-reduce:hover:translate-y-0 ${className}`}>
      <div className="aspect-[4/3] w-full overflow-hidden">
        <img
          src={src}
          alt={altText}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          onError={() => setFailed(true)}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
        />
      </div>
      <figcaption className="flex flex-1 flex-col justify-between gap-1 border-t border-border p-3.5">
        <span className="font-heading text-sm font-bold leading-snug text-foreground group-hover:text-primary">{captionTitle}</span>
        <span className="font-mono text-xs tabular-nums text-muted-foreground">{captionSub}</span>
      </figcaption>
    </figure>
  )

  return meta?.slug ? (
    <Link href={`/products/${meta.slug}`} className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl">
      {inner}
    </Link>
  ) : (
    inner
  )
}
