'use client'

import { useCallback, useEffect, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import {
  createInquiryCaptchaScope,
  createLatestCaptchaRequestController,
} from '@/lib/inquiry-captcha-scope'

type CaptchaResponse = {
  svg: string
  token: string
  expiresAt: number
}

type InquiryCaptchaFieldProps = {
  tokenName?: string
  answerName?: string
  scopeName?: string
  refreshKey?: number
  onStateChange?: (state: { scope: string; token: string; ready: boolean }) => void
  className?: string
}

export function InquiryCaptchaField({
  tokenName = 'captchaToken',
  answerName = 'captchaAnswer',
  scopeName = 'captchaScope',
  refreshKey = 0,
  onStateChange,
  className = '',
}: InquiryCaptchaFieldProps) {
  const [scope] = useState(() => createInquiryCaptchaScope())
  const [requests] = useState(() => createLatestCaptchaRequestController())
  const [challenge, setChallenge] = useState<CaptchaResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    const request = requests.begin()
    setLoading(true)
    setError('')
    setChallenge(null)
    onStateChange?.({ scope, token: '', ready: false })
    try {
      const response = await fetch(`/api/captcha?scope=${encodeURIComponent(scope)}`, {
        cache: 'no-store',
        signal: request.signal,
      })
      if (!response.ok) throw new Error('captcha unavailable')
      const body = (await response.json()) as CaptchaResponse
      if (!body.svg || !body.token) throw new Error('invalid captcha response')
      if (!requests.isCurrent(request)) return
      setChallenge(body)
      onStateChange?.({ scope, token: body.token, ready: true })
    } catch {
      if (!requests.isCurrent(request)) return
      setError('Failed to load security code. Click Refresh to try again.')
      onStateChange?.({ scope, token: '', ready: false })
    } finally {
      if (requests.isCurrent(request)) setLoading(false)
    }
  }, [onStateChange, requests, scope])

  useEffect(() => {
    void refresh()
    return () => requests.abortCurrent()
  }, [refresh, refreshKey, requests])

  return (
    <div className={className}>
      <label htmlFor={`${answerName}-${scope.slice(-6)}`} className="mb-1.5 block text-sm font-medium text-foreground">
        Security code
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex h-12 w-36 items-center justify-center overflow-hidden rounded-md border border-border bg-background">
          {challenge ? (
            // SVG generated deterministically server-side; rendered strictly inside an img element
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(challenge.svg)}`}
              alt="4-character security verification code"
              width={144}
              height={48}
            />
          ) : (
            <span className="px-2 text-center text-xs text-muted-foreground">
              {loading ? 'Loading code…' : 'Unavailable'}
            </span>
          )}
        </div>
        <input type="hidden" name={scopeName} value={scope} />
        <input type="hidden" name={tokenName} value={challenge?.token ?? ''} />
        <input
          key={challenge?.token ?? refreshKey}
          id={`${answerName}-${scope.slice(-6)}`}
          name={answerName}
          type="text"
          required
          disabled={!challenge}
          minLength={4}
          maxLength={4}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          inputMode="text"
          placeholder="4 chars"
          aria-describedby={error ? `${answerName}-error` : undefined}
          className="h-12 w-28 rounded-md border border-border bg-background px-3 font-mono text-base uppercase tracking-[0.22em] text-foreground placeholder:normal-case placeholder:tracking-normal placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-60"
        />
        <button
          type="button"
          onClick={() => void refresh()}
          className="inline-flex h-12 items-center gap-1.5 rounded-md border border-border bg-background px-3 text-sm font-medium text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Refresh verification code"
        >
          <RefreshCw className="size-4" aria-hidden />
          Refresh
        </button>
      </div>
      {error ? (
        <p id={`${answerName}-error`} role="alert" className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  )
}
