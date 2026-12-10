'use client'

import { useEffect, useRef, useState } from 'react'
import { COMPANY_PHOTOS, WORKSHOP_ARCHIVE_ITEMS } from '@/lib/data'
import { container, eyebrow } from '@/lib/ui'
import { cn } from '@/lib/utils'

export interface StickyChapter {
  title: string
  text: string
  photos: number[]
}

const DEFAULT_CHAPTERS: StickyChapter[] = [
  {
    title: 'Office & Order Desk',
    text: 'Plant reception, commercial order coordination and sample tracking run directly out of our Ningbo offices.',
    photos: [1, 2, 0],
  },
  {
    title: 'Cutting & Material Prep',
    text: 'Bulk rolls of Oxford, twill, crinkle film and plush are stacked alongside boxed spring-steel rings and cut on long tables.',
    photos: [3, 7],
  },
  {
    title: 'High-Speed Sewing',
    text: 'Frames are sleeved, printed panels joined and bindings locked across our active industrial sewing lines.',
    photos: [4],
  },
  {
    title: 'Finished Tunnel Sorting',
    text: 'Completed tunnels and tents are folded, checked by SKU batch and handled with roughly 1,000,000 RMB/mo of throughput value.',
    photos: [5],
  },
  {
    title: 'Inventory Staging & Packing',
    text: 'Bagged units are stacked on shelving racks and boxed to your export carton artwork at 50,000 pcs/month capacity.',
    photos: [6],
  },
]

export interface StickyChapterShowcaseProps {
  eyebrowText?: string
  heading?: string
  chapters?: StickyChapter[]
}

export function StickyChapterShowcase({
  eyebrowText = 'Workshop walkthrough',
  heading = 'From fabric roll to packed carton',
  chapters = DEFAULT_CHAPTERS,
}: StickyChapterShowcaseProps) {
  const [active, setActive] = useState(0)
  const [photoIdx, setPhotoIdx] = useState(0)
  const refs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const idx = Number((e.target as HTMLElement).dataset.index)
            setActive(idx)
            setPhotoIdx(0)
          }
        }
      },
      { rootMargin: '-38% 0px -42% 0px', threshold: 0 },
    )
    refs.current.forEach((n) => n && observer.observe(n))
    return () => observer.disconnect()
  }, [])

  const chapter = chapters[active] ?? chapters[0]
  const photoIndex = chapter.photos[Math.min(photoIdx, chapter.photos.length - 1)] ?? 0
  const photo = COMPANY_PHOTOS[photoIndex]
  const itemMeta = WORKSHOP_ARCHIVE_ITEMS[photoIndex]

  return (
    <section id="sec-factory-chapters" className="border-t border-border bg-background py-16 md:py-20">
      <div className={container}>
        <p className={eyebrow}>{eyebrowText}</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
          {heading}
        </h2>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-3xl border border-border bg-background shadow-sm">
              <img
                key={photo}
                src={photo}
                alt={itemMeta?.caption ?? `${chapter.title} at the Huoshan Leisure plant`}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="flex items-center justify-between gap-3 border-t border-border bg-accent/40 px-5 py-3.5">
                <div>
                  <p className="text-sm font-semibold text-foreground">{itemMeta?.title ?? chapter.title}</p>
                  <p className="text-xs text-muted-foreground">{itemMeta?.caption}</p>
                </div>
                {chapter.photos.length > 1 && (
                  <div className="flex shrink-0 gap-1.5">
                    {chapter.photos.map((pNum, i) => (
                      <button
                        key={pNum}
                        type="button"
                        aria-label={`Show photo ${i + 1} for ${chapter.title}`}
                        aria-pressed={i === photoIdx}
                        onClick={() => setPhotoIdx(i)}
                        className={cn(
                          'h-2 w-8 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                          i === photoIdx ? 'bg-flame' : 'bg-border hover:bg-muted-foreground',
                        )}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <ol className="flex flex-col gap-4">
            {chapters.map((c, i) => {
              const isCurrent = active === i
              return (
                <li
                  key={c.title}
                  data-index={i}
                  ref={(n) => {
                    refs.current[i] = n
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActive(i)
                      setPhotoIdx(0)
                    }}
                    className={cn(
                      'w-full rounded-3xl border p-6 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      isCurrent ? 'border-primary/45 bg-accent/80 shadow-xs' : 'border-border bg-background hover:border-primary/30 hover:bg-accent/40',
                    )}
                  >
                    <span className="inline-flex rounded-full bg-[#eef8ef] px-2.5 py-0.5 font-mono text-xs font-semibold tabular-nums text-primary">
                      STAGE {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="mt-2 block font-heading text-xl font-extrabold text-foreground">{c.title}</span>
                    <span className="mt-2 block text-base leading-relaxed text-muted-foreground">{c.text}</span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
