import { useLayoutEffect, useRef } from 'react'
import { event } from '../content/event'
import { assetUrl, hero } from '../content/media'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { scrollToId } from '../lib/scroll'
import { Lines, StatusLine } from '../components/ui'
import { Globe } from '../components/Globe'
import { introReady } from '../lib/intro'

const SUPER = 'SUPER'
const NUM = '27'

/** SECTION 01 — Cinematic introduction */
export function Hero() {
  const root = useRef<HTMLElement>(null)
  const video = assetUrl(hero.video)
  const image = assetUrl(hero.image)

  useLayoutEffect(() => {
    const el = root.current!
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.set('[data-intro]', { opacity: 1 })
        return
      }

      // ---- opening sequence
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, paused: true })
      introReady.then(() => tl.play())
      tl.fromTo('.hero-bg', { scale: 1.25, opacity: 0 }, { scale: 1.08, opacity: 1, duration: 2.6, ease: 'power2.out' }, 0)
        .fromTo('.hero-rule', { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: 'power3.inOut' }, 0.2)
        .to('.hero-eyebrow', { opacity: 1, duration: 1.2 }, 0.7)
        .fromTo('.hero-eyebrow', { y: 14 }, { y: 0, duration: 1.2 }, 0.7)
        .to('.hero-mdd .line-inner', { y: 0, duration: 1.4, stagger: 0.08 }, 0.9)
        .set('.hero-super', { opacity: 1 }, 0)
        .fromTo('.hero-char', { yPercent: 105 }, { yPercent: 0, duration: 1.8, stagger: 0.06 }, 1.05)
        .to('.hero-foot', { opacity: 1, duration: 1.2, stagger: 0.12 }, 1.9)
        .fromTo('.hero-foot', { y: 16 }, { y: 0, duration: 1.2, stagger: 0.12 }, 1.9)


      // ---- scroll-out: content lifts and dims, background settles
      const st = { trigger: el, start: 'top top', end: 'bottom top', scrub: true }
      gsap.to('.hero-bg', { scale: 1, yPercent: 12, ease: 'none', scrollTrigger: st })
      gsap.to('.hero-super-wrap', { yPercent: -18, ease: 'none', scrollTrigger: st })
      gsap.to('.hero-content', { opacity: 0, ease: 'none', scrollTrigger: { ...st, end: '70% top' } })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="top"
      ref={root}
      aria-label="Introduction"
      className="on-dark grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-cream"
    >
      {/* background media */}
      <div className="hero-bg absolute inset-0 -z-10" aria-hidden>
        {video ? (
          <video
            className="h-full w-full object-cover opacity-55"
            style={{ objectPosition: hero.focus }}
            src={video}
            poster={image ?? undefined}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        ) : image ? (
          <img className="h-full w-full object-cover opacity-55" style={{ objectPosition: hero.focus }} src={image} alt="" />
        ) : (
          <div className="relative h-full w-full">
            <div className="absolute left-[30%] top-[38%] h-[90vmax] w-[90vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(226,167,46,.16),rgba(226,167,46,.04)_55%,transparent)]" />
            <Globe className="absolute inset-0" />
          </div>
        )}
        <div className={`absolute inset-0 bg-gradient-to-b ${video || image ? 'from-ink/70 via-ink/10' : 'from-ink/30 via-transparent'} to-ink`} />
      </div>

      <div className="hero-content relative mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-5 pb-6 pt-28 sm:px-8 sm:pt-32 md:pb-14">
        <div className="hero-rule hairline w-full origin-left" aria-hidden />
        <div className="hero-eyebrow mt-5 flex flex-wrap items-start justify-between gap-x-8 gap-y-3" data-intro>
          <p className="eyebrow max-w-[22rem] text-gold-soft sm:max-w-none">
            <span className="text-mist">[ 01 ]</span> An Exclusive Invitation for Our Institutional Partners<span className="blink">_</span>
          </p>
          <StatusLine className="text-mist">Now inviting delegates</StatusLine>
        </div>

        <div className="mt-auto">
          <h1 className="relative">
            <Lines
              intro
              className="hero-mdd thin block text-[clamp(2.2rem,6.6vw,6.4rem)] leading-[.95] text-cream"
              lines={[<>Million Dollar <span className="text-gold-soft">Deal</span></>]}
            />
            <span className="sr-only"> — </span>
            <span className="hero-super-wrap block">
              <span
                className="hero-super display -ml-[.04em] flex whitespace-nowrap text-[clamp(5.4rem,30vw,34rem)]"
                data-intro
                aria-label="SUPER 27"
              >
                {SUPER.split('').map((c, i) => (
                  <span key={i} className="line" aria-hidden>
                    <span className="hero-char line-inner">{c}</span>
                  </span>
                ))}
                <span className="line ml-[.12em]" aria-hidden>
                  <span className="hero-char line-inner text-gold">{NUM}</span>
                </span>
              </span>
            </span>
          </h1>

          <div className="mt-6 grid gap-6 border-t border-line-dark pt-5 sm:mt-8 md:grid-cols-12 md:items-end">
            <p className="hero-foot text-lg leading-snug md:col-span-5 md:text-xl" data-intro>
              {event.tagline.join('. ')}.
            </p>
            <p className="hero-foot text-mist md:col-span-4 md:col-start-6" data-intro>
              {event.supportingPhrase}
              <br />
              <span className="text-sm">Presented by {event.organiser}</span>
            </p>
            <button
              type="button"
              onClick={() => scrollToId('experience')}
              className="hero-foot group flex items-center gap-3 justify-self-start text-sm text-mist md:col-span-3 md:justify-self-end"
              data-intro
            >
              Scroll to discover
              <span className="relative block h-10 w-px overflow-hidden bg-line-dark" aria-hidden>
                <span className="absolute inset-x-0 top-0 h-1/2 animate-[cue_2.4s_cubic-bezier(.65,0,.35,1)_infinite] bg-gold" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
