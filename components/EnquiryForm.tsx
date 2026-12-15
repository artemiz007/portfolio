'use client'

import { useId, useRef, useState } from 'react'

import { scopes, site, timelines } from '@/lib/site'

export function EnquiryForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [scope, setScope] = useState<string>(scopes[0])
  const [timeline, setTimeline] = useState<string>(timelines[0])
  const [brief, setBrief] = useState('')
  const [error, setError] = useState('')
  const [errorField, setErrorField] = useState<'name' | 'email' | null>(null)
  const [sent, setSent] = useState(false)
  const nameRef = useRef<HTMLInputElement | null>(null)
  const emailRef = useRef<HTMLInputElement | null>(null)

  const ids = {
    name: useId(),
    email: useId(),
    scope: useId(),
    brief: useId(),
    error: useId(),
  }

  // Clear a field's error as soon as the reader edits it, so a fixed value
  // never sits next to a stale message.
  function clearErrorFor(field: 'name' | 'email') {
    if (errorField === field) {
      setError('')
      setErrorField(null)
    }
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!name.trim()) {
      setError('Add your name so I know who I am replying to.')
      setErrorField('name')
      nameRef.current?.focus()
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Add an email address I can reply to.')
      setErrorField('email')
      emailRef.current?.focus()
      return
    }
    setError('')
    setErrorField(null)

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

  return (
    <form onSubmit={onSubmit} noValidate className="card p-5 sm:p-7" data-reveal>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={ids.name} className="label text-faint">
            Name
          </label>
          <input
            id={ids.name}
            name="name"
            value={name}
            ref={nameRef}
            onChange={(event) => {
              setName(event.target.value)
              clearErrorFor('name')
            }}
            aria-invalid={errorField === 'name' || undefined}
            aria-describedby={errorField === 'name' ? ids.error : undefined}
            autoComplete="name"
            className="mt-2 min-h-12 w-full rounded-control border border-line bg-canvas px-3 text-[15px] outline-none transition-colors focus:border-ink aria-invalid:border-expiry"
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
            ref={emailRef}
            onChange={(event) => {
              setEmail(event.target.value)
              clearErrorFor('email')
            }}
            aria-invalid={errorField === 'email' || undefined}
            aria-describedby={errorField === 'email' ? ids.error : undefined}
            autoComplete="email"
            className="mt-2 min-h-12 w-full rounded-control border border-line bg-canvas px-3 text-[15px] outline-none transition-colors focus:border-ink aria-invalid:border-expiry"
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
            className="mt-2 min-h-12 w-full rounded-control border border-line bg-canvas px-3 text-[15px] outline-none transition-colors focus:border-ink"
          >
            {scopes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <fieldset className="min-w-0">
          <legend className="label text-faint">Timeline</legend>
          <div className="mt-2 flex min-h-12 flex-wrap items-center gap-1.5">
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
                      ? 'border-ink bg-ink text-canvas'
                      : 'border-line bg-canvas text-muted hover:border-line-strong hover:text-ink',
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
          className="mt-2 min-h-28 w-full resize-y rounded-control border border-line bg-canvas px-3 py-3 text-[15px] leading-relaxed outline-none transition-colors focus:border-ink"
          placeholder="What it is, who it is for, what is broken today."
        />
      </div>

      {error ? (
        <p id={ids.error} role="alert" className="mt-3 text-[12.5px] text-expiry">
          {error}
        </p>
      ) : null}

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="press inline-flex min-h-12 items-center gap-2 rounded-control bg-ink px-5 text-[14px] font-medium text-canvas hover:bg-ink-2"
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
  )
}
