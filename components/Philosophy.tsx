import { principles, method } from '@/lib/site'

export function Philosophy() {
  return (
    <section id="method" className="scroll-mt-14 border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div data-reveal>
            <p className="label text-faint">03 / Method</p>
            <h2 className="display mt-4 max-w-[18ch] text-headline">
              Clear systems. Fewer screens. Shipped work.
            </h2>
            <p className="mt-5 max-w-[46ch] text-pretty text-[15px] leading-relaxed text-muted">
              I work on one project at a time and stay from the first decision to the deploy. These are the rules I
              keep, not a sales pitch.
            </p>

            <ol className="mt-8 divide-y divide-line border-y border-line">
              {method.map((phase) => (
                <li key={phase.step} className="grid gap-1 py-3.5 sm:grid-cols-[6rem_1fr] sm:gap-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{phase.step}</p>
                  <p className="text-[13.5px] leading-relaxed text-muted">{phase.body}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="grid gap-3 sm:grid-cols-2" data-reveal style={{ ['--reveal-delay' as string]: '90ms' }}>
            {principles.map((principle) => (
              <article
                key={principle.index}
                className="flex flex-col justify-between rounded-panel border border-line bg-paper-2/50 p-5 transition-colors duration-300 hover:border-line-strong"
              >
                <div className="flex items-baseline justify-between">
                  <p className="label text-faint">{principle.index}</p>
                  <span aria-hidden className="h-px w-8 bg-line-strong" />
                </div>
                <div className="mt-10">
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
