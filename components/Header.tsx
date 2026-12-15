'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

import { ScrollProgress } from '@/components/ScrollProgress'
import { navLinks, site } from '@/lib/site'

function useDubaiTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat('en-GB', {
        timeZone: site.timezone,
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
      }).format(new Date())
    setTime(format())
    const id = window.setInterval(() => setTime(format()), 30_000)
    return () => window.clearInterval(id)
  }, [])
  return time
}

export function Header() {
  const time = useDubaiTime()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  // A hairline shadow marks the header as detached once the page moves.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // A menu opened on a phone must not survive a resize to desktop.
  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)')
    const onChange = () => {
      if (query.matches) setOpen(false)
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [open])

  const drawer =
    mounted &&
    createPortal(
      <div
        id="mobile-menu"
        hidden={!open}
        className="drawer-in fixed inset-x-0 top-14 bottom-0 z-40 overflow-y-auto border-t border-line bg-canvas px-5 pt-2 pb-8 md:hidden"
      >
        <nav aria-label="Sections on small screens">
          {navLinks.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="press tnum flex min-h-14 items-center justify-between border-b border-line text-[19px] active:bg-tray"
            >
              {link.label}
              <span aria-hidden className="label">
                {`0${index + 1}`}
              </span>
            </a>
          ))}
        </nav>
        <a
          href={`mailto:${site.email}`}
          onClick={() => setOpen(false)}
          className="press mt-5 flex min-h-12 items-center justify-center rounded-control bg-ink px-4 text-[14px] font-medium text-canvas"
        >
          {site.email}
        </a>
        <p className="label mt-5 flex flex-wrap items-center gap-2">
          <span aria-hidden className="size-1.5 rounded-full bg-healthy" />
          {site.availability} · {site.location}
        </p>
      </div>,
      document.body,
    )

  return (
    <header
      className={[
        'sticky top-0 z-40 border-b backdrop-blur-md',
        'transition-[border-color,box-shadow,background-color] duration-300',
        scrolled
          ? 'border-line bg-canvas/95 shadow-[0_10px_24px_-22px_rgb(20_21_15/0.75)]'
          : 'border-line/70 bg-canvas/90',
      ].join(' ')}
    >
      <div className="mx-auto flex h-14 max-w-[1320px] items-center gap-4 px-5 sm:px-8 lg:px-12">
        <a href="#top" className="press flex min-h-11 items-center gap-2 rounded-[6px] px-1">
          <span className="display text-[15px] font-medium tracking-tight">{site.name}</span>
          <span className="flex items-center" role="img" aria-label={site.availability} title={site.availability}>
            <span aria-hidden className="size-1.5 rounded-full bg-healthy" />
          </span>
        </a>

        <nav aria-label="Sections" className="ml-auto hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="link-draw inline-flex min-h-11 items-center px-1 text-[13px] text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-4 md:ml-0">
          <span
            className="label tnum hidden text-ink/80 sm:inline"
            aria-label={`Local time in Dubai, ${site.timezoneLabel}`}
          >
            {time || '--:--'} <span className="text-faint">GST</span>
          </span>
          <a
            href={`mailto:${site.email}`}
            className="press hidden min-h-10 items-center rounded-control border border-ink px-3 text-[13px] font-medium hover:bg-ink hover:text-canvas sm:inline-flex"
          >
            Email
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
            className="press flex size-11 items-center justify-center rounded-control border border-line-strong md:hidden"
          >
            <span aria-hidden className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-transform duration-200 ${
                  open ? 'top-1.5 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-transform duration-200 ${
                  open ? 'top-1.5 -rotate-45' : 'top-3'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <ScrollProgress />
      {drawer}
    </header>
  )
}
