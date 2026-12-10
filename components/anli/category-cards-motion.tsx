import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'
import type { Category, Product } from '@/lib/data'
import { container, eyebrow } from '@/lib/ui'

export interface CategoryCardsMotionProps {
  eyebrowText?: string
  heading?: string
  categories: Category[]
  products: Product[]
}

export function CategoryCardsMotion({
  eyebrowText = 'Product families',
  heading = 'Three core families, one Ningbo plant',
  categories,
  products,
}: CategoryCardsMotionProps) {
  return (
    <section id="sec-category-bento" className="bg-background py-16 md:py-20">
      <div className={container}>
        <Reveal>
          <p className={eyebrow}>{eyebrowText}</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            {heading}
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {categories.map((c, i) => {
            const items = products.filter((p) => p.category === c.id)
            return (
              <Reveal key={c.id} delay={i * 100}>
                <Link
                  href={`/products?category=${c.id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/35 hover:shadow-xl motion-reduce:hover:translate-y-0"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={c.coverFieldImage}
                      alt={c.coverAlt}
                      loading="eager"
                      decoding="sync"
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-heading text-xl font-extrabold text-foreground">{c.title}</h3>
                      <span className="shrink-0 rounded-full border border-flame/25 bg-accent px-3 py-1 font-mono text-xs font-semibold tabular-nums text-[#9a3412]">
                        {items.length} SKUs
                      </span>
                    </div>
                    <p className="mt-2.5 flex-1 text-base leading-relaxed text-muted-foreground">{c.description}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary">
                      <span>Explore {c.pill}</span>
                      <span className="inline-flex size-6 items-center justify-center rounded-full bg-[#eef8ef] transition-transform group-hover:translate-x-1">
                        <ArrowRight className="size-3.5" aria-hidden />
                      </span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
