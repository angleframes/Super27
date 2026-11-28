import { useEffect, useLayoutEffect } from 'react'
import Lenis from 'lenis'
import { Header } from './components/Header'
import { Welcome } from './components/Welcome'
import { Hud } from './components/Hud'
import { Ribbon } from './components/Ribbon'
import { FloatingCta } from './components/FloatingCta'
import { introDone, introReady } from './lib/intro'
import { Hero } from './sections/Hero'
import { Experience } from './sections/Experience'
import { Invitation } from './sections/Invitation'
import { WhyPartner } from './sections/WhyPartner'
import { Rsvp } from './sections/Rsvp'
import { gsap, ScrollTrigger } from './lib/motion'
import { setLenis } from './lib/scroll'

declare global {
  interface Window { __s27ready?: boolean }
}

export default function App() {
  // Smooth scrolling for mouse/trackpad on desktop. Touch devices keep native
  // scrolling (no scroll hijacking); reduced-motion users get native scrolling.
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9 })
    setLenis(lenis)
    if (!introDone()) {
      lenis.stop()
      introReady.then(() => setTimeout(() => lenis.start(), 900))
    }
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  // Global reveal system for [data-reveal] elements.
  useLayoutEffect(() => {
    window.__s27ready = true
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
        gsap.to(el.querySelectorAll('.line-inner'), {
          y: 0, duration: 1.5, ease: 'expo.out', stagger: 0.1,
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
      })
      gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
        gsap.to(el, { opacity: 1, y: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%' } })
      })
    })
    // fonts change line heights → re-measure pinned sections once they load
    document.fonts?.ready.then(() => {
      ScrollTrigger.sort()
      ScrollTrigger.refresh()
    })
    return () => mm.revert()
  }, [])

  return (
    <>
      <a href="#invitation" className="skip-link">Skip to the invitation</a>
      <Welcome />
      <Header />
      <Hud />
      <FloatingCta />
      <main>
        <Hero />
        <Experience />
        <Ribbon />
        <Invitation />
        <WhyPartner />
        <Rsvp />
      </main>
    </>
  )
}
