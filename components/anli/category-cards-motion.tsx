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
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:hover:translate-y-0"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={c.coverFieldImage}
                      alt={c.coverAlt}
                      loading="eager"
                      decoding="sync"
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-heading text-xl font-bold text-foreground">{c.title}</h3>
                      <span className="shrink-0 rounded bg-accent px-2 py-1 font-mono text-xs font-semibold tabular-nums text-foreground shadow-[inset_0_-2px_0_var(--flame)]">
                        {items.length} SKUs
                      </span>
                    </div>
                    <p className="mt-2 flex-1 text-base leading-relaxed text-muted-foreground">{c.description}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      Explore {c.pill}
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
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
