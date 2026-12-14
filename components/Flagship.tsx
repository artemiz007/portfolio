'use client'

import { ArrowUpRight } from 'lucide-react'
import { useRef, useState } from 'react'

import { flagship, lenses } from '@/lib/site'

export function Flagship() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const lens = lenses[active]

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const last = lenses.length - 1
    let next: number | null = null
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = active === last ? 0 : active + 1
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = active === 0 ? last : active - 1
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = last
    if (next === null) return
    event.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <section id="flagship" className="scroll-mt-14 border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <p className="label text-faint">01 / Flagship</p>
            <h2 className="display mt-4 text-headline">{flagship.name}</h2>
            <p className="mt-3 max-w-[54ch] text-pretty text-[15.5px] leading-relaxed text-muted">
              {flagship.summary}
            </p>
          </div>
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <a
              href={flagship.url}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex min-h-11 items-center gap-2 text-[14px] font-medium"
            >
              stockpilotai.trade
              <span className="grid size-7 place-items-center rounded-full border border-line-strong transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                <ArrowUpRight className="size-3.5" />
              </span>
            </a>
            <p className="label text-faint">{flagship.kind}</p>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-12">
          <div
            role="tablist"
            aria-label="StockPilot AI case study lenses"
            onKeyDown={onKeyDown}
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {lenses.map((item, index) => {
              const selected = index === active
              return (
                <button
                  key={item.id}
                  ref={(node) => {
                    tabs.current[index] = node
                  }}
                  role="tab"
                  id={`lens-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls={`lens-panel-${item.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  className={[
                    'press group flex min-h-11 min-w-max items-center gap-3 rounded-control border px-3.5 py-3 text-left transition-colors duration-200 active:bg-paper-2 lg:w-full lg:min-w-0',
                    selected
                      ? 'border-ink bg-ink text-paper'
                      : 'border-line text-muted hover:border-line-strong hover:bg-paper-2 hover:text-ink',
                  ].join(' ')}
                >
                  <span className={`label ${selected ? 'text-paper/60' : 'text-faint'}`}>{item.index}</span>
                  <span className="flex-1 text-[14px] font-medium">{item.label}</span>
                  <span
                    aria-hidden
                    className={`hidden h-px w-4 transition-all duration-300 lg:block ${
                      selected ? 'bg-paper/50' : 'bg-line-strong group-hover:w-6'
                    }`}
                  />
                </button>
              )
            })}

            <p className="label mt-2 hidden max-w-[14rem] text-faint lg:block">
              Three lenses, one product. Use the arrow keys.
            </p>
          </div>

          <div
            role="tabpanel"
            id={`lens-panel-${lens.id}`}
            aria-labelledby={`lens-tab-${lens.id}`}
            tabIndex={0}
            className="rounded-panel border border-line bg-paper-2/60"
          >
            <div key={lens.id} className="lens-in grid gap-8 p-5 sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] md:gap-8 lg:gap-10">
              <div>
                <h3 className="display text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.05]">{lens.heading}</h3>

                <div className="mt-5">
                  <p className="label text-faint">The problem</p>
                  <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-muted">
                    {lens.problem}
                  </p>
                </div>

                <div className="mt-6">
                  <p className="label text-faint">Decisions</p>
                  <ul className="mt-2 divide-y divide-line border-y border-line">
                    {lens.decisions.map((decision) => (
                      <li key={decision.title} className="py-3.5">
                        <p className="text-[14.5px] font-medium text-ink">{decision.title}</p>
                        <p className="mt-1 max-w-[52ch] text-[14px] leading-relaxed text-muted">
                          {decision.body}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex gap-3">
                  <span aria-hidden className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-signal" />
                  <p className="max-w-[52ch] text-[14px] leading-relaxed text-ink/80">{lens.result}</p>
                </div>
              </div>

              <div className="self-start rounded-panel border border-line bg-paper p-3">
                <Specimen lens={lens.id} />
                <p className="label mt-3 px-1 text-faint">Illustrative specimen · not live data</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------------- */

function Specimen({ lens }: { lens: string }) {
  if (lens === 'brand') return <BrandSpecimen />
  if (lens === 'product') return <ProductSpecimen />
  return <WebSpecimen />
}

function BrandSpecimen() {
  return (
    <div className="grid-paper rounded-control border border-line p-4">
      <div className="flex items-center justify-between">
        <span className="label text-faint">Wordmark</span>
        <span className="label text-faint">01</span>
      </div>
      <p className="display mt-3 text-[30px] leading-none">
        StockPilot<span className="text-healthy"> AI</span>
      </p>

      <p className="label mt-6 text-faint">State colours</p>
      <ul className="mt-2 space-y-1.5">
        {[
          { name: 'healthy', hex: '#2b6a4a', note: 'in range' },
          { name: 'low', hex: '#8f5a12', note: 'reorder' },
          { name: 'expiry', hex: '#8a2f2b', note: 'act now' },
        ].map((swatch) => (
          <li key={swatch.name} className="flex items-center gap-2.5">
            <span className="size-4 rounded-[4px]" style={{ backgroundColor: swatch.hex }} aria-hidden />
            <span className="font-mono text-[11px] text-ink">{swatch.name}</span>
            <span className="ml-auto font-mono text-[11px] text-faint">{swatch.note}</span>
          </li>
        ))}
      </ul>

      <p className="label mt-6 text-faint">Type</p>
      <div className="mt-2 flex items-baseline gap-3 border-t border-line pt-2">
        <span className="display text-[26px] leading-none">Aa</span>
        <span className="text-[11px] text-muted">Inter · 16 / 26</span>
      </div>
      <div className="mt-1.5 flex items-baseline gap-3">
        <span className="font-mono text-[17px] leading-none">24</span>
        <span className="font-mono text-[11px] text-muted">Mono · labels and counts</span>
      </div>
    </div>
  )
}

function ProductSpecimen() {
  return (
    <div className="rounded-control border border-line bg-paper-2/70 p-4">
      <div className="flex items-center justify-between">
        <span className="label text-faint">Today</span>
        <span className="label text-low">2 to review</span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-[8px] border border-line bg-paper p-2.5">
          <p className="label text-faint">Shelf</p>
          <p className="mt-1 font-mono text-[20px] leading-none">86</p>
          <p className="mt-1 text-[11px] text-muted">units counted</p>
        </div>
        <div className="rounded-[8px] border border-line bg-paper p-2.5">
          <p className="label text-faint">Stockroom</p>
          <p className="mt-1 font-mono text-[20px] leading-none">142</p>
          <p className="mt-1 text-[11px] text-muted">units counted</p>
        </div>
      </div>

      <p className="label mt-4 text-faint">Restock queue</p>
      <ul className="mt-2 space-y-1.5">
        {[
          { name: 'Paper filters #2', tag: 'Low', tone: 'text-low' },
          { name: 'House blend 250 g', tag: '5 days', tone: 'text-expiry' },
        ].map((row) => (
          <li key={row.name} className="flex items-center justify-between border-t border-line pt-1.5">
            <span className="text-[12px] text-ink">{row.name}</span>
            <span className={`font-mono text-[10px] uppercase tracking-[0.1em] ${row.tone}`}>{row.tag}</span>
          </li>
        ))}
      </ul>

      <p className="mt-4 rounded-[6px] bg-signal px-2.5 py-2 text-[11px] leading-snug text-paper">
        Suggestion: order 24 filters. Reason: 6 days of cover at current rate.
      </p>
    </div>
  )
}

function WebSpecimen() {
  return (
    <div className="rounded-control border border-line bg-paper p-3">
      <div className="flex items-center gap-1.5 border-b border-line pb-2">
        <span className="size-2 rounded-full bg-line-strong" aria-hidden />
        <span className="size-2 rounded-full bg-line-strong" aria-hidden />
        <span className="size-2 rounded-full bg-line-strong" aria-hidden />
        <span className="ml-2 truncate rounded-[4px] bg-paper-2 px-2 py-0.5 font-mono text-[10px] text-faint">
          stockpilotai.trade
        </span>
      </div>

      <div className="mt-3 flex items-end gap-2">
        <div className="w-[38%] rounded-[5px] border border-line-strong bg-paper-2 p-2">
          <span className="label text-faint">Phone</span>
          <div className="mt-2 space-y-1">
            <div className="h-1.5 w-full rounded-sm bg-line-strong/70" />
            <div className="h-1.5 w-3/4 rounded-sm bg-line" />
            <div className="h-1.5 w-2/3 rounded-sm bg-line" />
          </div>
        </div>
        <div className="flex-1 rounded-[5px] border border-line-strong bg-paper-2 p-2">
          <span className="label text-faint">Desktop</span>
          <div className="mt-2 flex gap-1.5">
            <div className="w-1/4 space-y-1">
              <div className="h-1.5 rounded-sm bg-line" />
              <div className="h-1.5 rounded-sm bg-line" />
              <div className="h-1.5 w-2/3 rounded-sm bg-line" />
            </div>
            <div className="flex-1 space-y-1">
              <div className="h-1.5 w-1/2 rounded-sm bg-line-strong/70" />
              <div className="h-1.5 rounded-sm bg-line" />
              <div className="h-1.5 w-5/6 rounded-sm bg-line" />
              <div className="h-1.5 w-2/3 rounded-sm bg-line" />
            </div>
          </div>
        </div>
      </div>

      <ol className="mt-3 space-y-1 border-t border-line pt-2">
        {['Search an item', 'Read the state', 'Update the count'].map((step, index) => (
          <li key={step} className="flex items-center gap-2 font-mono text-[10.5px] text-muted">
            <span className="text-faint">0{index + 1}</span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  )
}
