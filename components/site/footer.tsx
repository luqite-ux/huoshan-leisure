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
    <footer className="mt-6 rounded-t-[2rem] bg-[#1f5630] text-[#fffdf8] print:hidden">
      <div className="mx-auto grid w-full max-w-7xl gap-9 px-4 py-14 md:grid-cols-2 md:gap-10 md:px-6 lg:grid-cols-[1.35fr_0.85fr_1fr_1.2fr] lg:gap-10">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5">
            <img src={logoUrl} alt={`${brandName} logo mark`} loading="eager" decoding="sync" className="h-10 w-auto object-contain" />
            <span className="font-heading text-xl font-black tracking-tight text-white">{brandName}</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#e8f5e9]">
            OEM manufacturer of pet agility tunnels, foldable cat tunnels, pop-up mesh tents, sponge lounge beds and clip-on
            small-pet hammocks. Ningbo, China, since 2006.
          </p>
        </div>

        <nav aria-label="Explore">
          <h2 className="font-heading text-xs font-extrabold uppercase tracking-widest text-[#fde68a]">Explore</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-[#f4fbf4] transition-colors hover:text-[#fde68a] hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Products">
          <h2 className="font-heading text-xs font-extrabold uppercase tracking-widest text-[#fde68a]">Products</h2>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/products?category=${c.id}`} className="text-[#f4fbf4] transition-colors hover:text-[#fde68a] hover:underline">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-heading text-xs font-extrabold uppercase tracking-widest text-[#fde68a]">Factory contact</h2>
          <address className="mt-4 flex flex-col gap-2.5 text-sm not-italic leading-relaxed text-[#f4fbf4]">
            <span>{address}</span>
            <a href={`mailto:${email}`} className="font-mono tabular-nums hover:text-[#fde68a] hover:underline">
              {email}
            </a>
            <span className="font-mono tabular-nums">
              {phones.map((num, idx) => (
                <span key={num}>
                  {idx > 0 ? ' / ' : ''}
                  <a href={`tel:${num.replace(/[^+\d]/g, '')}`} className="hover:text-[#fde68a] hover:underline">
                    {num}
                  </a>
                </span>
              ))}
            </span>
          </address>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto w-full max-w-7xl px-4 py-5 text-sm text-[#dcfce7] md:px-6">
          © {year} {legalName} All rights reserved.
        </p>
      </div>
    </footer>
  )
}
