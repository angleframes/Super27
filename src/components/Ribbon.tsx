import { useLayoutEffect, useRef } from 'react'
import { event } from '../content/event'
import { gsap } from '../lib/motion'

/**
 * Two crossing angled ribbons carrying the tagline. They move only while the
 * page scrolls (scrubbed), so nothing animates on its own. Decorative: the
 * tagline is already readable elsewhere, so this is hidden from screen readers.
 */
export function Ribbon() {
  const root = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const st = { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
      gsap.fromTo('.rb-a', { xPercent: 0 }, { xPercent: -18, ease: 'none', scrollTrigger: st })
      gsap.fromTo('.rb-b', { xPercent: -18 }, { xPercent: 0, ease: 'none', scrollTrigger: st })
    }, root)
    return () => mm.revert()
  }, [])

  const phrase = [...event.tagline, event.edition]
  const run = (n: number) =>
    Array.from({ length: n }).flatMap((_, k) =>
      phrase.map((w, i) => (
        <span key={`${k}-${i}`} className="flex shrink-0 items-center gap-[.5em] pr-[.5em]">
          {w}
          <svg className="h-[.32em] w-[.32em] shrink-0" viewBox="0 0 10 10"><path d="M5 0l5 5-5 5-5-5z" fill="currentColor" /></svg>
        </span>
      )),
    )

  return (
    <div ref={root} className="relative z-20 -my-10 overflow-hidden py-14 sm:-my-14 sm:py-20" aria-hidden>
      <div className="-rotate-[3deg]">
        <div className="relative -mx-[10%] w-[120%] bg-ink py-3 sm:py-4">
          <div className="rb-b display flex whitespace-nowrap text-[clamp(1.6rem,4.2vw,3.6rem)] leading-none text-cream/90">{run(4)}</div>
        </div>
      </div>
      <div className="-mt-8 rotate-[2.5deg] sm:-mt-[4.6rem]">
        <div className="relative -mx-[10%] w-[120%] bg-gold py-3 shadow-[0_20px_60px_-20px_rgba(0,0,0,.45)] sm:py-4">
          <div className="rb-a display flex whitespace-nowrap text-[clamp(1.6rem,4.2vw,3.6rem)] leading-none text-ink">{run(4)}</div>
        </div>
      </div>
    </div>
  )
}
