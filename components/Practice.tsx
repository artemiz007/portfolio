import { method, principles, site } from '@/lib/site'

export function Practice() {
  return (
    <section id="practice" className="scroll-mt-14 border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div data-reveal>
            <p className="label text-faint">03 / Practice</p>
            <h2 className="display mt-4 max-w-[20ch] text-headline">Clear systems. Fewer screens. Shipped work.</h2>
            <p className="mt-5 max-w-[48ch] text-pretty text-[15px] leading-relaxed text-muted">
              {site.practiceLead}
            </p>

            <ol className="mt-8 divide-y divide-line border-y border-line">
              {method.map((phase, index) => (
                <li
                  key={phase.step}
                  className="tnum grid gap-1 py-3 sm:grid-cols-[1.25rem_5.5rem_1fr] sm:items-baseline sm:gap-4"
                >
                  <span className="label text-faint">{`0${index + 1}`}</span>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink">{phase.step}</p>
                  <p className="text-[13.5px] leading-relaxed text-muted">{phase.body}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="grid gap-3 sm:grid-cols-2" data-reveal style={{ ['--reveal-delay' as string]: '90ms' }}>
            {principles.map((principle) => (
              <article key={principle.index} className="card flex flex-col justify-between p-5 transition-colors duration-300">
                <div className="flex items-baseline justify-between">
                  <p className="label tnum text-faint">{principle.index}</p>
                  <span aria-hidden className="h-px w-8 bg-line-strong" />
                </div>
                <div className="mt-8">
                  <h3 className="display text-title">{principle.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{principle.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
