import { ArrowUp } from 'lucide-react'

import { site } from '@/lib/site'

export function Footer() {
  return (
    <footer className="border-t border-line bg-tray/60">
      <div className="mx-auto max-w-[1320px] px-5 py-10 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="display text-[clamp(1.6rem,4vw,2.75rem)] leading-none">{site.name}</p>
            <p className="mt-2 max-w-[40ch] text-[13px] leading-relaxed text-muted">
              Brand systems, product interfaces and responsive web builds. Dubai, GST. One project at a time.
            </p>
          </div>
          <a
            href="#top"
            className="press label inline-flex min-h-11 items-center gap-2 rounded-control text-muted hover:text-ink"
          >
            Top
            <span className="grid size-7 place-items-center rounded-full border border-line-strong transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-canvas">
              <ArrowUp className="size-3.5" />
            </span>
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-4 text-[11.5px] text-faint">
          <a
            href={`mailto:${site.email}`}
            className="link-draw inline-flex min-h-11 items-center transition-colors hover:text-ink"
          >
            {site.email}
          </a>
          <a
            href="https://stockpilotai.trade"
            target="_blank"
            rel="noreferrer noopener"
            className="link-draw inline-flex min-h-11 items-center transition-colors hover:text-ink"
          >
            stockpilotai.trade
          </a>
          <span className="tnum ml-auto">
            © {new Date().getFullYear()} · Built with Next.js and Tailwind
          </span>
        </div>
      </div>
    </footer>
  )
}
