import { NextResponse, type NextRequest } from 'next/server'
import { SESSION_COOKIE } from '@/lib/admin-session'
import { evaluateHostSeoDecision, resolveCanonicalFormalHost } from '@/lib/seo/host-guard'
import { isServiceGuardExcludedPath, isWebsiteServiceAvailable } from '@/lib/service-status'
import { PREVIEW_COOKIE, protectPreviewResponse } from '@/lib/site-content/preview-protection'

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const hasPreviewCookie = Boolean(
    request.cookies?.has?.(PREVIEW_COOKIE) || request.cookies?.get?.(PREVIEW_COOKIE)?.value,
  )

  // 1. Service expiry guard v2 (always checked on public HTML routes)
  if (!isServiceGuardExcludedPath(pathname)) {
    const available = await isWebsiteServiceAvailable(request)
    if (!available) {
      const rewrite = NextResponse.rewrite(new URL('/service-expired', request.url))
      protectPreviewResponse(rewrite.headers, hasPreviewCookie)
      return rewrite
    }
  }

  // 2. Host canonical & preview-host noindex / 308 guard
  const canonicalHost = resolveCanonicalFormalHost(process.env.SITE_CONTENT_DOMAIN)
  const reqHost = request.headers.get('host') || request.nextUrl.hostname
  const hostDecision = evaluateHostSeoDecision({
    requestHost: reqHost,
    canonicalHost,
    pathname,
    method: request.method,
  })
  if (!hasPreviewCookie && hostDecision.action === 'redirect_permanent' && hostDecision.targetHost) {
    const targetUrl = new URL(`${pathname}${search}`, `https://${hostDecision.targetHost}`)
    return NextResponse.redirect(targetUrl, hostDecision.statusCode ?? 308)
  }

  // 3. Protect proxied /admin/* portal routes (login/logout stay accessible)
  const isPublicAdmin = pathname.startsWith('/admin/login') || pathname.startsWith('/admin/logout')
  if (!isPublicAdmin && (pathname === '/admin' || pathname.startsWith('/admin/'))) {
    if (!request.cookies.get(SESSION_COOKIE)?.value) {
      const url = request.nextUrl.clone()
      url.pathname = '/admin/login'
      url.searchParams.set('reason', 'unauthorized')
      return NextResponse.redirect(url)
    }
  }

  const response = NextResponse.next()
  protectPreviewResponse(response.headers, hasPreviewCookie)
  if (!hasPreviewCookie) {
    for (const [key, value] of Object.entries(hostDecision.headers)) {
      response.headers.set(key, value)
    }
  }
  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image).*)'],
}
