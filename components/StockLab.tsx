'use client'

import { useRef, useState, type KeyboardEvent } from 'react'

type StateKey = 'healthy' | 'low' | 'expiry'
type View = 'phone' | 'desktop'

interface Row {
  name: string
  sku: string
  shelf: number
  back: number
  status: StateKey
  statusLabel: string
}

interface StateSpec {
  label: string
  hex: string
  wash: string
  summary: string
  note: string
  rows: Row[]
}

const states: Record<StateKey, StateSpec> = {
  healthy: {
    label: 'Healthy',
    hex: '#2b6a4a',
    wash: '#e2ebe5',
    summary: 'Every line sits above its reorder point.',
    note: 'Restock list is empty. The next count is scheduled, not urgent.',
    rows: [
      { name: 'Olive oil 500 ml', sku: 'OIL-500', shelf: 18, back: 24, status: 'healthy', statusLabel: 'In range' },
      { name: 'Paper filters #2', sku: 'FLT-002', shelf: 22, back: 12, status: 'healthy', statusLabel: 'In range' },
      { name: 'House blend 250 g', sku: 'BLD-250', shelf: 14, back: 20, status: 'healthy', statusLabel: 'In range' },
    ],
  },
  low: {
    label: 'Low stock',
    hex: '#8f5a12',
    wash: '#f0e6d5',
    summary: 'Two lines are under their reorder point.',
    note: 'The queue is sorted by days of cover, so the next order is decided, not guessed.',
    rows: [
      { name: 'Olive oil 500 ml', sku: 'OIL-500', shelf: 18, back: 24, status: 'healthy', statusLabel: 'In range' },
      { name: 'Paper filters #2', sku: 'FLT-002', shelf: 2, back: 0, status: 'low', statusLabel: 'Low · reorder' },
      { name: 'House blend 250 g', sku: 'BLD-250', shelf: 5, back: 4, status: 'low', statusLabel: 'Low · reorder' },
    ],
  },
  expiry: {
    label: 'Expiry risk',
    hex: '#8a2f2b',
    wash: '#f1e1df',
    summary: 'One line leaves its date window this week.',
    note: 'Expiry is a separate queue from low stock. Different problem, different action.',
    rows: [
      { name: 'Olive oil 500 ml', sku: 'OIL-500', shelf: 18, back: 24, status: 'healthy', statusLabel: 'In range' },
      { name: 'Paper filters #2', sku: 'FLT-002', shelf: 22, back: 12, status: 'healthy', statusLabel: 'In range' },
      { name: 'House blend 250 g', sku: 'BLD-250', shelf: 11, back: 0, status: 'expiry', statusLabel: 'Expires in 3 days' },
    ],
  },
}

const stateOptions = [
  { id: 'healthy', label: 'Healthy' },
  { id: 'low', label: 'Low' },
  { id: 'expiry', label: 'Expiry' },
] as const

const viewOptions = [
  { id: 'phone', label: 'Phone' },
  { id: 'desktop', label: 'Desktop' },
] as const

const tokens = [
  { name: '--state', note: 'the only status colour' },
  { name: '--state-wash', note: 'panel tint, never text' },
  { name: '--radius-control', note: '10px · 1 control size' },
  { name: '--text-label', note: '10.5px · 0.14em mono' },
  { name: '--ease-state', note: 'cubic-bezier(.4,0,.2,1)' },
]

export function StockLab() {
  const [stateKey, setStateKey] = useState<StateKey>('healthy')
  const [view, setView] = useState<View>('phone')
  const spec = states[stateKey]

  return (
    <section id="craft" className="scroll-mt-14 border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <p className="label text-faint">02 / Craft</p>
            <h2 className="display mt-4 max-w-[22ch] text-headline">Stock states, in the open</h2>
          </div>
          <p className="max-w-[44ch] text-[15px] leading-relaxed text-muted">
            A working piece of the StockPilot interface, rebuilt for this page. Switch the state and the view. Every
            element is a real control with a keyboard path.
          </p>
        </div>

        <div
          className="mt-8 overflow-hidden rounded-panel border border-line bg-paper-2/50"
          data-reveal
          style={{ ['--reveal-delay' as string]: '80ms' }}
        >
          {/* Controls: full width and thumb-sized on phones, inline from md up. */}
          <div className="flex flex-col gap-4 border-b border-line bg-paper px-4 py-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:px-6">
            <div className="w-full sm:max-w-[22rem]">
              <span className="label mb-1.5 block text-faint">State</span>
              <Segmented options={stateOptions} value={stateKey} onChange={setStateKey} label="Stock state" />
            </div>

            <div className="w-full sm:max-w-[18rem] lg:hidden">
              <span className="label mb-1.5 block text-faint">Preview</span>
              <Segmented options={viewOptions} value={view} onChange={setView} label="Preview size" />
            </div>
          </div>

          <div className="grid gap-6 p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-8">
            {/* Phone: one frame at a time, chosen with the control above. */}
            <div className="grid-paper flex min-h-[430px] items-center justify-center rounded-panel border border-line bg-paper p-4 sm:min-h-[480px] sm:p-6 lg:hidden">
              <div key={`${view}-${stateKey}`} className="flex w-full justify-center">
                {view === 'phone' ? <PhoneFrame spec={spec} /> : <DesktopFrame spec={spec} />}
              </div>
            </div>

            {/* Desktop: both frames, side by side. */}
            <div className="hidden min-h-[430px] items-center gap-5 rounded-panel border border-line bg-paper p-5 lg:grid lg:grid-cols-[minmax(0,258px)_minmax(0,1fr)]">
              <div className="grid-paper flex items-center justify-center rounded-[12px] border border-line p-4">
                <PhoneFrame key={`phone-${stateKey}`} spec={spec} />
              </div>
              <div className="grid-paper flex items-center justify-center rounded-[12px] border border-line p-4">
                <DesktopFrame key={`desktop-${stateKey}`} spec={spec} />
              </div>
            </div>

            <p className="sr-only" role="status" aria-live="polite">
              {spec.label}: {spec.summary} {spec.note}
            </p>

            <aside className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-panel border border-line bg-paper p-4">
                <p className="label text-faint">Current state</p>
                <div className="mt-2 flex items-center gap-2.5">
                  <span className="size-3 rounded-full" style={{ backgroundColor: spec.hex }} aria-hidden />
                  <p className="display text-[24px] leading-none">{spec.label}</p>
                </div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{spec.summary}</p>
                <p className="mt-2 text-[13px] leading-relaxed text-faint">{spec.note}</p>
              </div>

              <div className="rounded-panel border border-line bg-paper p-4">
                <p className="label text-faint">Tokens in play</p>
                <dl className="mt-3 divide-y divide-line">
                  {tokens.map((token) => {
                    const value =
                      token.name === '--state'
                        ? spec.hex
                        : token.name === '--state-wash'
                          ? spec.wash
                          : token.note
                    return (
                      <div key={token.name} className="flex items-baseline justify-between gap-3 py-1.5">
                        <dt className="font-mono text-[11px] text-ink">{token.name}</dt>
                        <dd className="font-mono text-[10.5px] text-faint tabular-nums">
                          {token.name === '--state' || token.name === '--state-wash' ? (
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
                <p className="mt-3 border-t border-line pt-3 text-[12px] leading-snug text-faint">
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
      className="flex w-full gap-1 rounded-control border border-line bg-paper p-1"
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
              'press flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-[7px] px-2 text-[12.5px] font-medium whitespace-nowrap transition-colors duration-200',
              selected ? 'bg-ink text-paper' : 'text-muted hover:bg-paper-2 hover:text-ink active:bg-paper-2',
            ].join(' ')}
          >
            <span
              aria-hidden
              className={`hidden font-mono text-[9.5px] tabular-nums sm:inline ${
                selected ? 'text-paper/50' : 'text-faint'
              }`}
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

function PhoneFrame({ spec }: { spec: StateSpec }) {
  return (
          <div className="lens-in w-[248px] max-w-full rounded-[26px] border-[5px] border-ink bg-paper p-2 shadow-[0_18px_40px_-24px_rgb(18_19_16/0.45)]">
      <Preview view="phone" spec={spec} />
    </div>
  )
}

function DesktopFrame({ spec }: { spec: StateSpec }) {
  return (
    <div className="lens-in w-full max-w-[560px] rounded-control border border-line-strong bg-paper p-3 shadow-[0_18px_40px_-28px_rgb(18_19_16/0.35)]">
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
        <div className="mt-2 rounded-[10px] px-2.5 py-2" style={{ backgroundColor: spec.wash }}>
          <p className="font-mono text-[9px] uppercase tracking-[0.14em]" style={{ color: spec.hex }}>
            Store overview
          </p>
          <p className="mt-1 text-[11px] leading-snug text-ink">{spec.summary}</p>
        </div>
        <ul className="mt-2 space-y-1">
          {rows.map((row) => (
            <li key={row.sku} className="rounded-[8px] border border-line px-2 py-1.5">
              <p className="truncate text-[10.5px] font-medium text-ink">{row.name}</p>
              <div className="mt-1 flex items-center justify-between">
                <span className="font-mono text-[9px] text-faint">
                  Shelf {row.shelf} · Back {row.back}
                </span>
                <span
                  className="rounded-[3px] px-1 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em]"
                  style={{
                    color: row.status === 'healthy' ? '#2b6a4a' : row.status === 'low' ? '#8f5a12' : '#8a2f2b',
                    backgroundColor:
                      row.status === 'healthy' ? '#e2ebe5' : row.status === 'low' ? '#f0e6d5' : '#f1e1df',
                  }}
                >
                  {row.statusLabel}
                </span>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex items-center justify-between rounded-[8px] bg-ink px-2.5 py-1.5">
          <span className="text-[10px] text-paper">Restock queue</span>
          <span className="font-mono text-[9px] text-paper/70">Open</span>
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
                index === 0 ? 'bg-paper-2 font-medium text-ink' : 'text-faint'
              }`}
            >
              {item}
            </p>
          ))}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-faint">Store overview</p>
              <p className="mt-0.5 text-[10.5px] text-ink">{spec.summary}</p>
            </div>
            <div className="flex shrink-0 gap-1">
              {['Shelf', 'Back'].map((label, i) => (
                <div key={label} className="rounded-[4px] border border-line px-1.5 py-1 text-center">
                  <p className="font-mono text-[7.5px] uppercase tracking-[0.1em] text-faint">{label}</p>
                  <p className="font-mono text-[11px] leading-none text-ink tabular-nums">{i === 0 ? '86' : '142'}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-2 overflow-hidden rounded-[5px] border border-line">
            <div className="grid grid-cols-[1fr_auto_auto] gap-2 border-b border-line bg-paper-2 px-2 py-1">
              <span className="font-mono text-[7.5px] uppercase tracking-[0.1em] text-faint">Item</span>
              <span className="font-mono text-[7.5px] uppercase tracking-[0.1em] text-faint">Shelf</span>
              <span className="font-mono text-[7.5px] uppercase tracking-[0.1em] text-faint">State</span>
            </div>
            {rows.map((row) => (
              <div
                key={row.sku}
                className="grid grid-cols-[1fr_auto_auto] items-center gap-2 border-b border-line/70 px-2 py-1.5 last:border-0"
              >
                <span className="truncate text-[10px] text-ink">{row.name}</span>
                <span className="font-mono text-[9.5px] text-muted tabular-nums">{row.shelf}</span>
                <span
                  className="rounded-[3px] px-1 py-0.5 font-mono text-[7.5px] uppercase tracking-[0.08em]"
                  style={{
                    color: row.status === 'healthy' ? '#2b6a4a' : row.status === 'low' ? '#8f5a12' : '#8a2f2b',
                    backgroundColor:
                      row.status === 'healthy' ? '#e2ebe5' : row.status === 'low' ? '#f0e6d5' : '#f1e1df',
                  }}
                >
                  {row.statusLabel}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-2 flex items-center justify-between gap-2 rounded-[4px] px-2 py-1.5" style={{ backgroundColor: spec.wash }}>
            <span className="shrink-0 text-[9.5px] text-ink">Restock queue</span>
            <span className="truncate font-mono text-[8.5px] uppercase tracking-[0.1em]" style={{ color: spec.hex }}>
              {spec.note}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
