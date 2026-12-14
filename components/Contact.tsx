import { CopyEmail } from '@/components/CopyEmail'
import { EnquiryForm } from '@/components/EnquiryForm'
import { ledger, site } from '@/lib/site'

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-14 border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
          <div data-reveal>
            <p className="label text-faint">04 / Work together</p>
            <h2 className="display mt-4 max-w-[16ch] text-headline">Tell me what you are building.</h2>
            <p className="mt-5 max-w-[44ch] text-pretty text-[15px] leading-relaxed text-muted">
              A short note is enough: the product, who uses it, and when you need it. I answer every serious enquiry
              myself, usually within two working days.
            </p>

            <div className="tray mt-7 p-4">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <p className="label text-faint">Direct</p>
                <div className="ml-auto flex items-center gap-2">
                  <CopyEmail email={site.email} />
                </div>
              </div>
              <a
                href={`mailto:${site.email}`}
                className="link-draw mt-2 inline-flex min-h-11 items-center text-[15px] font-medium break-all"
              >
                {site.email}
              </a>

              <dl className="mt-3 grid grid-cols-1 gap-3 border-t border-line pt-3 sm:grid-cols-2">
                <div>
                  <dt className="label text-faint">Base</dt>
                  <dd className="tnum mt-0.5 text-[13px] text-ink">Dubai · GST, UTC+4</dd>
                </div>
                <div>
                  <dt className="label text-faint">Status</dt>
                  <dd className="mt-0.5 flex items-start gap-1.5 text-[13px] text-ink">
                    <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-healthy" />
                    {site.availability}
                  </dd>
                </div>
              </dl>
            </div>

            {/* The ledger: what he does, what he builds it with, how to start. */}
            <dl className="mt-7 grid gap-x-6 gap-y-4 border-t border-line pt-5 sm:grid-cols-2">
              {ledger.map((group) => (
                <div key={group.label}>
                  <dt className="label text-faint">{group.label}</dt>
                  <dd className="mt-1.5">
                    <ul className="space-y-1">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-baseline gap-2 text-[13px] text-ink">
                          <span aria-hidden className="size-1 shrink-0 rounded-full bg-line-strong" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <EnquiryForm />
        </div>
      </div>
    </section>
  )
}
