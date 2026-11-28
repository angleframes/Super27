import { Fragment, useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/motion'

export type FillSegment = string | { mark: string }

/**
 * Statement whose words light up one by one as you scroll, with key phrases
 * getting a hand-drawn underline when the reading reaches them.
 * Reduced motion / no JS: everything is shown fully lit and underlined.
 */
export function ScrollFill({ segments, className = '' }: { segments: FillSegment[]; className?: string }) {
  const root = useRef<HTMLParagraphElement>(null)

  useLayoutEffect(() => {
    const el = root.current!
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 45%', scrub: 0.5 },
      })
      el.querySelectorAll<HTMLElement>(':scope > .sf-seg').forEach((seg) => {
        const words = seg.querySelectorAll('.sf-w')
        gsap.set(words, { opacity: 0.16 })
        tl.to(words, { opacity: 1, duration: 0.3, stagger: 0.12, ease: 'none' })
        const path = seg.querySelector('.sf-mark path')
        if (path) {
          gsap.set(path, { strokeDashoffset: 1 })
          tl.to(path, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' }, '>-0.1')
        }
      })
    })
    return () => mm.revert()
  }, [])

  const words = (t: string) =>
    t.split(/(\s+)/).map((w, i) => (/^\s+$/.test(w) ? <Fragment key={i}>{w}</Fragment> : <span key={i} className="sf-w">{w}</span>))

  return (
    <p ref={root} className={className}>
      {segments.map((s, i) =>
        typeof s === 'string' ? (
          <span key={i} className="sf-seg">{words(s)} </span>
        ) : (
          <span key={i} className="sf-seg">
            <span className="relative inline-block whitespace-nowrap">
              {words(s.mark)}
              <svg className="sf-mark pointer-events-none absolute -bottom-[.14em] left-[-2%] h-[.32em] w-[104%] text-gold" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden>
                <path d="M2 8 C 40 3, 80 10, 120 6 S 180 4, 198 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" pathLength={1} strokeDasharray="1" />
              </svg>
            </span>{' '}
          </span>
        ),
      )}
    </p>
  )
}
