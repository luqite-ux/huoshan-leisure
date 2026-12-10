import Link from 'next/link'
import { eyebrow } from '@/lib/ui'

export function PageHero({
  eyebrowText,
  title,
  description,
  crumbs = [],
}: {
  eyebrowText: string
  title: string
  description: string
  crumbs?: { href: string; label: string }[]
}) {
  return (
    <section className="border-b border-border bg-gradient-to-b from-[#fffaf0] to-background">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-primary">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.href} className="flex items-center gap-2">
                <span aria-hidden>/</span>
                <Link href={c.href} className="hover:text-primary">
                  {c.label}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <p className={eyebrow}>{eyebrowText}</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-black tracking-tight text-foreground md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{description}</p>
        <span className="mt-6 block h-1.5 w-14 rounded-full bg-flame" aria-hidden />
      </div>
    </section>
  )
}
