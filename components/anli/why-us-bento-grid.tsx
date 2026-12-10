'use client'

import { useState } from 'react'
import { Factory, Layers, Printer, ShieldCheck, Waves } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'
import { container, eyebrow } from '@/lib/ui'
import { cn } from '@/lib/utils'

const ICONS = [Layers, ShieldCheck, Waves, Printer, Factory]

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
          <div className="mt-10 flex flex-col gap-3 lg:h-[360px] lg:flex-row">
            {panels.map((panel, i) => {
              const Icon = ICONS[i % ICONS.length]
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
                    'flex min-w-0 flex-col rounded-3xl border p-6 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.99] motion-reduce:transition-none',
                    isActive
                      ? 'border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/20 lg:flex-[3]'
                      : 'border-border bg-background text-foreground hover:border-primary/35 hover:bg-accent/60 lg:flex-1',
                  )}
                >
                  <span
                    className={cn(
                      'inline-flex size-11 shrink-0 items-center justify-center rounded-2xl transition-colors',
                      isActive ? 'bg-white/20 text-white' : 'bg-accent text-flame',
                    )}
                    aria-hidden
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="mt-auto pt-6 font-heading text-lg font-extrabold leading-snug">{panel.title}</span>
                  <span
                    className={cn(
                      'mt-2 text-base leading-relaxed',
                      isActive ? 'block text-primary-foreground' : 'block text-muted-foreground lg:hidden',
                    )}
                  >
                    {panel.text}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
