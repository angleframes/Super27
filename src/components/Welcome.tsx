import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { releaseIntro } from '../lib/intro'
import { event } from '../content/event'
import { Ticks } from './Preloader'
import { Arrow } from './ui'

const DIVE_FAILSAFE_MS = 3500

/** Deep links (e.g. …/#rsvp from an email) go straight to that section. */
function hasDeepLink() {
  const id = location.hash.slice(1)
  return id !== '' && id !== 'top' && document.getElementById(id) !== null
}

/**
 * Landing page. A gold line draws and splits open on a giant "27", then the
 * page waits. The visitor enters with one tap on "Open the invitation" — or by
 * scrolling, swiping, clicking anywhere or pressing Enter / Space / ↓ — and the
 * camera dives through the gap between the 2 and the 7 into the hero.
 * Shown on every visit; skipped for deep links. Reduced motion: same page, no
 * movement, and entering simply removes it.
 */
export function Welcome() {
  const root = useRef<HTMLDivElement>(null)
  const num = useRef<HTMLSpanElement>(null)
  const two = useRef<HTMLSpanElement>(null)
  const cta = useRef<HTMLButtonElement>(null)
  const [gone, setGone] = useState(() => hasDeepLink())

  useLayoutEffect(() => {
    if (gone) {
      releaseIntro()
      return
    }
    const reduce = prefersReducedMotion()
    const html = document.documentElement
    const behind = [document.querySelector('main'), document.querySelector('header')].filter(Boolean) as HTMLElement[]
    html.style.overflow = 'hidden'
    behind.forEach((el) => el.setAttribute('inert', ''))

    let entered = false
    let failsafe = 0
    const finish = () => {
      html.style.overflow = ''
      behind.forEach((el) => el.removeAttribute('inert'))
      releaseIntro()
      setGone(true)
    }

    const ctx = gsap.context(() => {
      if (reduce) return
      gsap.timeline({ defaults: { ease: 'expo.inOut' } })
        .fromTo('.wl-line', { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power3.inOut' })
        .fromTo('.wl-num', { clipPath: 'inset(50% 0% 50% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3 }, 0.95)
        .to('.wl-line', { opacity: 0, duration: 0.4 }, 1.2)
        .fromTo('.wl-num', { scale: 1.12 }, { scale: 1, duration: 2.2, ease: 'expo.out' }, 0.95)
        .fromTo('.wl-meta', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'expo.out' }, 1.5)
        .fromTo('.wl-cta', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', onComplete: () => cta.current?.focus({ preventScroll: true }) }, 2.1)
    }, root)
    if (reduce) cta.current?.focus({ preventScroll: true })

    const enter = () => {
      if (entered) return
      entered = true
      failsafe = window.setTimeout(finish, DIVE_FAILSAFE_MS)
      if (reduce || !num.current || !two.current) {
        finish()
        return
      }
      ctx.add(() => {
        // aim the zoom at the gap between "2" and "7"
        const n = num.current!.getBoundingClientRect()
        const t = two.current!.getBoundingClientRect()
        const ox = ((t.right + t.width * 0.12 - n.left) / n.width) * 100
        gsap.killTweensOf('.wl-num, .wl-meta, .wl-cta, .wl-line')
        gsap.timeline({ onComplete: finish })
          .to('.wl-meta, .wl-cta, .wl-line', { opacity: 0, y: -8, duration: 0.35, stagger: 0.02, ease: 'power2.in' })
          .set('.wl-num', { clipPath: 'none', transformOrigin: `${ox}% 58%` })
          .to('.wl-num', { scale: 42, duration: 1.35, ease: 'power4.in' }, 0.15)
          .add(() => releaseIntro(), 1.15)
          .to(root.current, { opacity: 0, duration: 0.35, ease: 'none' }, 1.3)
      })
    }

    const onKey = (e: KeyboardEvent) => {
      if (['Enter', ' ', 'ArrowDown', 'PageDown', 'Escape'].includes(e.key)) {
        e.preventDefault()
        enter()
      }
    }
    const onWheel = (e: WheelEvent) => e.deltaY > 8 && enter()
    let touchY = 0
    const onTouchStart = (e: TouchEvent) => (touchY = e.touches[0].clientY)
    const onTouchMove = (e: TouchEvent) => touchY - e.touches[0].clientY > 30 && enter()
    const el = root.current!
    addEventListener('keydown', onKey)
    el.addEventListener('wheel', onWheel, { passive: true })
    el.addEventListener('touchstart', onTouchStart, { passive: true })
    el.addEventListener('touchmove', onTouchMove, { passive: true })
    el.addEventListener('click', enter)

    return () => {
      clearTimeout(failsafe)
      removeEventListener('keydown', onKey)
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('touchstart', onTouchStart)
      el.removeEventListener('touchmove', onTouchMove)
      el.removeEventListener('click', enter)
      ctx.revert()
      html.style.overflow = ''
      behind.forEach((b) => b.removeAttribute('inert'))
    }
  }, [gone])

  if (gone) return null

  return (
    <div
      ref={root}
      className="on-dark fixed inset-0 z-[90] cursor-pointer overflow-hidden bg-ink text-cream"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wl-title"
    >
      <Ticks inset="inset-4 sm:inset-6" className="wl-meta text-cream/50" />

      <p className="wl-meta mono absolute left-5 top-5 text-[.65rem] text-mist sm:left-8 sm:top-7">
        Sterling Study Abroad<span className="blink">_</span>
      </p>
      <p className="wl-meta mono absolute right-5 top-5 hidden text-[.65rem] text-mist sm:right-8 sm:top-7 sm:block">
        An exclusive invitation for our institutional partners
      </p>

      {/* the line */}
      <div className="wl-line absolute left-[6%] right-[6%] top-1/2 h-px origin-center bg-gold motion-reduce:hidden" aria-hidden />

      <div className="absolute inset-0 grid place-items-center">
        <div className="flex flex-col items-center px-5">
          <h1 id="wl-title" className="flex flex-col items-center">
            <span className="wl-meta mono mb-3 text-[.7rem] tracking-[.3em] text-gold-soft sm:mb-5">Welcome to</span>
            <span ref={num} className="wl-num display flex select-none text-[min(60svh,82vw)] leading-[.8] will-change-transform">
              <span className="sr-only">SUPER 27</span>
              <span ref={two} className="text-cream" aria-hidden>2</span>
              <span className="text-gold" aria-hidden>7</span>
            </span>
            <span className="wl-meta mono mt-4 text-center text-[.7rem] tracking-[.3em] text-mist sm:mt-6">{event.title}</span>
          </h1>

          <div className="wl-cta mt-8 flex flex-col items-center gap-4 sm:mt-10">
            <button
              ref={cta}
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                root.current?.click()
              }}
              className="btn-gold"
            >
              Open the invitation <Arrow />
            </button>
            <span className="mono flex items-center gap-2 text-[.62rem] text-mist" aria-hidden>
              <span className="relative block h-5 w-px overflow-hidden bg-line-dark">
                <span className="absolute inset-x-0 top-0 h-1/2 animate-[cue_2.4s_cubic-bezier(.65,0,.35,1)_infinite] bg-gold" />
              </span>
              or scroll
            </span>
          </div>
        </div>
      </div>

      <p className="wl-meta mono absolute bottom-6 left-5 text-[.62rem] text-mist sm:bottom-8 sm:left-8">
        {event.tagline.join(' · ')}
      </p>
    </div>
  )
}
