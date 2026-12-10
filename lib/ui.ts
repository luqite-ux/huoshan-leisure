const base =
  'inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'

export const btn = {
  primary: `${base} bg-primary text-primary-foreground shadow-sm hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-md`,
  outline: `${base} border border-foreground/20 bg-background text-foreground hover:-translate-y-0.5 hover:border-primary/50 hover:bg-accent`,
  light: `${base} bg-background text-foreground shadow-sm hover:-translate-y-0.5 hover:bg-accent hover:shadow-md`,
  outlineLight: `${base} border border-background/75 bg-white/10 text-background backdrop-blur-xs hover:-translate-y-0.5 hover:bg-background/20`,
  small:
    'inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-border bg-background px-3.5 text-sm font-semibold text-foreground transition-all hover:border-primary/40 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
}

export const eyebrow =
  'inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-[#eef8ef] px-3.5 py-1 font-heading text-xs font-extrabold uppercase tracking-wider text-primary'
export const container = 'mx-auto w-full max-w-7xl px-4 md:px-6'
