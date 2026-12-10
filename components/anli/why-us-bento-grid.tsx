'use client'

import { useState } from 'react'
import { Factory, Layers, Printer, ShieldCheck, Waves } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'
import { ASSET } from '@/lib/data'
import { container, eyebrow } from '@/lib/ui'
import { cn } from '@/lib/utils'

const ICONS = [Layers, ShieldCheck, Waves, Printer, Factory]

const PANEL_VISUALS = [
  {
    image: `${ASSET}/company-8.webp`,
    alt: 'Coiled high-manganese spring-steel wire rings staged for tunnel framing',
    tags: ['Twist-Flat Folding', 'Spring-Back Rings'],
  },
  {
    image: `${ASSET}/outdoor-image14.webp`,
    alt: 'Heavy-duty blue Oxford dog agility tunnel set up on outdoor turf',
    tags: ['Oxford & Cationic', 'Outdoor Turf Grade'],
  },
  {
    image: `${ASSET}/outdoor-image24.webp`,
    alt: 'Striped bolster pet bed with soft plush sensory liner',
    tags: ['Crinkle Film Liner', 'Plush Mats'],
  },
  {
    image: `${ASSET}/outdoor-image26.webp`,
    alt: 'Custom-printed pop-up pet tent connected to foldable play tunnel',
    tags: ['1,000–2,000 pcs MOQ', 'Full-Color Print'],
  },
  {
    image: `${ASSET}/company-5.webp`,
    alt: 'High-speed industrial sewing floor inside the Ningbo facility',
    tags: ['2,018 m² Plant', '50,000 pcs/mo'],
  },
]

export interface WhyUsBentoGridProps {
  eyebrowText?: string
  heading?: string
  panels?: Array<{ title: string; text: string }>
}

const DEFAULT_PANELS = [
  {
    title: 'High-Manganese Spring Steel Framing',
    text: 'Tunnel rings and tent frames use spring steel that twists flat for compact transport and springs back to shape on setup.',
  },
  {
    title: 'Tear-Resistant Oxford & Cationic Fabrics',
    text: 'Outdoor agility tunnels use dense Oxford and cationic weaves chosen for abrasion resistance on grass and turf.',
  },
  {
    title: 'Built-In Crinkle & Plush Sensory Engineering',
    text: 'Crinkle film liners and plush mats are sewn directly at our factory so cat gear arrives ready for indoor play and rest.',
  },
  {
    title: 'Custom Printing & Flexible Trial MOQ',
    text: 'Full-color custom artwork and custom colorways start from 1,000 to 2,000 pcs, with smaller trials reviewed case by case.',
  },
  {
    title: 'Direct Ningbo Factory Execution',
    text: 'Cutting, high-speed sewing, sorting and export carton packing happen under one 2,018 m² Ningbo roof.',
  },
]

export function WhyUsBentoGrid({
  eyebrowText = 'Why Huoshan Leisure',
  heading = 'Engineered where it is made',
  panels = DEFAULT_PANELS,
}: WhyUsBentoGridProps) {
  const [active, setActive] = useState(0)

  return (
    <section id="sec-why-us-bento" className="border-t border-border bg-background py-16 md:py-20">
      <div className={container}>
        <Reveal>
          <p className={eyebrow}>{eyebrowText}</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            {heading}
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <div className="mt-10 flex flex-col gap-3.5 lg:h-[400px] lg:flex-row">
            {panels.map((panel, i) => {
              const Icon = ICONS[i % ICONS.length]
              const visual = PANEL_VISUALS[i % PANEL_VISUALS.length]
              const isActive = active === i
              return (
                <button
                  key={panel.title}
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={cn(
                    'group relative isolate flex min-h-[240px] min-w-0 flex-col overflow-hidden rounded-3xl border p-6 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.99] motion-reduce:transition-none lg:min-h-0',
                    isActive
                      ? 'border-primary shadow-xl shadow-primary/15 lg:flex-[2.8]'
                      : 'border-border/80 shadow-sm hover:border-primary/40 hover:shadow-md lg:flex-1',
                  )}
                >
                  <img
                    src={visual.image}
                    alt={visual.alt}
                    loading="eager"
                    decoding="sync"
                    className={cn(
                      'pointer-events-none absolute inset-0 -z-20 size-full object-cover transition-transform duration-500 motion-reduce:transform-none',
                      isActive ? 'scale-[1.03]' : 'scale-100 group-hover:scale-[1.04]',
                    )}
                  />
                  <div
                    className={cn(
                      'pointer-events-none absolute inset-0 -z-10 transition-opacity duration-300',
                      isActive
                        ? 'bg-gradient-to-t from-[#133b21]/95 via-[#133b21]/55 to-[#133b21]/15'
                        : 'bg-gradient-to-t from-[#163823]/92 via-[#163823]/55 to-[#163823]/25 group-hover:from-[#133b21]/90',
                    )}
                    aria-hidden
                  />

                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={cn(
                        'inline-flex size-11 shrink-0 items-center justify-center rounded-2xl border backdrop-blur-xs transition-colors',
                        isActive
                          ? 'border-white/30 bg-white/20 text-white'
                          : 'border-white/20 bg-white/15 text-[#FEF08A]',
                      )}
                      aria-hidden
                    >
                      <Icon className="size-5" />
                    </span>
                    <span className="rounded-full border border-white/25 bg-black/25 px-2.5 py-0.5 font-mono text-xs font-semibold tabular-nums text-white/90 backdrop-blur-xs">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="mt-auto pt-6">
                    <div
                      className={cn(
                        'mb-3 flex-wrap gap-1.5',
                        isActive ? 'flex' : 'flex lg:hidden',
                      )}
                    >
                      {visual.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#FEF08A]/35 bg-white/15 px-2.5 py-0.5 text-xs font-bold text-[#FEF08A] backdrop-blur-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="block font-heading text-lg font-extrabold leading-snug text-white md:text-xl">
                      {panel.title}
                    </span>
                    <span
                      className={cn(
                        'mt-2 text-sm leading-relaxed text-white/90 sm:text-base',
                        isActive ? 'block' : 'block lg:hidden',
                      )}
                    >
                      {panel.text}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
