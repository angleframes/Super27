import { useEffect, useRef, useState } from 'react'
import { Wordmark } from './ui'
import { scrollToId } from '../lib/scroll'

const NAV = [
  { id: 'experience', label: 'Experience' },
  { id: 'invitation', label: 'Invitation' },
  { id: 'why-partner', label: 'Why partner' },
  { id: 'rsvp', label: 'RSVP' },
]

/**
 * Minimal fixed header. Uses mix-blend-difference so it stays legible over
 * both the cream and the ink sections without colour switching logic.
 */
export function Header() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const last = useRef(0)
  const menuBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > 160 && y > last.current + 4)
      if (y < last.current - 4 || y < 160) setHidden(false)
      last.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuBtn.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    scrollToId(id)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 text-cream mix-blend-difference transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${
          hidden && !open ? '-translate-y-full' : ''
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-6 px-5 py-4 sm:px-8 sm:py-5">
          <a href="#top" onClick={(e) => { e.preventDefault(); go('top') }} className="shrink-0" aria-label="Sterling Study Abroad — back to top">
            <Wordmark />
          </a>
          <p className="hidden text-[.8rem] leading-tight opacity-80 lg:block">
            Million Dollar Deal — SUPER 27
            <br />
            Partner invitation
          </p>
          <nav aria-label="Sections" className="hidden md:block">
            <ul className="flex items-center gap-7 text-[.85rem]">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} onClick={(e) => { e.preventDefault(); go(n.id) }} className="ulink py-2">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            ref={menuBtn}
            type="button"
            className="flex h-11 items-center gap-3 text-[.85rem] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Close' : 'Menu'}
            <span className="relative block h-3 w-5" aria-hidden>
              <span className={`absolute left-0 h-px w-5 bg-current transition-transform duration-500 ${open ? 'top-1.5 rotate-45' : 'top-0.5'}`} />
              <span className={`absolute left-0 h-px w-5 bg-current transition-transform duration-500 ${open ? 'top-1.5 -rotate-45' : 'top-2.5'}`} />
            </span>
          </button>
        </div>
      </header>

      {/* mobile menu — separate layer so it is not affected by the blend mode */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 flex flex-col justify-end bg-ink px-5 pb-10 pt-24 text-cream transition-[clip-path] duration-700 ease-[cubic-bezier(.16,1,.3,1)] md:hidden ${
          open ? '[clip-path:inset(0_0_0_0)]' : 'pointer-events-none [clip-path:inset(0_0_100%_0)]'
        }`}
        aria-hidden={!open}
        {...({ inert: open ? undefined : '' } as object)}
      >
        <ul className="space-y-1">
          {NAV.map((n, i) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                onClick={(e) => { e.preventDefault(); go(n.id) }}
                className="flex items-baseline gap-4 py-2"
              >
                <span className="text-xs text-gold">0{i + 2}</span>
                <span className="display text-6xl">{n.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-mist">Million Dollar Deal — SUPER 27</p>
      </div>
    </>
  )
}
