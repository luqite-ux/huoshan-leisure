const base =
  'inline-flex h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'

export const btn = {
  primary: `${base} bg-primary text-primary-foreground hover:bg-primary-hover`,
  outline: `${base} border border-foreground/30 bg-background text-foreground hover:border-foreground hover:bg-accent`,
  light: `${base} bg-background text-foreground hover:bg-accent`,
  outlineLight: `${base} border border-background/70 text-background hover:bg-background/10`,
  small:
    'inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-border bg-background px-3 text-sm font-medium text-foreground transition-colors hover:border-foreground/40 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
}

export const eyebrow = 'font-mono text-xs font-semibold uppercase tracking-widest text-primary'
export const container = 'mx-auto w-full max-w-7xl px-4 md:px-6'
