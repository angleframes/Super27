import { useEffect, useState } from 'react'
import { scrollToId } from '../lib/scroll'
import { Arrow } from './ui'

/**
 * Always-reachable "Confirm interest" pill. Appears once the hero is passed,
 * hides while the RSVP section is on screen (the form is already there).
 */
export function FloatingCta() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    let pastHero = false
    let rsvpVisible = false
    const update = () => setShow(pastHero && !rsvpVisible)
    const onScroll = () => {
      pastHero = scrollY > innerHeight * 0.85
      update()
    }
    const rsvp = document.getElementById('rsvp')
    const io = new IntersectionObserver(([e]) => {
      rsvpVisible = e.isIntersecting
      update()
    }, { threshold: 0.05 })
    if (rsvp) io.observe(rsvp)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => {
      removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <div
      className={`on-dark fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-[45] transition-[opacity,transform] duration-500 ease-[cubic-bezier(.16,1,.3,1)] sm:right-6 md:bottom-12 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
      {...(show ? {} : { inert: '' })}
    >
      <button type="button" onClick={() => scrollToId('rsvp')} className="btn-gold !py-3 shadow-[0_12px_40px_-10px_rgba(0,0,0,.5)]">
        <span className="relative flex h-1.5 w-1.5" aria-hidden>
          <span className="absolute inset-0 animate-ping rounded-full bg-ink opacity-40" />
          <span className="relative h-1.5 w-1.5 rounded-full bg-ink" />
        </span>
        Confirm interest <Arrow />
      </button>
    </div>
  )
}
