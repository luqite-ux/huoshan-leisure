'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

function useInView<T extends Element>(threshold = 0.08, immediate = false) {
  const ref = useRef<T | null>(null)
  const [seen, setSeen] = useState(immediate)

  useEffect(() => {
    if (immediate) {
      setSeen(true)
      return
    }
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
      setSeen(true)
      return
    }
    const rect = node.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      setSeen(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true)
          observer.disconnect()
        }
      },
      { threshold },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold, immediate])

  return { ref, seen }
}

export function Reveal({
  children,
  delay = 0,
  immediate = false,
  className,
}: {
  children: React.ReactNode
  delay?: number
  immediate?: boolean
  className?: string
}) {
  const { ref, seen } = useInView<HTMLDivElement>(0.08, immediate)
  return (
    <div
      ref={ref}
      data-reveal={seen ? 'revealed' : 'idle'}
      style={{ transitionDelay: seen ? `${delay}ms` : '0ms' }}
      className={cn(
        'transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function CountUp({
  to,
  suffix = '',
  duration = 1200,
  className,
}: {
  to: number
  suffix?: string
  duration?: number
  className?: string
}) {
  const { ref, seen } = useInView<HTMLSpanElement>(0.1, false)
  const [value, setValue] = useState(to)

  useEffect(() => {
    if (!seen) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(to)
      return
    }
    setValue(0)
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(to * eased))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [seen, to, duration])

  return (
    <span ref={ref} className={cn('font-mono tabular-nums', className)}>
      {value.toLocaleString('en-US')}
      {suffix}
    </span>
  )
}
