import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { releaseIntro } from '../lib/intro'

const MIN_MS = 1300
const MAX_MS = 3200

/**
 * Opening loader: a counter that runs to 100 while fonts load, inside a
 * corner-ticked frame, then lifts away and starts the hero sequence.
 * Never blocks for more than ~3s. Skipped entirely for reduced motion.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null)
  const num = useRef<HTMLSpanElement>(null)
  const [gone, setGone] = useState(() => prefersReducedMotion())

  useLayoutEffect(() => {
    if (gone) {
      releaseIntro()
      return
    }
    const html = document.documentElement
    html.style.overflow = 'hidden'

    const counter = { v: 0 }
    const ctx = gsap.context(() => {
      gsap.fromTo('.pl-bar', { scaleX: 0 }, { scaleX: 0.85, duration: MIN_MS / 1000, ease: 'power2.out' })
      gsap.to(counter, {
        v: 85, duration: MIN_MS / 1000, ease: 'power2.out',
        onUpdate: () => { if (num.current) num.current.textContent = String(Math.round(counter.v)).padStart(2, '0') },
      })
    }, root)

    const minWait = new Promise((r) => setTimeout(r, MIN_MS))
    const maxWait = new Promise((r) => setTimeout(r, MAX_MS))
    let cancelled = false
    Promise.race([Promise.all([document.fonts?.ready ?? Promise.resolve(), minWait]), maxWait]).then(() => {
      if (cancelled) return
      const tl = gsap.timeline({
        onComplete: () => {
          html.style.overflow = ''
          setGone(true)
        },
      })
      tl.to(counter, {
        v: 100, duration: 0.5, ease: 'power1.inOut',
        onUpdate: () => { if (num.current) num.current.textContent = String(Math.round(counter.v)) },
      })
        .to('.pl-bar', { scaleX: 1, duration: 0.5, ease: 'power1.inOut' }, 0)
        .to('.pl-fade', { opacity: 0, duration: 0.4 }, 0.55)
        .add(() => releaseIntro(), 0.75)
        .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'power4.inOut' }, 0.6)
    })
    // hard fallback: never leave the loader up if animation frames are starved
    const failsafe = setTimeout(() => {
      releaseIntro()
      html.style.overflow = ''
      setGone(true)
    }, MAX_MS + 2500)
    return () => {
      cancelled = true
      clearTimeout(failsafe)
      ctx.revert()
      html.style.overflow = ''
    }
  }, [gone])

  if (gone) return null

  return (
    <div ref={root} className="fixed inset-0 z-[90] bg-ink text-cream [clip-path:inset(0_0_0_0)]" role="status" aria-label="Loading invitation">
      <div className="pl-fade absolute inset-0">
        <Ticks inset="inset-4 sm:inset-6" />
        <p className="mono absolute left-5 top-5 text-[.65rem] text-mist sm:left-8 sm:top-7">
          SESSION S27-DELEGATE<span className="blink">_</span>
        </p>
        <p className="mono absolute hidden sm:block right-5 top-5 text-[.65rem] text-mist sm:right-8 sm:top-7">STERLING · STUDY ABROAD</p>

        <div className="absolute left-1/2 top-1/2 w-[min(240px,60vw)] -translate-x-1/2 -translate-y-1/2 text-center">
          <p className="mono text-[.65rem] tracking-[.2em] text-gold-soft">PREPARING YOUR INVITATION</p>
          <div className="mt-4 h-[3px] bg-line-dark">
            <div className="pl-bar h-full origin-left bg-cream" />
          </div>
        </div>

        <p className="absolute bottom-3 left-4 font-sans text-[clamp(4.5rem,14vw,11rem)] font-extralight leading-none tracking-tight text-cream/90 sm:bottom-5 sm:left-7">
          <span ref={num}>00</span>
          <span className="text-[.4em] text-gold">%</span>
        </p>
        <p className="mono absolute bottom-6 right-5 text-right text-[.65rem] leading-relaxed text-mist sm:bottom-9 sm:right-8">
          MILLION DOLLAR DEAL
          <br />
          SUPER 27
        </p>
      </div>
    </div>
  )
}

/** Four small L-shaped corner marks. */
export function Ticks({ inset = 'inset-3', className = '' }: { inset?: string; className?: string }) {
  const c = 'absolute h-2.5 w-2.5 border-current'
  return (
    <div className={`pointer-events-none absolute ${inset} ${className}`} aria-hidden>
      <span className={`${c} left-0 top-0 border-l border-t`} />
      <span className={`${c} right-0 top-0 border-r border-t`} />
      <span className={`${c} bottom-0 left-0 border-b border-l`} />
      <span className={`${c} bottom-0 right-0 border-b border-r`} />
    </div>
  )
}
