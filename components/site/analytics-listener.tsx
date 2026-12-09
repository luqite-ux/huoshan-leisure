'use client'

import { useEffect } from 'react'
import { initStandardConversionTracking } from '@/lib/analytics-events'

export function AnalyticsEventsListener() {
  useEffect(() => initStandardConversionTracking({ locales: ['en'] }), [])
  return null
}
