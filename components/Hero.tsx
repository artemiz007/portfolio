import { ArrowDown, ArrowUpRight } from 'lucide-react'

import { site } from '@/lib/site'

const telemetry = [
  { key: 'Base', value: 'Dubai, UAE', note: 'GST · UTC+4' },
  { key: 'Discipline', value: 'Brand · product · web', note: 'One person, end to end' },
  { key: 'Availability', value: site.availability, note: 'Next start: January' },
  { key: 'Selected work', value: 'StockPilot AI', note: 'Store inventory, live' },
]

export function Hero() {
  return (
    <section id="top" className="relative">
      <div className="mx-auto flex min-h-[92svh] max-w-[1320px] flex-col justify-between px-5 pt-10 pb-6 sm:px-8 sm:pt-14 lg:px-12">
        {/* Stacks by design on phones: the status line gets its own row. */}
        <div className="flex flex-col gap-3 border-b border-line pb-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="label text-muted">Independent designer and engineer</p>
          <p className="label flex items-center gap-2 text-ink/80 sm:justify-end">
            <span className="relative flex size-2 items-center justify-center">
              <span className="absolute size-2 rounded-full bg-healthy/30 motion-safe:animate-ping motion-safe:[animation-duration:2.8s]" />
              <span className="relative size-1.5 rounded-full bg-healthy" />
            </span>
            {site.availability}
          </p>
        </div>

        <div className="py-10 sm:py-14">
          <h1 className="display text-display">
            {site.headline.map((line, index) => (
              <span key={line} className="-mb-[0.06em] block overflow-hidden pb-[0.06em]">
                <span className="rise-line" style={{ ['--rise-delay' as string]: `${index * 50}ms` }}>
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <div className="mt-9 grid grid-cols-1 gap-9 border-t border-line pt-6 sm:mt-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
            <p
              className="settle max-w-[54ch] text-pretty text-[17px] leading-relaxed text-muted sm:text-[19px]"
              style={{ ['--settle-delay' as string]: '140ms' }}
            >
              {site.intro}
            </p>

            <div
              className="settle flex w-full flex-col gap-7 lg:max-w-[25rem] lg:justify-self-end"
              style={{ ['--settle-delay' as string]: '200ms' }}
            >
              <ul className="w-full border-t border-line">
                {site.discipline.map((item, index) => (
                  <li
                    key={item}
                    className="tnum flex items-baseline justify-between gap-4 border-b border-line py-2.5"
                  >
                    <span className="text-[14px] font-medium text-ink">{item}</span>
                    <span className="label text-faint">{`0${index + 1}`}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-start gap-3">
                <a
                  href="#work"
                  className="press group inline-flex min-h-11 items-center gap-2 rounded-control bg-ink px-5 text-[14px] font-medium text-canvas hover:bg-ink-2"
                >
                  See selected work
                  <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
                <a
                  href="#contact"
                  className="press inline-flex min-h-11 items-center gap-2 rounded-control border border-line-strong px-5 text-[14px] font-medium hover:border-ink hover:bg-tray"
                >
                  Start a project
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <dl className="tray tnum grid grid-cols-2 gap-px overflow-hidden bg-line sm:grid-cols-4">
            {telemetry.map((cell) => (
              <div key={cell.key} className="bg-canvas px-4 py-3.5">
                <dt className="label text-faint">{cell.key}</dt>
                <dd className="mt-1 text-[13.5px] leading-snug font-medium text-ink">{cell.value}</dd>
                <dd className="mt-0.5 text-[11.5px] leading-snug text-faint">{cell.note}</dd>
              </div>
            ))}
          </dl>

          <div className="flex items-center justify-between gap-4">
            <a
              href={`mailto:${site.email}`}
              className="link-draw text-[13px] text-muted transition-colors hover:text-ink"
            >
              {site.email}
            </a>
            <a
              href="#work"
              className="label hidden items-center gap-2 text-faint transition-colors hover:text-ink sm:inline-flex"
            >
              Selected work
              <ArrowDown className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
