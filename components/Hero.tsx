import { ArrowDown, ArrowUpRight } from 'lucide-react'

import { flagship, site } from '@/lib/site'

const telemetry = [
  { key: 'Base', value: 'Dubai, UAE', note: 'GST · UTC+4' },
  { key: 'Practice', value: 'Brand · product · web', note: 'One partner, end to end' },
  { key: 'Availability', value: site.availability, note: 'Direct, no agency layer' },
  { key: 'Flagship', value: 'StockPilot AI', note: 'Store inventory, live' },
]

export function Hero() {
  return (
    <section id="top" className="relative">
      <div className="mx-auto flex min-h-[88svh] max-w-[1320px] flex-col justify-between px-5 pt-16 pb-6 sm:px-8 sm:pt-20 lg:px-12">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-4">
          <p className="label text-muted">
            Independent designer and engineer
            <span className="mx-2 text-line-strong">/</span>
            Edition 2050
          </p>
          <p className="label flex items-center gap-2 text-muted">
            <span className="relative flex size-2 items-center justify-center">
              <span className="absolute size-2 rounded-full bg-healthy/30 motion-safe:animate-ping motion-safe:[animation-duration:2.6s]" />
              <span className="relative size-1.5 rounded-full bg-healthy" />
            </span>
            Available
          </p>
        </div>

        <div className="py-10 sm:py-14">
          <h1 className="display text-display">
            {site.headline.map((line, index) => (
              <span key={line} className="-mb-[0.06em] block overflow-hidden pb-[0.06em]">
                <span className="rise-line" style={{ ['--rise-delay' as string]: `${120 + index * 90}ms` }}>
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <div className="mt-10 grid gap-8 border-t border-line pt-6 sm:mt-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            <p
              className="settle max-w-[46ch] text-pretty text-[17px] leading-relaxed text-muted sm:text-[19px]"
              style={{ ['--settle-delay' as string]: '480ms' }}
            >
              {site.intro}
            </p>

            <div className="settle lg:justify-self-end" style={{ ['--settle-delay' as string]: '580ms' }}>
              <div className="flex flex-wrap items-start gap-3 lg:justify-end">
                <a
                  href={flagship.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="press group inline-flex items-center gap-2 rounded-control bg-ink px-5 py-3 text-[14px] font-medium text-paper hover:bg-ink-2"
                >
                  View StockPilot AI
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#contact"
                  className="press inline-flex items-center gap-2 rounded-control border border-line-strong px-5 py-3 text-[14px] font-medium hover:border-ink hover:bg-paper-2"
                >
                  Start a project
                </a>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 lg:justify-end">
                <span className="label text-faint">Or write</span>
                <a
                  href={`mailto:${site.email}`}
                  className="link-draw text-[13.5px] text-muted transition-colors hover:text-ink"
                >
                  {site.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-control border border-line bg-line sm:grid-cols-4">
          {telemetry.map((cell) => (
            <div key={cell.key} className="bg-paper px-4 py-3.5">
              <dt className="label text-faint">{cell.key}</dt>
              <dd className="mt-1 text-[13.5px] leading-snug font-medium text-ink">{cell.value}</dd>
              <dd className="mt-0.5 text-[11.5px] leading-snug text-faint">{cell.note}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mx-auto hidden max-w-[1320px] justify-end px-5 pb-4 sm:flex sm:px-8 lg:px-12">
        <a href="#flagship" className="label inline-flex items-center gap-2 text-faint transition-colors hover:text-ink">
          Scroll
          <ArrowDown className="size-3.5" />
        </a>
      </div>
    </section>
  )
}
