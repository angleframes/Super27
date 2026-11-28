import type Lenis from 'lenis'

let lenis: Lenis | null = null

export function setLenis(l: Lenis | null) {
  lenis = l
}
export function getLenis() {
  return lenis
}

export function scrollToId(id: string) {
  const el = id === 'top' ? document.body : document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(id === 'top' ? 0 : (el as HTMLElement), { duration: 1.6 })
  else el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  // move focus for keyboard and screen-reader users
  if (id !== 'top') {
    el.setAttribute('tabindex', '-1')
    ;(el as HTMLElement).focus({ preventScroll: true })
  }
}
