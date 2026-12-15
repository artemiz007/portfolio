'use client'

import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { flagship, lenses } from '@/lib/site'

export function Flagship() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const list = useRef<HTMLDivElement | null>(null)
  const base = useRef({ w: 0, h: 0, wide: false })
  const [pill, setPill] = useState({ x: 0, y: 0, sx: 1, sy: 1, w: 0, h: 0, ready: false })
  const lens = lenses[active]

  // The pill follows the active tab with a transform only. Size differences
  // are absorbed by scale, so nothing is laid out again mid-move.
  useEffect(() => {
    const measure = () => {
      const button = tabs.current[active]
      if (!button) return
      // Tab sizes change once at the lg breakpoint: a strip on phones, a column
      // on desktop. Re-base there so the pill never stretches after a resize.
      const wide = window.matchMedia('(min-width: 1024px)').matches
      if (base.current.w === 0 || base.current.wide !== wide) {
        base.current = { w: button.offsetWidth, h: button.offsetHeight, wide }
      }
      setPill({
        x: button.offsetLeft,
        y: button.offsetTop,
        sx: button.offsetWidth / base.current.w,
        sy: button.offsetHeight / base.current.h,
        w: base.current.w,
        h: base.current.h,
        ready: true,
      })
    }

    measure()
    const observer = new ResizeObserver(measure)
    if (list.current) observer.observe(list.current)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [active])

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
    <section id="work" className="scroll-mt-14 border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <p className="label text-faint">01 / Selected work</p>
            <h2 className="display mt-4 text-headline">{flagship.name}</h2>
            <p className="mt-2 text-[14px] text-muted">{flagship.lead}</p>
          </div>
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <a
              href={flagship.url}
              target="_blank"
              rel="noreferrer noopener"
              className="press group inline-flex min-h-11 items-center gap-2 text-[14px] font-medium"
            >
              stockpilotai.trade
              <span className="grid size-7 place-items-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-canvas">
                <ArrowUpRight className="size-3.5" />
              </span>
            </a>
            <p className="label tnum text-faint">
              {flagship.kind} · {flagship.year}
            </p>
          </div>
        </div>

        <p className="mt-6 max-w-[62ch] text-pretty text-[15.5px] leading-relaxed text-muted" data-reveal>
          {flagship.summary}
        </p>

        {/* One explicit column: an auto track would grow to the tab strip. */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-10">
          {/* Tab strip: one row on phones with a fading edge, a column on desktop. */}
          <div className="min-w-0 lg:pt-1">
            <div
              ref={list}
              role="tablist"
              aria-label="StockPilot AI case study lenses"
              aria-orientation="horizontal"
              onKeyDown={onKeyDown}
              className="no-scrollbar edge-fade relative -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
            >
              <span
                aria-hidden
                className="pill absolute top-0 left-0 rounded-control bg-ink"
                style={{
                  width: pill.w,
                  height: pill.h,
                  opacity: pill.ready ? 1 : 0,
                  transformOrigin: '0 0',
                  transform: `translate3d(${pill.x}px, ${pill.y}px, 0) scale(${pill.sx}, ${pill.sy})`,
                  transition:
                    'transform 380ms var(--ease), opacity 200ms var(--ease)',
                }}
              />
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
                      'press group relative flex min-h-11 min-w-max items-center gap-3 rounded-control px-3.5 py-3 text-left lg:w-full lg:min-w-0',
                      selected ? 'text-canvas' : 'text-muted hover:text-ink',
                    ].join(' ')}
                  >
                    <span className={`label tnum ${selected ? 'text-canvas/60' : 'text-faint'}`}>{item.index}</span>
                    <span className="flex-1 text-[14px] font-medium">{item.label}</span>
                    <span
                      aria-hidden
                      className={`hidden h-px transition-all duration-300 lg:block ${
                        selected ? 'w-4 bg-canvas/50' : 'w-4 bg-line-strong group-hover:w-6'
                      }`}
                    />
                  </button>
                )
              })}
            </div>

            <p className="label mt-3 hidden max-w-[14rem] text-faint lg:block">
              Three lenses, one product. Arrow keys work.
            </p>
          </div>

          <div
            role="tabpanel"
            id={`lens-panel-${lens.id}`}
            aria-labelledby={`lens-tab-${lens.id}`}
            tabIndex={0}
            className="tray min-w-0"
          >
            <div
              key={lens.id}
              className="lens-in grid gap-7 p-4 sm:p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] md:gap-7"
            >
              <div>
                <h3 className="display text-[clamp(1.45rem,2.4vw,1.95rem)] leading-[1.06]">{lens.heading}</h3>

                <div className="mt-4">
                  <p className="label text-faint">Problem</p>
                  <p className="mt-1.5 max-w-[48ch] text-[14.5px] leading-relaxed text-muted">{lens.problem}</p>
                </div>

                <div className="mt-5">
                  <p className="label text-faint">Decisions</p>
                  <ul className="mt-2 divide-y divide-line border-y border-line">
                    {lens.decisions.map((decision) => (
                      <li key={decision.title} className="py-2.5">
                        <p className="text-[14px] font-medium text-ink">{decision.title}</p>
                        <p className="mt-0.5 max-w-[46ch] text-[13.5px] leading-relaxed text-muted">
                          {decision.body}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex gap-2.5 rounded-control bg-signal/25 px-3 py-2.5">
                  <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-signal-ink/70" />
                  <p className="max-w-[48ch] text-[13.5px] leading-relaxed text-ink">{lens.result}</p>
                </div>
              </div>

              <div className="self-start">
                <div className="card p-3">
                  <Specimen lens={lens.id} />
                </div>
                <p className="label mt-2.5 px-1 text-faint">Illustrative specimen · not live data</p>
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
        <span className="label tnum text-faint">01</span>
      </div>
      <p className="display mt-3 text-[28px] leading-none">
        StockPilot<span className="text-healthy"> AI</span>
      </p>

      <p className="label mt-5 text-faint">State colours</p>
      <ul className="mt-2 space-y-1.5">
        {[
          { name: 'healthy', hex: '#2b6a4a', note: 'in range', wash: '#e2ebe5' },
          { name: 'low', hex: '#8f5a12', note: 'reorder', wash: '#f0e6d5' },
          { name: 'expiry', hex: '#8a2f2b', note: 'act now', wash: '#f1e1df' },
        ].map((swatch) => (
          <li key={swatch.name} className="flex items-center gap-2.5">
            <span
              aria-hidden
              className="size-4 rounded-[4px] border border-black/10"
              style={{ backgroundColor: swatch.hex }}
            />
            <span className="font-mono text-[11px] text-ink">{swatch.name}</span>
            <span className="ml-auto rounded-[3px] px-1 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em]" style={{ color: swatch.hex, backgroundColor: swatch.wash }}>
              {swatch.note}
            </span>
          </li>
        ))}
      </ul>

      <p className="label mt-5 text-faint">Type</p>
      <div className="mt-2 flex items-baseline gap-3 border-t border-line pt-2">
        <span className="display text-[24px] leading-none">Aa</span>
        <span className="tnum text-[11px] text-muted">Inter · 16 / 26</span>
      </div>
      <div className="mt-1.5 flex items-baseline gap-3">
        <span className="font-mono text-[16px] leading-none">86</span>
        <span className="text-[11px] text-muted">Mono · labels and counts</span>
      </div>
    </div>
  )
}

function ProductSpecimen() {
  const rows = [
    { name: 'House blend 250 g', sku: 'BLD-250', where: 'Shelf A3', units: 11, expiry: '3 d', state: 'expiry' },
    { name: 'Paper filters #2', sku: 'FLT-002', where: 'Back store', units: 2, expiry: '—', state: 'low' },
    { name: 'Olive oil 500 ml', sku: 'OIL-500', where: 'Chiller 2', units: 18, expiry: '46 d', state: 'healthy' },
    { name: 'Oat milk 1 L', sku: 'OAT-001', where: 'Chiller 1', units: 9, expiry: '12 d', state: 'healthy' },
  ] as const

  const tone = {
    healthy: 'bg-healthy-wash text-healthy',
    low: 'bg-low-wash text-low',
    expiry: 'bg-expiry-wash text-expiry',
  }

  return (
    <div className="rounded-control border border-line bg-card p-3">
      <div className="flex items-center justify-between">
        <span className="label text-faint">Today · stock</span>
        <span className="label tnum text-low">2 to review</span>
      </div>

      <div className="tnum mt-2 grid grid-cols-3 gap-px overflow-hidden rounded-[8px] border border-line bg-line">
        {[
          { k: 'Shelf', v: '86' },
          { k: 'Back', v: '142' },
          { k: 'Expiring', v: '3' },
        ].map((cell) => (
          <div key={cell.k} className="bg-card px-2 py-1.5">
            <p className="label text-faint">{cell.k}</p>
            <p className="mt-0.5 font-mono text-[15px] leading-none text-ink">{cell.v}</p>
          </div>
        ))}
      </div>

      <div className="mt-2.5 overflow-hidden rounded-[8px] border border-line">
        <div className="tnum grid grid-cols-[1fr_auto_auto] gap-2 border-b border-line bg-tray px-2 py-1">
          <span className="label text-faint">Item</span>
          <span className="label text-faint">Expires</span>
          <span className="label text-faint">State</span>
        </div>
        {rows.map((row) => (
          <div
            key={row.sku}
            className="tnum grid grid-cols-[1fr_auto_auto] items-center gap-2 border-b border-line/70 px-2 py-1.5 last:border-0"
          >
            <div className="min-w-0">
              <p className="truncate text-[11.5px] font-medium text-ink">{row.name}</p>
              <p className="truncate font-mono text-[9px] text-faint">
                {row.sku} · {row.where} · {row.units} u
              </p>
            </div>
            <span className="font-mono text-[10px] text-muted">{row.expiry}</span>
            <span className={`rounded-[3px] px-1 py-0.5 font-mono text-[8px] uppercase tracking-[0.08em] ${tone[row.state]}`}>
              {row.state === 'healthy' ? 'ok' : row.state === 'low' ? 'low' : 'act'}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-2.5 flex items-start gap-2 rounded-[6px] bg-signal px-2.5 py-2 text-[10.5px] leading-snug text-signal-ink">
        <span aria-hidden className="mt-1 size-1.5 shrink-0 rounded-full bg-signal-ink/70" />
        Order 24 filters · 6 days of cover at the current rate.
      </p>
    </div>
  )
}

function WebSpecimen() {
  return (
    <div className="rounded-control border border-line bg-card p-3">
      <div className="flex items-center gap-1.5 border-b border-line pb-2">
        <span className="size-2 rounded-full bg-line-strong" aria-hidden />
        <span className="size-2 rounded-full bg-line-strong" aria-hidden />
        <span className="size-2 rounded-full bg-line-strong" aria-hidden />
        <span className="ml-2 truncate rounded-[4px] bg-tray px-2 py-0.5 font-mono text-[10px] text-faint">
          stockpilotai.trade
        </span>
      </div>

      <div className="mt-3 flex items-end gap-2">
        <div className="w-[38%] rounded-[5px] border border-line-strong bg-tray p-2">
          <span className="label text-faint">Phone</span>
          <div className="mt-2 space-y-1">
            <div className="h-1.5 w-full rounded-sm bg-line-strong/70" />
            <div className="h-1.5 w-3/4 rounded-sm bg-line" />
            <div className="h-1.5 w-2/3 rounded-sm bg-line" />
            <div className="mt-2 h-4 w-full rounded-[3px] bg-ink/85" />
          </div>
        </div>
        <div className="flex-1 rounded-[5px] border border-line-strong bg-tray p-2">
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

      <ol className="tnum mt-3 space-y-1 border-t border-line pt-2">
        {['Search an item', 'Read the state', 'Update the count'].map((step, index) => (
          <li key={step} className="flex items-center gap-2 font-mono text-[10.5px] text-muted">
            <span className="text-faint">{`0${index + 1}`}</span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  )
}
