import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Admin Login | Huoshan Leisure',
  robots: { index: false, follow: false },
}

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const { error } = await searchParams
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-background p-6 text-foreground">
      <form
        action="/api/auth/login"
        method="post"
        className="w-full max-w-md rounded-xl border border-border bg-background p-8"
      >
        <Link
          href="/"
          className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary"
        >
          Huoshan Leisure
        </Link>
        <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-foreground">
          Customer administration
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Sign in to manage products, articles, inquiries, site content and settings.
        </p>
        {error ? (
          <p
            role="alert"
            className="mt-5 rounded-md border-l-2 border-flame bg-accent px-4 py-3 text-sm text-foreground"
          >
            {error}
          </p>
        ) : null}
        <label className="mt-6 block text-sm font-semibold text-foreground" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="username"
          className="mt-2 h-11 w-full rounded-md border border-border bg-background px-3 text-base text-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
        />
        <label className="mt-4 block text-sm font-semibold text-foreground" htmlFor="password">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="mt-2 h-11 w-full rounded-md border border-border bg-background px-3 text-base text-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
        />
        <button
          type="submit"
          className="mt-6 h-11 w-full rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Sign in
        </button>
      </form>
    </section>
  )
}
