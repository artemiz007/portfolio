'use client'

import { useEffect, useRef } from 'react'

/**
 * A one-pixel reading progress line under the header. The fill is scaled with
 * `transform` inside a rAF frame, so the browser never lays out or paints text
 * while the page scrolls.
 */
export function ScrollProgress() {
  const fill = useRef<HTMLSpanElement | null>(null)

  useEffect(() => {
    let frame = 0

    const paint = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      if (fill.current) fill.current.style.transform = `scaleX(${ratio})`
    }

    const schedule = () => {
      if (frame === 0) frame = window.requestAnimationFrame(paint)
    }

    paint()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame !== 0) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <span aria-hidden className="absolute inset-x-0 bottom-0 h-px overflow-hidden bg-transparent">
      <span
        ref={fill}
        className="block h-px origin-left bg-ink/70"
        style={{ transform: 'scaleX(0)', willChange: 'transform' }}
      />
    </span>
  )
}
