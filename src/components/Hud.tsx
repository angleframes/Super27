import { useEffect, useRef, useState } from 'react'
import { Ticks } from './Preloader'

const SECTIONS = [
  { id: 'top', label: 'INTRODUCTION' },
  { id: 'experience', label: 'THE EXPERIENCE' },
  { id: 'invitation', label: 'THE INVITATION' },
  { id: 'why-partner', label: 'WHY PARTNER' },
  { id: 'rsvp', label: 'PARTNER RSVP' },
]

function istTime() {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
  }).format(new Date())
}

/**
 * Fixed heads-up layer: corner ticks, scroll rail, current section index,
 * pointer readout and a live India clock. Decorative only (aria-hidden),
 * desktop/tablet only, and blended so it reads on cream and ink alike.
 */
export function Hud() {
  const [idx, setIdx] = useState(0)
  const [time, setTime] = useState(istTime)
  const rail = useRef<HTMLDivElement>(null)
  const xy = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const t = setInterval(() => setTime(istTime()), 1000)

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      const p = max > 0 ? scrollY / max : 0
      if (rail.current) rail.current.style.transform = `scaleY(${p})`
      const mid = innerHeight * 0.45
      let cur = 0
      SECTIONS.forEach((s, i) => {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top <= mid) cur = i
      })
      setIdx(cur)
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })

    const fine = matchMedia('(pointer: fine)').matches
    const onMove = (e: PointerEvent) => {
      if (xy.current) xy.current.textContent = `X ${(e.clientX / innerWidth).toFixed(3)} · Y ${(e.clientY / innerHeight).toFixed(3)}`
    }
    if (fine) addEventListener('pointermove', onMove, { passive: true })

    return () => {
      clearInterval(t)
      removeEventListener('scroll', onScroll)
      removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-40 hidden text-cream mix-blend-difference md:block" aria-hidden>
      <Ticks inset="inset-3" className="opacity-60" />

      {/* scroll rail */}
      <div className="absolute left-5 top-1/2 h-28 w-px -translate-y-1/2 bg-cream/25">
        <div ref={rail} className="h-full w-full origin-top scale-y-0 bg-cream" />
      </div>

      <div className="mono absolute inset-x-0 bottom-4 flex items-center justify-between px-8 text-[.62rem] tracking-[.14em]">
        <span className="flex items-center gap-3">
          <span className="opacity-60">[ INDEX ]</span>
          {SECTIONS.map((s, i) =>
            i === idx ? (
              <span key={s.id}>▪ {String(i + 1).padStart(2, '0')} {s.label}</span>
            ) : (
              <span key={s.id} className="opacity-40">{String(i + 1).padStart(2, '0')}</span>
            ),
          )}
        </span>
        <span ref={xy} className="hidden opacity-70 lg:inline">X 0.500 · Y 0.500</span>
        <span>
          {time} <span className="opacity-60">KERALA · IST</span>
        </span>
      </div>
    </div>
  )
}
