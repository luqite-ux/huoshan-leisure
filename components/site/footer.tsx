import Link from 'next/link'
import { ASSET, CATEGORIES, COMPANY, type Category } from '@/lib/data'

const LINKS = [
  { href: '/products', label: 'Products' },
  { href: '/manufacturing', label: 'Factory' },
  { href: '/cases', label: 'Cases' },
  { href: '/quality', label: 'Quality' },
  { href: '/faq', label: 'FAQ' },
  { href: '/about', label: 'About' },
  { href: '/news', label: 'News' },
  { href: '/contact', label: 'Contact' },
]

export function SiteFooter({
  logoUrl = `${ASSET}/logo-mark.png`,
  brandName = COMPANY.short,
  legalName = COMPANY.name,
  address = COMPANY.address,
  email = COMPANY.email,
  phones = [...COMPANY.phones],
  categories = CATEGORIES,
}: {
  logoUrl?: string
  brandName?: string
  legalName?: string
  address?: string
  email?: string
  phones?: string[]
  categories?: Category[]
}) {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-foreground text-background print:hidden">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 md:grid-cols-12 md:px-6">
        <div className="md:col-span-5">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <img src={logoUrl} alt={`${brandName} logo mark`} loading="eager" decoding="sync" className="h-10 w-auto object-contain" />
            <span className="font-heading text-lg font-extrabold">{brandName}</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-background">
            OEM manufacturer of pet agility tunnels, foldable cat tunnels, pop-up mesh tents, sponge lounge beds and clip-on
            small-pet hammocks. Ningbo, China, since 2006.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-background">Explore</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-background hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-5 flex flex-col gap-2 text-sm">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/products?category=${c.id}`} className="text-background hover:underline">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-background">Factory contact</h2>
          <address className="mt-4 flex flex-col gap-2 text-sm not-italic leading-relaxed text-background">
            <span>{address}</span>
            <a href={`mailto:${email}`} className="font-mono tabular-nums hover:underline">
              {email}
            </a>
            <span className="font-mono tabular-nums">
              {phones.map((num, idx) => (
                <span key={num}>
                  {idx > 0 ? ' / ' : ''}
                  <a href={`tel:${num.replace(/[^+\d]/g, '')}`} className="hover:underline">
                    {num}
                  </a>
                </span>
              ))}
            </span>
          </address>
        </div>
      </div>
      <div className="border-t border-background/20">
        <p className="mx-auto w-full max-w-7xl px-4 py-5 text-sm text-background md:px-6">
          © {year} {legalName} All rights reserved.
        </p>
      </div>
    </footer>
  )
}
