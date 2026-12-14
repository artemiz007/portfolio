'use client'

import { Check, Copy } from 'lucide-react'
import { useId, useState } from 'react'

import { scopes, site, timelines } from '@/lib/site'

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [scope, setScope] = useState<string>(scopes[0])
  const [timeline, setTimeline] = useState<string>(timelines[0])
  const [brief, setBrief] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  const ids = {
    name: useId(),
    email: useId(),
    scope: useId(),
    brief: useId(),
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!name.trim()) {
      setError('Add your name so I know who I am replying to.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Add an email address I can reply to.')
      return
    }
    setError('')

    const subject = `Project enquiry — ${scope}`
    const body = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Scope: ${scope}`,
      `Timeline: ${timeline}`,
      '',
      brief.trim() || '(No brief yet.)',
    ].join('\n')

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="scroll-mt-14 border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div data-reveal>
            <p className="label text-faint">04 / Signal</p>
            <h2 className="display mt-4 max-w-[16ch] text-headline">Tell me what you are building.</h2>
            <p className="mt-5 max-w-[42ch] text-pretty text-[15px] leading-relaxed text-muted">
              A short note is enough: the product, who uses it, and when you need it. I answer every serious enquiry
              myself, usually within two working days.
            </p>

            <div className="mt-8 rounded-panel border border-line bg-paper-2/50 p-4">
              <p className="label text-faint">Direct</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <a href={`mailto:${site.email}`} className="link-draw inline-flex min-h-11 items-center text-[15px] font-medium">
                  {site.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="press ml-auto inline-flex min-h-11 items-center gap-1.5 rounded-control border border-line px-3 text-[12px] text-muted hover:border-ink hover:text-ink"
                >
                  {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-3">
                <div>
                  <dt className="label text-faint">Base</dt>
                  <dd className="mt-0.5 text-[13px] text-ink">Dubai · GST</dd>
                </div>
                <div>
                  <dt className="label text-faint">Status</dt>
                  <dd className="mt-0.5 flex items-center gap-1.5 text-[13px] text-ink">
                    <span aria-hidden className="size-1.5 rounded-full bg-healthy" />
                    {site.availability}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <form onSubmit={onSubmit} noValidate className="rounded-panel border border-line bg-paper-2/50 p-5 sm:p-7" data-reveal style={{ ['--reveal-delay' as string]: '80ms' }}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={ids.name} className="label text-faint">
                  Name
                </label>
                <input
                  id={ids.name}
                  name="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="name"
                  className="mt-2 min-h-12 w-full rounded-control border border-line bg-paper px-3 text-[15px] outline-none transition-colors focus:border-ink"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor={ids.email} className="label text-faint">
                  Email
                </label>
                <input
                  id={ids.email}
                  name="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  className="mt-2 min-h-12 w-full rounded-control border border-line bg-paper px-3 text-[15px] outline-none transition-colors focus:border-ink"
                  placeholder="you@company.com"
                />
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={ids.scope} className="label text-faint">
                  Scope
                </label>
                <select
                  id={ids.scope}
                  name="scope"
                  value={scope}
                  onChange={(event) => setScope(event.target.value)}
                  className="mt-2 min-h-12 w-full rounded-control border border-line bg-paper px-3 text-[15px] outline-none transition-colors focus:border-ink"
                >
                  {scopes.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset>
                <legend className="label text-faint">Timeline</legend>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {timelines.map((option) => {
                    const selected = option === timeline
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setTimeline(option)}
                        className={[
                          'press min-h-11 rounded-control border px-3 text-[12px] transition-colors',
                          selected
                            ? 'border-ink bg-ink text-paper'
                            : 'border-line bg-paper text-muted hover:border-line-strong hover:text-ink',
                        ].join(' ')}
                      >
                        {option}
                      </button>
                    )
                  })}
                </div>
              </fieldset>
            </div>

            <div className="mt-4">
              <label htmlFor={ids.brief} className="label text-faint">
                Brief <span className="normal-case tracking-normal text-faint">(optional)</span>
              </label>
              <textarea
                id={ids.brief}
                name="brief"
                value={brief}
                onChange={(event) => setBrief(event.target.value)}
                rows={4}
                className="mt-2 min-h-28 w-full resize-y rounded-control border border-line bg-paper px-3 py-3 text-[15px] leading-relaxed outline-none transition-colors focus:border-ink"
                placeholder="What it is, who it is for, what is broken today."
              />
            </div>

            {error ? (
              <p role="alert" className="mt-3 text-[12.5px] text-expiry">
                {error}
              </p>
            ) : null}

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="press inline-flex min-h-12 items-center gap-2 rounded-control bg-ink px-5 text-[14px] font-medium text-paper hover:bg-ink-2"
              >
                Open email draft
              </button>
              <p className="text-[11.5px] leading-snug text-faint" role="status">
                {sent ? 'Your email app should open with the draft.' : 'This prepares the message in your email app.'}
              </p>
            </div>
            <p className="mt-3 text-[11.5px] leading-snug text-faint">
              No data leaves this page. Nothing is stored.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
