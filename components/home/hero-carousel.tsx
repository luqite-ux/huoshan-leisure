'use client'

import Link from 'next/link'
import { useEffect, useState, type CSSProperties } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { ASSET } from '@/lib/data'
import { btn } from '@/lib/ui'
import { cn } from '@/lib/utils'

export interface HeroSlide {
  image: string
  alt: string
  eyebrow?: string
  title: string
  body: string
  tone: 'forest' | 'cream' | 'navy'
  ctas: [{ href: string; label: string }, { href: string; label: string }]
}

const DEFAULT_SLIDES: HeroSlide[] = [
  {
    image: `${ASSET}/banner-1.webp`,
    alt: 'Dogs and cats playing around a foldable tunnel and pop-up tent on a sunlit lawn',
    eyebrow: 'Ningbo OEM Since 2006',
    title: 'OEM Pet Agility Tunnels & Foldable Play Tents Direct from Ningbo',
    body: 'Spring-steel tunnels, crinkle cat tunnels and pop-up tents built in our own plant, shipped to pet brands and distributors worldwide.',
    tone: 'forest',
    ctas: [
      { href: '/products', label: 'Explore 9 Product Series' },
      { href: '/contact', label: 'Request Custom Sample' },
    ],
  },
  {
    image: `${ASSET}/banner-2.webp`,
    alt: 'Five pop-up pet tents on a grass island with a corgi and a cat resting inside',
    eyebrow: '200+ Configurable Specs',
    title: '200+ Specifications & 7–10 Day Rapid OEM Prototyping',
    body: 'Custom size, fabric, color and print on tents, beds and tunnels, with refundable sample fees on bulk orders.',
    tone: 'cream',
    ctas: [
      { href: '/products', label: 'Browse Specifications' },
      { href: '/contact', label: 'Start an OEM Project' },
    ],
  },
  {
    image: `${ASSET}/banner-3.webp`,
    alt: 'Pet shelters in front of a world map and a container port',
    eyebrow: 'Container Fulfillment',
    title: 'Dependable Container Fulfilment with 20–45 Day Lead Times',
    body: 'Planned production, in-process QC and loading support from Ningbo port for full-container programs.',
    tone: 'navy',
    ctas: [
      { href: '/manufacturing', label: 'Tour Our Ningbo Plant' },
      { href: '/products', label: 'View Specifications' },
    ],
  },
]

const MOBILE_TONE_BG: Record<HeroSlide['tone'], string> = {
  forest: 'max-lg:bg-[#173823]',
  cream: 'max-lg:bg-[#FFF6DE]',
  navy: 'max-lg:bg-[#122845]',
}

export interface HeroCarouselProps {
  slides?: HeroSlide[]
  eyebrowStyle?: CSSProperties
  titleStyle?: CSSProperties
  bodyStyle?: CSSProperties
}

export function HeroCarousel({
  slides = DEFAULT_SLIDES,
  eyebrowStyle,
  titleStyle,
  bodyStyle,
}: HeroCarouselProps) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const activeSlides = slides.length ? slides : DEFAULT_SLIDES

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false)
  }, [])

  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => setIndex((i) => (i + 1) % activeSlides.length), 7000)
    return () => clearInterval(id)
  }, [playing, activeSlides.length])

  const go = (n: number) => setIndex((n + activeSlides.length) % activeSlides.length)

  return (
    <section id="sec-hero" aria-roledescription="carousel" aria-label="Featured manufacturing highlights" className="relative isolate w-full overflow-hidden bg-background">
      <div className="relative w-full lg:aspect-[12/5]">
        {activeSlides.map((s, i) => {
          const active = i === index
          const light = s.tone === 'cream'
          const Heading = i === 0 ? 'h1' : 'h2'
          return (
            <div
              key={`${s.image}-${i}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${activeSlides.length}`}
              aria-hidden={!active}
              className={cn(
                'lg:absolute lg:inset-0',
                active ? 'relative z-10 block opacity-100' : 'pointer-events-none absolute inset-0 z-0 hidden opacity-0',
              )}
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto">
                <img
                  src={s.image}
                  alt={s.alt}
                  loading="eager"
                  fetchPriority={i === 0 ? 'high' : 'auto'}
                  className="size-full object-cover object-[76%_center] lg:absolute lg:inset-0"
                />
                {s.tone === 'forest' && (
                  <div className="pointer-events-none hidden bg-gradient-to-r from-[#0F2418]/80 via-[#0F2418]/45 to-transparent lg:absolute lg:inset-y-0 lg:left-0 lg:block lg:w-[46%]" aria-hidden />
                )}
                {s.tone === 'navy' && (
                  <div className="pointer-events-none hidden bg-gradient-to-r from-[#0B1E36]/75 to-transparent lg:absolute lg:inset-y-0 lg:left-0 lg:block lg:w-[46%]" aria-hidden />
                )}
              </div>

              <div className={cn('relative z-10 mx-auto flex w-full max-w-7xl items-center px-4 pb-20 pt-6 md:px-6 lg:h-full lg:pb-20 lg:pt-10', MOBILE_TONE_BG[s.tone])}>
                <div className="max-w-xl">
                  {s.eyebrow ? (
                    <p
                      className={cn(
                        'hq-typography mb-3 inline-flex items-center rounded-full px-3.5 py-1 font-heading text-xs font-extrabold uppercase tracking-[0.14em]',
                        light
                          ? 'border border-primary/20 bg-white/90 text-[#1E5B3A]'
                          : 'border border-white/25 bg-white/15 text-[#FEF08A] backdrop-blur-xs',
                      )}
                      style={i === 0 ? eyebrowStyle : undefined}
                    >
                      {s.eyebrow}
                    </p>
                  ) : null}
                  <Heading
                    className={cn(
                      'hq-typography text-3xl font-black leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl',
                      light ? 'text-[#1E2D24]' : 'text-[#FFFFFF]',
                    )}
                    style={i === 0 ? titleStyle : undefined}
                  >
                    {s.title}
                  </Heading>
                  <p
                    className={cn(
                      'hq-typography mt-3.5 text-base leading-relaxed sm:text-lg',
                      light ? 'text-[#283B30]' : 'text-[#FFFFFF]/95',
                    )}
                    style={i === 0 ? bodyStyle : undefined}
                  >
                    {s.body}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link href={s.ctas[0].href} tabIndex={active ? 0 : -1} className={cn(light ? btn.primary : btn.light, 'active:scale-[0.96]')}>
                      {s.ctas[0].label}
                    </Link>
                    <Link
                      href={s.ctas[1].href}
                      tabIndex={active ? 0 : -1}
                      className={cn(
                        light
                          ? 'inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#1E2D24]/30 bg-[#FFFFFF] px-6 text-sm font-bold text-[#1E2D24] shadow-xs transition-all hover:-translate-y-0.5 hover:border-primary hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
                          : btn.outlineLight,
                        'active:scale-[0.96]',
                      )}
                    >
                      {s.ctas[1].label}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="absolute bottom-4 left-1/2 z-20 flex w-full max-w-7xl -translate-x-1/2 px-4 md:px-6 lg:bottom-5">
        <div className="flex items-center gap-1 rounded-full border border-border bg-background/95 p-1 shadow-sm">
          <button type="button" aria-label="Previous slide" onClick={() => go(index - 1)} className="inline-flex size-9 items-center justify-center rounded-full text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.96]">
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex size-9 items-center justify-center rounded-full text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.96]"
          >
            {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
          </button>
          <button type="button" aria-label="Next slide" onClick={() => go(index + 1)} className="inline-flex size-9 items-center justify-center rounded-full text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.96]">
            <ChevronRight className="size-5" aria-hidden />
          </button>
          <div className="mx-2 flex items-center gap-1.5" role="tablist" aria-label="Choose slide">
            {activeSlides.map((s, i) => (
              <button
                key={`${s.image}-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className="group flex h-9 items-center focus-visible:outline-none"
              >
                <span className={cn('block h-1 rounded-full transition-[width,background-color] group-focus-visible:ring-2 group-focus-visible:ring-ring', i === index ? 'w-10 bg-flame' : 'w-5 bg-border group-hover:bg-muted-foreground')} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
