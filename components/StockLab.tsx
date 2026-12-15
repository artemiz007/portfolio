'use client'

import { useRef, useState, type KeyboardEvent } from 'react'

type StateKey = 'healthy' | 'low' | 'expiry'
type View = 'phone' | 'desktop'

interface Row {
  name: string
  sku: string
  where: string
  shelf: number
  back: number
  delta: number
  expiry: string
  status: StateKey
  statusLabel: string
}

interface StateSpec {
  label: string
  hex: string
  wash: string
  summary: string
  note: string
  cue: string
  rows: Row[]
}

const states: Record<StateKey, StateSpec> = {
  healthy: {
    label: 'Healthy',
    hex: '#2b6a4a',
    wash: '#e2ebe5',
    summary: 'Every line sits above its reorder point.',
    note: 'The restock list is empty. The next count is scheduled, not urgent.',
    cue: 'Nothing to order. Next count Friday, 9:00.',
    rows: [
      {
        name: 'Olive oil 500 ml',
        sku: 'OIL-500',
        where: 'Chiller 2',
        shelf: 18,
        back: 24,
        delta: -3,
        expiry: '46 d',
        status: 'healthy',
        statusLabel: 'In range',
      },
      {
        name: 'Paper filters #2',
        sku: 'FLT-002',
        where: 'Shelf A3',
        shelf: 22,
        back: 12,
        delta: -6,
        expiry: '—',
        status: 'healthy',
        statusLabel: 'In range',
      },
      {
        name: 'House blend 250 g',
        sku: 'BLD-250',
        where: 'Shelf A3',
        shelf: 14,
        back: 20,
        delta: -2,
        expiry: '18 d',
        status: 'healthy',
        statusLabel: 'In range',
      },
    ],
  },
  low: {
    label: 'Low stock',
    hex: '#8f5a12',
    wash: '#f0e6d5',
    summary: 'Two lines are under their reorder point.',
    note: 'The queue is sorted by days of cover, so the next order is decided, not guessed.',
    cue: 'Order 24 × filters and 12 × blend · 6 days of cover.',
    rows: [
      {
        name: 'Olive oil 500 ml',
        sku: 'OIL-500',
        where: 'Chiller 2',
        shelf: 18,
        back: 24,
        delta: -3,
        expiry: '46 d',
        status: 'healthy',
        statusLabel: 'In range',
      },
      {
        name: 'Paper filters #2',
        sku: 'FLT-002',
        where: 'Shelf A3',
        shelf: 2,
        back: 0,
        delta: -11,
        expiry: '—',
        status: 'low',
        statusLabel: 'Low · reorder',
      },
      {
        name: 'House blend 250 g',
        sku: 'BLD-250',
        where: 'Shelf A3',
        shelf: 5,
        back: 4,
        delta: -7,
        expiry: '18 d',
        status: 'low',
        statusLabel: 'Low · reorder',
      },
    ],
  },
  expiry: {
    label: 'Expiry risk',
    hex: '#8a2f2b',
    wash: '#f1e1df',
    summary: 'One line leaves its date window this week.',
    note: 'Expiry is a separate queue from low stock. Different problem, different action.',
    cue: 'Move 11 × blend to the front · 3 days left.',
    rows: [
      {
        name: 'Olive oil 500 ml',
        sku: 'OIL-500',
        where: 'Chiller 2',
        shelf: 18,
        back: 24,
        delta: -3,
        expiry: '46 d',
        status: 'healthy',
        statusLabel: 'In range',
      },
      {
        name: 'Paper filters #2',
        sku: 'FLT-002',
        where: 'Shelf A3',
        shelf: 22,
        back: 12,
        delta: -6,
        expiry: '—',
        status: 'healthy',
        statusLabel: 'In range',
      },
      {
        name: 'House blend 250 g',
        sku: 'BLD-250',
        where: 'Shelf A3',
        shelf: 11,
        back: 0,
        delta: -5,
        expiry: '3 d',
        status: 'expiry',
        statusLabel: 'Expires in 3 days',
      },
    ],
  },
}

const stateOptions = [
  { id: 'healthy', label: 'Healthy' },
  { id: 'low', label: 'Low stock' },
  { id: 'expiry', label: 'Expiry risk' },
] as const

const viewOptions = [
  { id: 'phone', label: 'Phone' },
  { id: 'desktop', label: 'Desktop' },
] as const

const tokens = [
  { name: '--state', note: 'the only status colour' },
  { name: '--state-wash', note: 'panel tint, never text' },
  { name: '--radius-control', note: '10px · one control size' },
  { name: '--text-label', note: '10.5px · 0.14em mono' },
  { name: '--ease', note: 'cubic-bezier(.22, 1, .36, 1)' },
]

export function StockLab() {
  const [stateKey, setStateKey] = useState<StateKey>('healthy')
  const [view, setView] = useState<View>('phone')
  const spec = states[stateKey]

  const shelf = spec.rows.reduce((sum, row) => sum + row.shelf, 0)
  const back = spec.rows.reduce((sum, row) => sum + row.back, 0)
  const moved = spec.rows.reduce((sum, row) => sum + row.delta, 0)
  const flagged = spec.rows.filter((row) => row.status !== 'healthy').length

  return (
    <section id="console" className="scroll-mt-14 border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <p className="label text-faint">02 / Console</p>
            <h2 className="display mt-4 max-w-[22ch] text-headline">Stock states, in the open</h2>
          </div>
          <p className="max-w-[46ch] text-[15px] leading-relaxed text-muted">
            A working piece of the StockPilot interface, rebuilt for this page. Pick a state. Both screens change
            together, and every control has a keyboard path.
          </p>
        </div>

        <div className="tray mt-8 overflow-hidden" data-reveal style={{ ['--reveal-delay' as string]: '80ms' }}>
          <div className="flex flex-col gap-4 border-b border-line bg-canvas px-4 py-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:px-6">
            <div className="w-full sm:max-w-[24rem]">
              <span className="label mb-1.5 block text-faint">State</span>
              <Segmented options={stateOptions} value={stateKey} onChange={setStateKey} label="Stock state" />
            </div>

            <div className="w-full sm:max-w-[18rem] md:hidden">
              <span className="label mb-1.5 block text-faint">Preview</span>
              <Segmented options={viewOptions} value={view} onChange={setView} label="Preview size" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-8">
            {/* One frame on phones, both frames from tablet up. */}
            <div className="grid-paper flex min-h-[440px] min-w-0 items-center justify-center rounded-panel border border-line bg-canvas p-4 sm:p-6 md:hidden">
              <div className="flex w-full justify-center">
                {view === 'phone' ? (
                  <PhoneFrame key={`p-${stateKey}-${view}`} spec={spec} />
                ) : (
                  <DesktopFrame key={`d-${stateKey}-${view}`} spec={spec} />
                )}
              </div>
            </div>

            <div className="hidden min-h-[440px] items-center gap-5 rounded-panel border border-line bg-canvas p-5 md:grid md:grid-cols-[minmax(0,240px)_minmax(0,1fr)]">
              <div className="grid-paper flex items-center justify-center rounded-[12px] border border-line p-3">
                <PhoneFrame key={`p-${stateKey}`} spec={spec} />
              </div>
              <div className="grid-paper flex items-center justify-center rounded-[12px] border border-line p-3">
                <DesktopFrame key={`d-${stateKey}`} spec={spec} />
              </div>
            </div>

            <p className="sr-only" role="status" aria-live="polite">
              {spec.label}: {spec.summary} {spec.note}
            </p>

            <aside className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="card p-4">
                <p className="label text-faint">Current state</p>
                <div className="mt-2 flex items-center gap-2.5">
                  <span className="size-3 rounded-full" style={{ backgroundColor: spec.hex }} aria-hidden />
                  <p className="display text-[23px] leading-none">{spec.label}</p>
                </div>

                <dl className="tnum mt-3 grid grid-cols-3 gap-px overflow-hidden rounded-[8px] border border-line bg-line">
                  {[
                    { k: 'Shelf', v: shelf },
                    { k: 'Back', v: back },
                    { k: 'Flagged', v: flagged },
                  ].map((cell) => (
                    <div key={cell.k} className="bg-canvas px-2 py-1.5">
                      <dt className="label text-faint">{cell.k}</dt>
                      <dd className="mt-0.5 font-mono text-[15px] leading-none text-ink">{cell.v}</dd>
                    </div>
                  ))}
                </dl>

                <p className="tnum mt-2 text-[11.5px] text-faint">{Math.abs(moved)} units moved today</p>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted">{spec.summary}</p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-faint">{spec.note}</p>

                <p
                  className="mt-3 flex items-start gap-2 rounded-[8px] px-2.5 py-2 text-[12px] leading-snug text-ink"
                  style={{ backgroundColor: spec.wash }}
                >
                  <span
                    aria-hidden
                    className="mt-1 size-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: spec.hex }}
                  />
                  {spec.cue}
                </p>
              </div>

              <div className="card p-4">
                <p className="label text-faint">Tokens in play</p>
                <dl className="mt-2.5 divide-y divide-line">
                  {tokens.map((token) => {
                    const value =
                      token.name === '--state'
                        ? spec.hex
                        : token.name === '--state-wash'
                          ? spec.wash
                          : token.note
                    const isColour = token.name === '--state' || token.name === '--state-wash'
                    return (
                      <div key={token.name} className="flex items-baseline justify-between gap-3 py-1.5">
                        <dt className="font-mono text-[11px] text-ink">{token.name}</dt>
                        <dd className="tnum font-mono text-[10.5px] text-faint">
                          {isColour ? (
                            <span className="inline-flex items-center gap-1.5">
                              <span
                                aria-hidden
                                className="size-2.5 rounded-[2px] border border-line"
                                style={{ backgroundColor: value }}
                              />
                              {value}
                            </span>
                          ) : (
                            value
                          )}
                        </dd>
                      </div>
                    )
                  })}
                </dl>
                <p className="mt-2.5 border-t border-line pt-2.5 text-[12px] leading-snug text-faint">
                  Colour carries state. Shape and text carry it again, so the meaning survives a greyscale screen.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}

/*
 * Local segmented control. Two groups on this page only, so it stays here.
 * Arrow keys move the selection, Home and End jump to the ends, and the
 * selected segment is the only tab stop.
 */
function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: readonly { id: T; label: string }[]
  value: T
  onChange: (next: T) => void
  label: string
}) {
  const refs = useRef<Array<HTMLButtonElement | null>>([])

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = options.findIndex((option) => option.id === value)
    let next = -1
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % options.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + options.length) % options.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = options.length - 1
    if (next < 0 || next === index) return
    event.preventDefault()
    onChange(options[next].id)
    refs.current[next]?.focus()
  }

  return (
    <div
      role="group"
      aria-label={label}
      onKeyDown={onKeyDown}
      className="flex w-full gap-1 rounded-control border border-line bg-canvas p-1"
    >
      {options.map((option, index) => {
        const selected = option.id === value
        return (
          <button
            key={option.id}
            ref={(node) => {
              refs.current[index] = node
            }}
            type="button"
            aria-pressed={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(option.id)}
            className={[
              'press flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-[7px] px-1.5 text-[12px] font-medium whitespace-nowrap',
              selected ? 'bg-ink text-canvas' : 'text-muted hover:bg-tray hover:text-ink',
            ].join(' ')}
          >
            <span
              aria-hidden
              className={`tnum hidden font-mono text-[9.5px] sm:inline ${selected ? 'text-canvas/50' : 'text-faint'}`}
            >
              {`0${index + 1}`}
            </span>
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

function statusStyle(status: StateKey) {
  if (status === 'healthy') return { color: '#2b6a4a', backgroundColor: '#e2ebe5' }
  if (status === 'low') return { color: '#8f5a12', backgroundColor: '#f0e6d5' }
  return { color: '#8a2f2b', backgroundColor: '#f1e1df' }
}

/** Shared badge, so phone, desktop and summary never drift apart. */
function Badge({ row, size = 'sm' }: { row: Row; size?: 'sm' | 'xs' }) {
  return (
    <span
      className={`rounded-[3px] px-1 py-0.5 font-mono uppercase tracking-[0.08em] whitespace-nowrap ${
        size === 'sm' ? 'text-[8px]' : 'text-[7.5px]'
      }`}
      style={statusStyle(row.status)}
    >
      {row.statusLabel}
    </span>
  )
}

function Delta({ row }: { row: Row }) {
  return (
    <span className={`tnum font-mono text-[9px] ${row.delta <= -7 ? 'text-low' : 'text-faint'}`}>
      {row.delta > 0 ? `+${row.delta}` : `−${Math.abs(row.delta)}`} today
    </span>
  )
}

function PhoneFrame({ spec }: { spec: StateSpec }) {
  return (
    <div className="lens-in w-[248px] max-w-full rounded-[26px] border-[5px] border-ink bg-canvas p-2 shadow-[0_18px_40px_-24px_rgb(18_19_16/0.45)]">
      <Preview view="phone" spec={spec} />
    </div>
  )
}

function DesktopFrame({ spec }: { spec: StateSpec }) {
  return (
    <div className="lens-in w-full max-w-[560px] rounded-control border border-line-strong bg-canvas p-3 shadow-[0_18px_40px_-28px_rgb(18_19_16/0.35)]">
      <Preview view="desktop" spec={spec} />
    </div>
  )
}

function Preview({ view, spec }: { view: View; spec: StateSpec }) {
  const rows = spec.rows

  if (view === 'phone') {
    return (
      <div aria-hidden className="px-1 pb-2">
        <div className="flex items-center justify-between px-1">
          <span className="label text-faint">StockPilot</span>
          <span className="label" style={{ color: spec.hex }}>
            {spec.label}
          </span>
        </div>

        <div className="tnum mt-2 rounded-[10px] px-2.5 py-2" style={{ backgroundColor: spec.wash }}>
          <p className="font-mono text-[9px] uppercase tracking-[0.14em]" style={{ color: spec.hex }}>
            Store overview
          </p>
          <p className="mt-1 text-[11px] leading-snug text-ink">{spec.summary}</p>
        </div>

        <ul className="mt-2 space-y-1">
          {rows.map((row) => (
            <li key={row.sku} className="rounded-[8px] border border-line px-2 py-1.5">
              <p className="truncate text-[10.5px] font-medium text-ink">{row.name}</p>
              <div className="mt-0.5 flex items-center justify-between gap-1">
                <span className="tnum font-mono text-[9px] text-faint">
                  {row.where} · {row.shelf} u
                </span>
                <Delta row={row} />
              </div>
              <div className="mt-1 flex items-center justify-between gap-1">
                <span className="tnum font-mono text-[8.5px] text-faint">exp {row.expiry}</span>
                <Badge row={row} size="xs" />
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-2 flex items-center justify-between gap-2 rounded-[8px] bg-signal px-2.5 py-1.5">
          <span className="text-[9px] leading-tight text-signal-ink">Restock</span>
          <span className="truncate font-mono text-[8.5px] text-signal-ink/80">{spec.cue}</span>
        </div>
      </div>
    )
  }

  return (
    <div aria-hidden>
      <div className="flex items-center gap-3 border-b border-line pb-2">
        <span className="display text-[12px] font-medium">StockPilot</span>
        <span className="ml-auto rounded-[4px] border border-line px-2 py-0.5 font-mono text-[9px] text-faint">
          Search items
        </span>
        <span className="label" style={{ color: spec.hex }}>
          {spec.label}
        </span>
      </div>

      <div className="mt-2 flex gap-2">
        <div className="hidden w-[74px] shrink-0 space-y-1 sm:block">
          {['Overview', 'Stock', 'Restock', 'Expiry', 'Stores'].map((item, index) => (
            <p
              key={item}
              className={`rounded-[3px] px-1.5 py-1 text-[9px] ${
                index === 0 ? 'bg-tray font-medium text-ink' : 'text-faint'
              }`}
            >
              {item}
            </p>
          ))}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-faint">Store overview</p>
              <p className="mt-0.5 text-[10.5px] leading-snug text-ink">{spec.summary}</p>
            </div>
            <div className="tnum flex shrink-0 gap-1">
              {[
                { label: 'Shelf', value: rows.reduce((s, r) => s + r.shelf, 0) },
                { label: 'Back', value: rows.reduce((s, r) => s + r.back, 0) },
              ].map((cell) => (
                <div key={cell.label} className="rounded-[4px] border border-line px-1.5 py-1 text-center">
                  <p className="font-mono text-[7.5px] uppercase tracking-[0.1em] text-faint">{cell.label}</p>
                  <p className="font-mono text-[11px] leading-none text-ink">{cell.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="tnum mt-2 overflow-hidden rounded-[5px] border border-line">
            <div className="grid grid-cols-[1fr_auto_auto_auto] gap-2 border-b border-line bg-tray px-2 py-1">
              <span className="font-mono text-[7.5px] uppercase tracking-[0.1em] text-faint">Item</span>
              <span className="font-mono text-[7.5px] uppercase tracking-[0.1em] text-faint">Units</span>
              <span className="font-mono text-[7.5px] uppercase tracking-[0.1em] text-faint">Exp</span>
              <span className="font-mono text-[7.5px] uppercase tracking-[0.1em] text-faint">State</span>
            </div>
            {rows.map((row) => (
              <div
                key={row.sku}
                className="grid grid-cols-[1fr_auto_auto_auto] items-center gap-2 border-b border-line/70 px-2 py-1.5 last:border-0"
              >
                <div className="min-w-0">
                  <p className="truncate text-[10px] text-ink">{row.name}</p>
                  <p className="truncate font-mono text-[8px] text-faint">
                    {row.sku} · {row.where}
                  </p>
                </div>
                <span className="font-mono text-[9.5px] text-muted">{row.shelf}</span>
                <span className="font-mono text-[9px] text-muted">{row.expiry}</span>
                <Badge row={row} size="xs" />
              </div>
            ))}
          </div>

          <div className="mt-2 flex items-center justify-between gap-2 rounded-[4px] bg-signal px-2 py-1.5">
            <span className="shrink-0 font-mono text-[8px] uppercase tracking-[0.1em] text-signal-ink">
              Restock cue
            </span>
            <span className="truncate font-mono text-[8.5px] text-signal-ink/80">{spec.cue}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
