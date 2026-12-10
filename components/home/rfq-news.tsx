import Link from 'next/link'
import { ArrowRight, Mail, MapPin, Newspaper, Phone } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'
import { RfqForm } from '@/components/site/rfq-form'
import type { PublicArticleRecord } from '@/lib/data-queries'
import { COMPANY } from '@/lib/data'
import { container, eyebrow } from '@/lib/ui'

export function RfqNews({
  articles = [],
  eyebrowText = 'Request for quotation',
  heading = 'Send your specification to the factory',
  address = COMPANY.address,
  phones = [...COMPANY.phones],
  email = COMPANY.email,
  productOptions,
}: {
  articles?: PublicArticleRecord[]
  eyebrowText?: string
  heading?: string
  address?: string
  phones?: string[]
  email?: string
  productOptions?: Array<{ slug: string; sku: string; name: string; moq: number }>
}) {
  return (
    <section id="sec-rfq-news-bridge" className="border-t border-border bg-background py-16 md:py-20">
      <div className={container}>
        <div className="grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col rounded-3xl border border-border bg-background p-6 shadow-xs">
              <p className={eyebrow}>News</p>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-foreground">News</h2>
              {articles.length === 0 ? (
                <div className="mt-5 flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-[#f2e2c2] bg-accent/40 px-6 py-10 text-center">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-background text-flame shadow-xs" aria-hidden>
                    <Newspaper className="size-6" />
                  </span>
                  <p className="mt-3 text-base font-bold text-foreground">No posts published yet</p>
                  <p className="mt-1 text-sm text-muted-foreground">Company and product updates will appear here.</p>
                </div>
              ) : (
                <ul className="mt-5 flex flex-1 flex-col gap-4">
                  {articles.slice(0, 3).map((post) => (
                    <li key={post.id} className="rounded-2xl border border-border bg-background p-4">
                      <Link href={`/news/${post.slug}`} className="group block">
                        <h3 className="line-clamp-2 font-heading text-base font-bold text-foreground group-hover:text-primary group-hover:underline">
                          {post.title}
                        </h3>
                        {post.excerpt ? (
                          <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{post.excerpt}</p>
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              <Link href="/news" className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline">
                Open the News hub <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-3">
            <div className="rounded-3xl border border-[#f2e2c2] bg-accent/35 p-6 shadow-xs md:p-8">
              <p className={eyebrow}>{eyebrowText}</p>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-foreground md:text-3xl">
                {heading}
              </h2>
              <ul className="mt-5 grid gap-3 text-sm text-foreground sm:grid-cols-2">
                <li className="flex gap-2.5 sm:col-span-2">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                  <span>{address}</span>
                </li>
                <li className="flex gap-2.5">
                  <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                  <span className="font-mono tabular-nums">{phones.join(' / ')}</span>
                </li>
                <li className="flex gap-2.5">
                  <Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                  <a href={`mailto:${email}`} className="font-mono tabular-nums hover:underline">
                    {email}
                  </a>
                </li>
              </ul>
              <div className="mt-6 border-t border-border pt-6">
                <RfqForm compact productOptions={productOptions} />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
