export function ServiceExpiredPage({ locale = 'en' }: { locale?: string }) {
  void locale
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 text-foreground">
      <section className="w-full max-w-xl rounded-xl border border-border bg-background p-8 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-flame">Service Notice</p>
        <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-foreground">
          Website Service Has Expired
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Please contact your service representative to renew and restore access.
        </p>
        <a
          className="mt-8 inline-flex rounded-lg border border-foreground bg-background px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-foreground hover:text-background"
          href="/admin/login"
        >
          Administrator Login
        </a>
      </section>
    </main>
  )
}
