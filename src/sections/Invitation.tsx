import { useLayoutEffect, useRef } from 'react'
import { event, TBC } from '../content/event'
import { gsap } from '../lib/motion'
import { scrollToId } from '../lib/scroll'
import { Arrow, SectionTag, Wordmark } from '../components/ui'
import { ScrollFill } from '../components/ScrollFill'

function Ornament() {
  return (
    <div className="inv-item mx-auto flex w-full max-w-xs items-center gap-3 text-gold" aria-hidden>
      <span className="h-px flex-1 bg-current opacity-60" />
      <svg width="10" height="10" viewBox="0 0 10 10"><path d="M5 0l5 5-5 5-5-5z" fill="currentColor" /></svg>
      <span className="h-px flex-1 bg-current opacity-60" />
    </div>
  )
}

/** SECTION 03 — The official invitation */
export function Invitation() {
  const root = useRef<HTMLElement>(null)
  const details = [
    { k: 'Date', v: event.date },
    { k: 'Time', v: event.time },
    { k: 'Venue', v: event.venue },
  ]

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // soft transition: the cream page dims into evening as the invitation arrives
      gsap.fromTo(
        root.current,
        { backgroundColor: '#f7f5ed' },
        { backgroundColor: '#0d0d0b', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'top 20%', scrub: true } },
      )
      gsap.fromTo('.inv-intro', { color: '#0d0d0b' }, { color: '#f7f5ed', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'top 20%', scrub: true } })

      const tl = gsap.timeline({ scrollTrigger: { trigger: '.inv-card', start: 'top 72%' }, defaults: { ease: 'expo.out' } })
      tl.fromTo('.inv-card', { clipPath: 'inset(50% 0% 50% 0%)', y: 60 }, { clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: 1.6, ease: 'power4.inOut' })
        .fromTo('.inv-frame', { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 1.4 }, 0.9)
        .fromTo('.inv-item', { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.09 }, 1.0)
    }, root)
    return () => mm.revert()
  }, [])

  return (
    <section
      id="invitation"
      ref={root}
      aria-labelledby="inv-title"
      className="on-dark relative bg-ink px-4 py-24 text-cream sm:px-8 md:py-40"
    >
      <div className="inv-intro mx-auto mb-14 max-w-[1600px] md:mb-24">
        <SectionTag n="03" dark>The official invitation</SectionTag>
        <ScrollFill
          className="thin mt-10 max-w-[22ch] text-[clamp(2rem,4.6vw,4.4rem)] leading-[1.08] md:mt-14"
          segments={[
            'One flagship event, designed to create powerful connections between',
            { mark: 'international universities' },
            'and ambitious students from Kerala and neighbouring states — with over',
            { mark: '1,600 eligible students' },
            'anticipated.',
          ]}
        />
      </div>

      <article className="inv-card relative mx-auto max-w-[920px] bg-paper px-6 py-14 text-center text-ink shadow-[0_40px_120px_-30px_rgba(0,0,0,.7)] sm:px-14 sm:py-20 md:px-20">
        {/* double gold frame */}
        <div className="inv-frame pointer-events-none absolute inset-3 border border-gold/70 sm:inset-5" aria-hidden />
        <div className="inv-frame pointer-events-none absolute inset-[18px] border border-gold/30 sm:inset-[26px]" aria-hidden />

        <div className="relative flex flex-col items-center gap-7 sm:gap-8">
          <div className="inv-item"><Wordmark tone="dark" /></div>
          <p className="inv-item eyebrow text-stone">Official invitation</p>

          <h2 id="inv-title" className="inv-item serif text-[clamp(2.2rem,5vw,3.6rem)] italic leading-none">Dear Esteemed Partner,</h2>

          <div className="inv-item max-w-[38rem] space-y-5 text-[1.05rem] leading-[1.75] text-ink/85 sm:text-lg">
            <p className="font-medium text-ink">Warm greetings from Sterling Study Abroad!</p>
            <p>
              We are delighted to invite your esteemed institution to be part of{' '}
              <strong className="font-semibold text-ink">{event.fullName}</strong>, our upcoming flagship study abroad event designed to
              create powerful connections between international universities and ambitious students from Kerala and neighbouring states.
            </p>
          </div>

          <Ornament />

          <div className="inv-item">
            <p className="eyebrow text-stone">{event.title}</p>
            <p className="display mt-2 text-[clamp(4rem,13vw,8.5rem)] leading-[.85]">
              Super <span className="text-gold">27</span>
            </p>
            <p className="mt-4 text-sm tracking-[.16em] text-stone uppercase">{event.tagline.join('  |  ')}</p>
          </div>

          <dl className="inv-item grid w-full max-w-[40rem] grid-cols-1 border-y border-line sm:grid-cols-3">
            {details.map((d, i) => (
              <div key={d.k} className={`px-4 py-5 ${i ? 'border-t border-line sm:border-l sm:border-t-0' : ''}`}>
                <dt className="eyebrow text-stone">{d.k}</dt>
                <dd className={`serif mt-2 text-2xl ${d.v ? '' : 'italic text-ink/60'}`}>{d.v ?? TBC}</dd>
              </div>
            ))}
          </dl>

          <div className="inv-item">
            <p className="eyebrow text-stone">Expected audience</p>
            <p className="display mt-2 text-[clamp(3.6rem,10vw,6rem)] leading-none">{event.expectedAudience.value}</p>
            <p className="mt-2 text-lg">{event.expectedAudience.label}</p>
            <p className="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-stone">{event.expectedAudience.disclaimer}</p>
          </div>

          <Ornament />

          <p className="inv-item serif max-w-[34rem] text-[1.6rem] italic leading-snug sm:text-[1.9rem]">
            We would be honoured to welcome your institution as one of our distinguished delegates.
          </p>

          <p className="inv-item text-sm text-stone">
            With warm regards,
            <br />
            <span className="text-ink">{event.organiser}</span>
          </p>

          <div className="inv-item pt-2">
            <button type="button" onClick={() => scrollToId('rsvp')} className="btn-gold">
              Confirm Your Interest <Arrow />
            </button>
          </div>
        </div>
      </article>
    </section>
  )
}
