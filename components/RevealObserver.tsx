'use client'

import { useEffect } from 'react'

/**
 * One observer for every [data-reveal] element on the page. Each element is
 * unobserved once it has entered, so scrolling up and down costs nothing after
 * the first pass. CSS owns the transition; this only flips the class.
 *
 * A MutationObserver picks up elements that arrive after the first render
 * (streamed sections, client navigation), so nothing can stay hidden.
 */
export function RevealObserver() {
  useEffect(() => {
    const seen = new WeakSet<Element>()

    if (!('IntersectionObserver' in window)) {
      document
        .querySelectorAll<HTMLElement>('[data-reveal]')
        .forEach((node) => node.classList.add('is-in'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-in')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )

    const watch = (node: Element) => {
      if (seen.has(node)) return
      seen.add(node)
      // Anything already above the fold should not wait for a scroll.
      if (node.getBoundingClientRect().top < window.innerHeight * 0.92) {
        node.classList.add('is-in')
      } else {
        observer.observe(node)
      }
    }

    document.querySelectorAll('[data-reveal]').forEach(watch)

    const mutations = new MutationObserver(() => {
      document.querySelectorAll('[data-reveal]').forEach(watch)
    })
    mutations.observe(document.body, { childList: true, subtree: true })

    return () => {
      mutations.disconnect()
      observer.disconnect()
    }
  }, [])

  return null
}
