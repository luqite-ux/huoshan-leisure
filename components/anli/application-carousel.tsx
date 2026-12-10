'use client'

import Link from 'next/link'
import { useRef } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { FieldImage } from '@/components/site/field-image'
import { Reveal } from '@/components/site/reveal'
import { BUYERS, OUTDOOR_VERIFIED } from '@/lib/data'
import { container, eyebrow } from '@/lib/ui'

export interface ApplicationCarouselProps {
  eyebrowText?: string
  heading?: string
  buyers?: Array<{ title: string; text: string }>
}

export function ApplicationCarousel({
  eyebrowText = 'Field deployments',
  heading = 'Built for the lawn, the living room and the container',
  buyers = BUYERS,
}: ApplicationCarouselProps) {
  const track = useRef<HTMLUListElement>(null)
  const scroll = (dir: 1 | -1) => {
    const el = track.current
    if (el) el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: 'smooth' })
  }

  return (
    <section id="sec-cases-buyers" className="border-t border-border bg-background py-16 md:py-20">
      <div className={container}>
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={eyebrow}>{eyebrowText}</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              {heading}
            </h2>
          </div>
          <Link href="/cases" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
            See the full gallery <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <Reveal className="min-w-0">
            <ul ref={track} aria-label="Outdoor field deployment scenes" className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:thin]">
              {OUTDOOR_VERIFIED.map((n) => (
                <li key={n} className="w-[85%] shrink-0 snap-start sm:w-[60%]">
                  <FieldImage n={n} eager />
                </li>
              ))}
            </ul>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                aria-label="Scroll scenes left"
                onClick={() => scroll(-1)}
                className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-background shadow-xs transition-all hover:border-primary/40 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.95]"
              >
                <ChevronLeft className="size-5" aria-hidden />
              </button>
              <button
                type="button"
                aria-label="Scroll scenes right"
                onClick={() => scroll(1)}
                className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-background shadow-xs transition-all hover:border-primary/40 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.95]"
              >
                <ChevronRight className="size-5" aria-hidden />
              </button>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <h3 className="font-heading text-lg font-extrabold text-foreground">Who we build for</h3>
            <ul className="mt-4 flex flex-col divide-y divide-border rounded-3xl border border-[#f2e2c2] bg-accent/45 shadow-xs">
              {buyers.map((b) => (
                <li key={b.title} className="p-4">
                  <p className="text-sm font-bold text-foreground">{b.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
